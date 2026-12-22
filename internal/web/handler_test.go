package web

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
	"time"

	"github.com/ayashiro/ireland-news-dashboard/internal/firestore"
)

type fakeReader struct {
	editions       []firestore.Edition
	listCalls      int
	lastPageSize   int
	getCalls       int
	monthCalls     int
	monthEntries   []firestore.EditionIndexEntry
	activeEditions []firestore.Edition
	activeCalls    int
}

func (f *fakeReader) ListEditions(_ context.Context, pageSize int, after *firestore.Cursor) (firestore.Page, error) {
	f.listCalls++
	f.lastPageSize = pageSize
	start := 0
	if after != nil {
		for i, ed := range f.editions {
			if ed.EditionID == after.DocID {
				start = i + 1
				break
			}
		}
	}
	if start >= len(f.editions) {
		return firestore.Page{Editions: []firestore.Edition{}}, nil
	}
	end := start + pageSize
	var next *firestore.Cursor
	if end < len(f.editions) {
		last := f.editions[end-1]
		next = &firestore.Cursor{CreatedAt: last.CreatedAt, DocID: last.EditionID}
	} else {
		end = len(f.editions)
	}
	return firestore.Page{Editions: f.editions[start:end], Next: next}, nil
}

func (f *fakeReader) GetEdition(_ context.Context, id string) (firestore.Edition, error) {
	f.getCalls++
	for _, ed := range f.editions {
		if ed.EditionID == id {
			return ed, nil
		}
	}
	return firestore.Edition{}, firestore.ErrNotFound
}

func (f *fakeReader) ListMonth(_ context.Context, _ int, _ time.Month) ([]firestore.EditionIndexEntry, error) {
	f.monthCalls++
	return f.monthEntries, nil
}

func (f *fakeReader) ListActive(_ context.Context, _ time.Time) ([]firestore.Edition, error) {
	f.activeCalls++
	return f.activeEditions, nil
}

func TestHandlerListEditionsCacheRefreshAndPagination(t *testing.T) {
	reader := &fakeReader{
		editions: []firestore.Edition{
			{EditionID: "2026-12-20-pm", Status: "ready", CreatedAt: time.Date(2026, 12, 20, 18, 0, 0, 0, time.UTC)},
			{EditionID: "2026-12-20-am", Status: "ready", CreatedAt: time.Date(2026, 12, 20, 7, 0, 0, 0, time.UTC)},
		},
	}
	h := NewHandler(reader, Config{
		ProjectID:       "renbaitter",
		DatabaseID:      "ireland-news",
		DefaultPageSize: 5,
		CacheTTL:        time.Minute,
	})

	// First request hits reader.
	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, httptest.NewRequest(http.MethodGet, "/api/editions?pageSize=1", nil))
	if rec.Code != http.StatusOK {
		t.Fatalf("want 200, got %d", rec.Code)
	}
	var res editionsResponse
	if err := json.Unmarshal(rec.Body.Bytes(), &res); err != nil {
		t.Fatal(err)
	}
	if res.Cached || len(res.Editions) != 1 || res.NextPageToken == "" || reader.listCalls != 1 {
		t.Fatalf("unexpected first response: %+v calls=%d", res, reader.listCalls)
	}

	// Second request with same URL uses cache.
	rec2 := httptest.NewRecorder()
	h.ServeHTTP(rec2, httptest.NewRequest(http.MethodGet, "/api/editions?pageSize=1", nil))
	var res2 editionsResponse
	_ = json.Unmarshal(rec2.Body.Bytes(), &res2)
	if !res2.Cached || reader.listCalls != 1 {
		t.Fatalf("expected cached response: cached=%v calls=%d", res2.Cached, reader.listCalls)
	}

	// Next page does not collide with first page cache.
	rec3 := httptest.NewRecorder()
	h.ServeHTTP(rec3, httptest.NewRequest(http.MethodGet, "/api/editions?pageSize=1&pageToken="+res.NextPageToken, nil))
	var res3 editionsResponse
	_ = json.Unmarshal(rec3.Body.Bytes(), &res3)
	if res3.Cached || len(res3.Editions) != 1 || res3.Editions[0].EditionID != "2026-12-20-am" || reader.listCalls != 2 {
		t.Fatalf("unexpected second page: %+v calls=%d", res3, reader.listCalls)
	}

	// refresh=1 bypasses cache.
	rec4 := httptest.NewRecorder()
	h.ServeHTTP(rec4, httptest.NewRequest(http.MethodGet, "/api/editions?pageSize=1&refresh=1", nil))
	if reader.listCalls != 3 {
		t.Fatalf("expected refresh to bypass cache, calls=%d", reader.listCalls)
	}

	// pageSize=999 clamps to maxPageSize (20).
	rec5 := httptest.NewRecorder()
	h.ServeHTTP(rec5, httptest.NewRequest(http.MethodGet, "/api/editions?pageSize=999", nil))
	if rec5.Code != http.StatusOK || reader.lastPageSize != maxPageSize {
		t.Fatalf("expected clamped pageSize %d, code=%d got=%d", maxPageSize, rec5.Code, reader.lastPageSize)
	}
}

func TestHandlerValidationErrors(t *testing.T) {
	h := NewHandler(&fakeReader{}, Config{ProjectID: "renbaitter", DatabaseID: "ireland-news"})
	badURLs := []string{
		"/api/editions?pageSize=0",
		"/api/editions?pageSize=x",
		"/api/editions?pageToken=invalid!!!",
		"/api/calendar?month=2026-13",
		"/api/calendar",
		"/api/editions/bad..id!",
	}
	for _, u := range badURLs {
		rec := httptest.NewRecorder()
		h.ServeHTTP(rec, httptest.NewRequest(http.MethodGet, u, nil))
		if rec.Code != http.StatusBadRequest {
			t.Errorf("%s: want 400, got %d", u, rec.Code)
		}
	}
}

func TestHandlerGetEditionAndCalendar(t *testing.T) {
	reader := &fakeReader{
		editions: []firestore.Edition{{EditionID: "2026-12-20-am", Status: "ready"}},
		monthEntries: []firestore.EditionIndexEntry{
			{EditionID: "2026-12-20-am", Status: "ready"},
		},
	}
	h := NewHandler(reader, Config{ProjectID: "renbaitter", DatabaseID: "ireland-news"})

	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, httptest.NewRequest(http.MethodGet, "/api/editions/2026-12-20-am", nil))
	if rec.Code != http.StatusOK {
		t.Fatalf("get edition want 200, got %d", rec.Code)
	}

	recMiss := httptest.NewRecorder()
	h.ServeHTTP(recMiss, httptest.NewRequest(http.MethodGet, "/api/editions/2026-01-01-am", nil))
	if recMiss.Code != http.StatusNotFound {
		t.Fatalf("missing edition want 404, got %d", recMiss.Code)
	}

	recCal := httptest.NewRecorder()
	h.ServeHTTP(recCal, httptest.NewRequest(http.MethodGet, "/api/calendar?month=2026-12", nil))
	if recCal.Code != http.StatusOK || reader.monthCalls != 1 {
		t.Fatalf("calendar want 200, got %d calls=%d", recCal.Code, reader.monthCalls)
	}
}

func TestHandlerServesIndexAndHealthz(t *testing.T) {
	h := NewHandler(&fakeReader{}, Config{ProjectID: "renbaitter", DatabaseID: "ireland-news"})

	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, httptest.NewRequest(http.MethodGet, "/healthz", nil))
	if rec.Code != http.StatusOK {
		t.Fatalf("healthz want 200, got %d", rec.Code)
	}

	rec2 := httptest.NewRecorder()
	h.ServeHTTP(rec2, httptest.NewRequest(http.MethodGet, "/", nil))
	if rec2.Code != http.StatusOK {
		t.Fatalf("index want 200, got %d", rec2.Code)
	}
}

func timePtr(t time.Time) *time.Time { return &t }

func TestFilterActiveItemsExpiryDedupSortAndImmutability(t *testing.T) {
	now := time.Date(2026, 12, 22, 12, 0, 0, 0, time.UTC)

	edOld := firestore.Edition{
		EditionID: "2026-12-21-am",
		CreatedAt: now.Add(-24 * time.Hour),
		Items: []firestore.Item{
			// Duplicate URL (older edition) -> should lose to newer edition.
			{ID: "dup-old", Priority: 1, URL: "https://rte.ie/a", Headline: "旧記事", ValidUntil: timePtr(now.Add(24 * time.Hour)), ValidityBasis: "stated"},
			// Duplicate without URL (older edition) -> should lose to newer edition with same ID.
			{ID: "no-url-1", Priority: 2, URL: "", Headline: "URLなし旧", ValidUntil: timePtr(now.Add(12 * time.Hour)), ValidityBasis: "estimated"},
			// Exact expiry moment (validUntil == now) -> must be excluded.
			{ID: "exact-exp", Priority: 1, URL: "https://rte.ie/exact", Headline: "ちょうど失効", ValidUntil: timePtr(now), ValidityBasis: "stated"},
			// Legacy item without validUntil -> must be excluded.
			{ID: "legacy", Priority: 1, URL: "https://rte.ie/legacy", Headline: "古い記事"},
		},
	}
	edNew := firestore.Edition{
		EditionID: "2026-12-22-am",
		CreatedAt: now.Add(-2 * time.Hour),
		Items: []firestore.Item{
			// Duplicate URL (newer edition) -> should win.
			{ID: "dup-new", Priority: 2, URL: "https://rte.ie/a", Headline: "新記事", ValidUntil: timePtr(now.Add(48 * time.Hour)), ValidityBasis: "stated"},
			// Duplicate without URL (newer edition) -> should win.
			{ID: "no-url-1", Priority: 2, URL: "", Headline: "URLなし新", ValidUntil: timePtr(now.Add(10 * time.Hour)), ValidityBasis: "default"},
			// Higher priority (P1) with later expiry -> comes first.
			{ID: "p1-late", Priority: 1, URL: "https://rte.ie/p1-late", Headline: "P1遅め", ValidUntil: timePtr(now.Add(72 * time.Hour)), ValidityBasis: "stated"},
			// Higher priority (P1) with 1ns remaining -> comes before p1-late.
			{ID: "p1-soon", Priority: 1, URL: "https://rte.ie/p1-soon", Headline: "P1直前", ValidUntil: timePtr(now.Add(time.Nanosecond)), ValidityBasis: "stated"},
		},
	}

	editions := []firestore.Edition{edOld, edNew}
	origLen0, origLen1 := len(editions[0].Items), len(editions[1].Items)

	got := filterActiveItems(editions, now)

	// Verify cached input slices were not mutated.
	if len(editions[0].Items) != origLen0 || len(editions[1].Items) != origLen1 {
		t.Fatal("filterActiveItems must not mutate input editions")
	}

	wantOrder := []struct {
		id        string
		editionID string
		headline  string
	}{
		{"p1-soon", "2026-12-22-am", "P1直前"},
		{"p1-late", "2026-12-22-am", "P1遅め"},
		{"no-url-1", "2026-12-22-am", "URLなし新"},
		{"dup-new", "2026-12-22-am", "新記事"},
	}
	if len(got) != len(wantOrder) {
		t.Fatalf("got %d items, want %d: %+v", len(got), len(wantOrder), got)
	}
	for i, w := range wantOrder {
		if got[i].ID != w.id || got[i].EditionID != w.editionID || got[i].Headline != w.headline {
			t.Errorf("item[%d] = (%s, %s, %s), want (%s, %s, %s)",
				i, got[i].ID, got[i].EditionID, got[i].Headline, w.id, w.editionID, w.headline)
		}
		if !got[i].CreatedAt.Equal(edNew.CreatedAt) {
			t.Errorf("item[%d].CreatedAt = %v, want %v", i, got[i].CreatedAt, edNew.CreatedAt)
		}
	}
}

func TestHandlerActiveNewsFiltersExpiredItemsWhileCached(t *testing.T) {
	now := time.Date(2026, 12, 22, 12, 0, 0, 0, time.UTC)
	clock := func() time.Time { return now }

	reader := &fakeReader{
		activeEditions: []firestore.Edition{{
			EditionID: "2026-12-22-am",
			CreatedAt: now.Add(-1 * time.Hour),
			Items: []firestore.Item{
				{ID: "soon", Priority: 1, URL: "https://rte.ie/soon", Headline: "すぐ失効", ValidUntil: timePtr(now.Add(2 * time.Minute)), ValidityBasis: "stated"},
				{ID: "later", Priority: 2, URL: "https://rte.ie/later", Headline: "まだ有効", ValidUntil: timePtr(now.Add(2 * time.Hour)), ValidityBasis: "estimated"},
			},
		}},
	}
	h := NewHandler(reader, Config{
		ProjectID:      "renbaitter",
		DatabaseID:     "ireland-news",
		CacheTTL:       time.Minute,
		ActiveCacheTTL: 5 * time.Minute,
		Now:            clock,
	})

	// T0: both items are valid.
	rec1 := httptest.NewRecorder()
	h.ServeHTTP(rec1, httptest.NewRequest(http.MethodGet, "/api/news/active", nil))
	if rec1.Code != http.StatusOK {
		t.Fatalf("want 200, got %d", rec1.Code)
	}
	var res1 activeNewsResponse
	if err := json.Unmarshal(rec1.Body.Bytes(), &res1); err != nil {
		t.Fatal(err)
	}
	if res1.Cached || len(res1.Items) != 2 || reader.activeCalls != 1 {
		t.Fatalf("T0 unexpected: cached=%v items=%d calls=%d", res1.Cached, len(res1.Items), reader.activeCalls)
	}

	// T0 + 2m (still inside 5-minute active cache, after 60s default cache):
	// "soon" expires exactly at T0 + 2m and must be removed even on cache hit.
	now = now.Add(2 * time.Minute)
	rec2 := httptest.NewRecorder()
	h.ServeHTTP(rec2, httptest.NewRequest(http.MethodGet, "/api/news/active", nil))
	var res2 activeNewsResponse
	_ = json.Unmarshal(rec2.Body.Bytes(), &res2)
	if !res2.Cached || reader.activeCalls != 1 {
		t.Fatalf("T0+2m expected 5m cache hit: cached=%v calls=%d", res2.Cached, reader.activeCalls)
	}
	if len(res2.Items) != 1 || res2.Items[0].ID != "later" {
		t.Fatalf("T0+2m expected only 'later' item, got %+v", res2.Items)
	}

	// T0 + 5m: active cache expires, reader is queried again.
	now = now.Add(3 * time.Minute)
	rec3 := httptest.NewRecorder()
	h.ServeHTTP(rec3, httptest.NewRequest(http.MethodGet, "/api/news/active", nil))
	var res3 activeNewsResponse
	_ = json.Unmarshal(rec3.Body.Bytes(), &res3)
	if res3.Cached || reader.activeCalls != 2 {
		t.Fatalf("T0+5m expected cache miss: cached=%v calls=%d", res3.Cached, reader.activeCalls)
	}
}
