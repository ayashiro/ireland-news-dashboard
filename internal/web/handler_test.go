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
	editions []firestore.Edition
	calls    int
}

func (f *fakeReader) RecentEditions(context.Context, int) ([]firestore.Edition, error) {
	f.calls++
	return f.editions, nil
}

func TestHandlerServesEditionsWithCacheAndRefresh(t *testing.T) {
	reader := &fakeReader{
		editions: []firestore.Edition{{
			EditionID: "2026-12-20-am",
			Status:    "ready",
			Items:     []firestore.Item{{ID: "1", Headline: "テスト見出し"}},
		}},
	}
	h := NewHandler(reader, Config{
		ProjectID:    "renbaitter",
		DatabaseID:   "ireland-news",
		DefaultLimit: 10,
		CacheTTL:     time.Minute,
	})

	// First request hits Firestore.
	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, httptest.NewRequest(http.MethodGet, "/api/editions", nil))
	if rec.Code != http.StatusOK {
		t.Fatalf("want 200, got %d", rec.Code)
	}
	var res editionsResponse
	if err := json.Unmarshal(rec.Body.Bytes(), &res); err != nil {
		t.Fatal(err)
	}
	if res.Cached || len(res.Editions) != 1 || reader.calls != 1 {
		t.Fatalf("unexpected first response: cached=%v len=%d calls=%d", res.Cached, len(res.Editions), reader.calls)
	}

	// Second request uses cache.
	rec2 := httptest.NewRecorder()
	h.ServeHTTP(rec2, httptest.NewRequest(http.MethodGet, "/api/editions", nil))
	var res2 editionsResponse
	_ = json.Unmarshal(rec2.Body.Bytes(), &res2)
	if !res2.Cached || reader.calls != 1 {
		t.Fatalf("expected cached response: cached=%v calls=%d", res2.Cached, reader.calls)
	}

	// refresh=1 bypasses cache.
	rec3 := httptest.NewRecorder()
	h.ServeHTTP(rec3, httptest.NewRequest(http.MethodGet, "/api/editions?refresh=1", nil))
	if reader.calls != 2 {
		t.Fatalf("expected refresh to bypass cache, calls=%d", reader.calls)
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
