// Package web serves the Ireland News Dashboard UI and JSON API.
package web

import (
	"embed"
	"encoding/json"
	"errors"
	"fmt"
	"io/fs"
	"log/slog"
	"net/http"
	"strconv"
	"time"

	"github.com/ayashiro/ireland-news-dashboard/internal/firestore"
)

//go:embed all:static
var staticFiles embed.FS

const maxPageSize = 20

// Config configures the web handler.
type Config struct {
	ProjectID       string
	DatabaseID      string
	DefaultPageSize int
	CacheTTL        time.Duration
	ActiveCacheTTL  time.Duration
	Now             func() time.Time
	Logger          *slog.Logger
}

// Handler serves the dashboard static assets and API endpoints.
type Handler struct {
	reader      firestore.Reader
	cfg         Config
	mux         *http.ServeMux
	cache       *ttlCache
	activeCache *ttlCache
	now         func() time.Time
}

// NewHandler creates a Handler backed by reader.
func NewHandler(reader firestore.Reader, cfg Config) *Handler {
	if cfg.DefaultPageSize <= 0 {
		cfg.DefaultPageSize = 5
	}
	cfg.DefaultPageSize = min(cfg.DefaultPageSize, maxPageSize)
	if cfg.CacheTTL <= 0 {
		cfg.CacheTTL = 60 * time.Second
	}
	if cfg.ActiveCacheTTL <= 0 {
		cfg.ActiveCacheTTL = defaultActiveCacheTTL
	}
	if cfg.Now == nil {
		cfg.Now = time.Now
	}
	if cfg.Logger == nil {
		cfg.Logger = slog.Default()
	}

	h := &Handler{
		reader:      reader,
		cfg:         cfg,
		mux:         http.NewServeMux(),
		cache:       newTTLCacheWithClock(cfg.CacheTTL, cfg.Now),
		activeCache: newTTLCacheWithClock(cfg.ActiveCacheTTL, cfg.Now),
		now:         cfg.Now,
	}

	sub, err := fs.Sub(staticFiles, "static")
	if err != nil {
		panic(err)
	}
	fileServer := http.FileServer(http.FS(sub))

	h.mux.HandleFunc("GET /healthz", h.handleHealthz)
	h.mux.HandleFunc("GET /api/editions", h.handleListEditions)
	h.mux.HandleFunc("GET /api/editions/{editionId}", h.handleGetEdition)
	h.mux.HandleFunc("GET /api/calendar", h.handleCalendar)
	h.mux.HandleFunc("GET /api/news/active", h.handleActiveNews)
	h.mux.Handle("GET /", fileServer)

	return h
}

// ServeHTTP dispatches HTTP requests.
func (h *Handler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	h.mux.ServeHTTP(w, r)
}

func (h *Handler) handleHealthz(w http.ResponseWriter, _ *http.Request) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write([]byte(`{"status":"ok"}`))
}

type editionsResponse struct {
	ProjectID     string              `json:"projectId"`
	DatabaseID    string              `json:"databaseId"`
	FetchedAt     time.Time           `json:"fetchedAt"`
	Cached        bool                `json:"cached"`
	Editions      []firestore.Edition `json:"editions"`
	NextPageToken string              `json:"nextPageToken"`
}

type editionResponse struct {
	FetchedAt time.Time         `json:"fetchedAt"`
	Cached    bool              `json:"cached"`
	Edition   firestore.Edition `json:"edition"`
}

type calendarResponse struct {
	FetchedAt time.Time                     `json:"fetchedAt"`
	Cached    bool                          `json:"cached"`
	Month     string                        `json:"month"`
	Editions  []firestore.EditionIndexEntry `json:"editions"`
}

func (h *Handler) handleListEditions(w http.ResponseWriter, r *http.Request) {
	q := r.URL.Query()
	pageSize := h.cfg.DefaultPageSize
	if raw := q.Get("pageSize"); raw != "" {
		n, err := strconv.Atoi(raw)
		if err != nil || n < 1 {
			writeError(w, http.StatusBadRequest, "INVALID_ARGUMENT", "pageSize は 1 以上の整数で指定してください")
			return
		}
		pageSize = min(n, maxPageSize)
	}
	cursor, err := decodePageToken(q.Get("pageToken"))
	if err != nil {
		writeError(w, http.StatusBadRequest, "INVALID_ARGUMENT", "pageToken が不正です")
		return
	}

	key := fmt.Sprintf("list:%d:%s", pageSize, encodePageToken(cursor))
	entry, cached, err := h.load(r, key, func() (any, error) {
		return h.reader.ListEditions(r.Context(), pageSize, cursor)
	})
	if err != nil {
		h.writeReadError(w, "list editions", err)
		return
	}
	page := entry.value.(firestore.Page)
	writeJSON(w, http.StatusOK, editionsResponse{
		ProjectID:     h.cfg.ProjectID,
		DatabaseID:    h.cfg.DatabaseID,
		FetchedAt:     entry.fetchedAt,
		Cached:        cached,
		Editions:      nonNil(page.Editions),
		NextPageToken: encodePageToken(page.Next),
	})
}

func (h *Handler) handleGetEdition(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("editionId")
	if !editionIDRe.MatchString(id) {
		writeError(w, http.StatusBadRequest, "INVALID_ARGUMENT", "editionId が不正です")
		return
	}
	entry, cached, err := h.load(r, "edition:"+id, func() (any, error) {
		return h.reader.GetEdition(r.Context(), id)
	})
	if err != nil {
		h.writeReadError(w, "get edition", err)
		return
	}
	writeJSON(w, http.StatusOK, editionResponse{
		FetchedAt: entry.fetchedAt, Cached: cached, Edition: entry.value.(firestore.Edition),
	})
}

func (h *Handler) handleCalendar(w http.ResponseWriter, r *http.Request) {
	month := r.URL.Query().Get("month")
	t, err := time.Parse("2006-01", month)
	if err != nil {
		writeError(w, http.StatusBadRequest, "INVALID_ARGUMENT", "month は YYYY-MM 形式で指定してください")
		return
	}
	entry, cached, err := h.load(r, "calendar:"+month, func() (any, error) {
		return h.reader.ListMonth(r.Context(), t.Year(), t.Month())
	})
	if err != nil {
		h.writeReadError(w, "list month", err)
		return
	}
	writeJSON(w, http.StatusOK, calendarResponse{
		FetchedAt: entry.fetchedAt, Cached: cached, Month: month,
		Editions: nonNil(entry.value.([]firestore.EditionIndexEntry)),
	})
}

func (h *Handler) handleActiveNews(w http.ResponseWriter, r *http.Request) {
	now := h.now().UTC()
	entry, cached, err := h.loadFrom(h.activeCache, r, "active", func() (any, error) {
		return h.reader.ListActive(r.Context(), now)
	})
	if err != nil {
		h.writeReadError(w, "list active news", err)
		return
	}
	// Always filter at request time so cached editions never return expired items.
	items := filterActiveItems(entry.value.([]firestore.Edition), now)
	writeJSON(w, http.StatusOK, activeNewsResponse{
		FetchedAt: entry.fetchedAt,
		Cached:    cached,
		Items:     items,
	})
}

// load returns the cached value for key, or calls fetch and caches its result.
// Errors are never cached. refresh=1 or refresh=true skips the cached value.
func (h *Handler) load(r *http.Request, key string, fetch func() (any, error)) (cacheEntry, bool, error) {
	return h.loadFrom(h.cache, r, key, fetch)
}

func (h *Handler) loadFrom(c *ttlCache, r *http.Request, key string, fetch func() (any, error)) (cacheEntry, bool, error) {
	refresh := r.URL.Query().Get("refresh")
	if refresh != "1" && refresh != "true" {
		if e, ok := c.get(key); ok {
			return e, true, nil
		}
	}
	v, err := fetch()
	if err != nil {
		return cacheEntry{}, false, err
	}
	return c.put(key, v), false, nil
}

func (h *Handler) writeReadError(w http.ResponseWriter, op string, err error) {
	if errors.Is(err, firestore.ErrNotFound) {
		writeError(w, http.StatusNotFound, "NOT_FOUND", "エディションが見つかりません")
		return
	}
	h.cfg.Logger.Error("firestore read failed", "op", op, "error", err)
	writeError(w, http.StatusBadGateway, "UPSTREAM_ERROR", "エディションを読み込めませんでした")
}

func nonNil[T any](s []T) []T {
	if s == nil {
		return []T{}
	}
	return s
}

func writeError(w http.ResponseWriter, status int, code, message string) {
	writeJSON(w, status, map[string]string{"error": message, "code": code})
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}
