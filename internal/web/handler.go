// Package web serves the Ireland News Dashboard UI and JSON API.
package web

import (
	"embed"
	"encoding/json"
	"io/fs"
	"log/slog"
	"net/http"
	"strconv"
	"sync"
	"time"

	"github.com/ayashiro/ireland-news-dashboard/internal/firestore"
)

//go:embed static/*
var staticFiles embed.FS

// Config configures the web handler.
type Config struct {
	ProjectID    string
	DatabaseID   string
	DefaultLimit int
	CacheTTL     time.Duration
	Logger       *slog.Logger
}

// Handler serves the dashboard static assets and API endpoints.
type Handler struct {
	reader firestore.Reader
	cfg    Config
	mux    *http.ServeMux

	mu        sync.Mutex
	cached    []firestore.Edition
	cachedAt  time.Time
	cachedLim int
}

// NewHandler creates a Handler backed by reader.
func NewHandler(reader firestore.Reader, cfg Config) *Handler {
	if cfg.DefaultLimit <= 0 {
		cfg.DefaultLimit = 20
	}
	if cfg.CacheTTL <= 0 {
		cfg.CacheTTL = 60 * time.Second
	}
	if cfg.Logger == nil {
		cfg.Logger = slog.Default()
	}

	h := &Handler{
		reader: reader,
		cfg:    cfg,
		mux:    http.NewServeMux(),
	}

	sub, err := fs.Sub(staticFiles, "static")
	if err != nil {
		panic(err)
	}
	fileServer := http.FileServer(http.FS(sub))

	h.mux.HandleFunc("GET /healthz", h.handleHealthz)
	h.mux.HandleFunc("GET /api/editions", h.handleEditions)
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
	ProjectID  string              `json:"projectId"`
	DatabaseID string              `json:"databaseId"`
	FetchedAt  time.Time           `json:"fetchedAt"`
	Cached     bool                `json:"cached"`
	Editions   []firestore.Edition `json:"editions"`
}

func (h *Handler) handleEditions(w http.ResponseWriter, r *http.Request) {
	limit := h.cfg.DefaultLimit
	if raw := r.URL.Query().Get("limit"); raw != "" {
		if n, err := strconv.Atoi(raw); err == nil && n > 0 && n <= 60 {
			limit = n
		}
	}
	forceRefresh := r.URL.Query().Get("refresh") == "1" || r.URL.Query().Get("refresh") == "true"

	h.mu.Lock()
	useCache := !forceRefresh && h.cached != nil && h.cachedLim == limit && time.Since(h.cachedAt) < h.cfg.CacheTTL
	if useCache {
		resp := editionsResponse{
			ProjectID:  h.cfg.ProjectID,
			DatabaseID: h.cfg.DatabaseID,
			FetchedAt:  h.cachedAt.UTC(),
			Cached:     true,
			Editions:   h.cached,
		}
		h.mu.Unlock()
		writeJSON(w, http.StatusOK, resp)
		return
	}
	h.mu.Unlock()

	editions, err := h.reader.RecentEditions(r.Context(), limit)
	if err != nil {
		h.cfg.Logger.Error("failed to fetch editions", "error", err)
		writeJSON(w, http.StatusBadGateway, map[string]string{
			"error": "Firestore からエディションを読み込めませんでした",
		})
		return
	}
	if editions == nil {
		editions = []firestore.Edition{}
	}

	now := time.Now().UTC()
	h.mu.Lock()
	h.cached = editions
	h.cachedAt = now
	h.cachedLim = limit
	h.mu.Unlock()

	writeJSON(w, http.StatusOK, editionsResponse{
		ProjectID:  h.cfg.ProjectID,
		DatabaseID: h.cfg.DatabaseID,
		FetchedAt:  now,
		Cached:     false,
		Editions:   editions,
	})
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}
