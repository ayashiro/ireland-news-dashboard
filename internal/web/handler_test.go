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
	editions     []firestore.Edition
	listCalls    int
	lastPageSize int
	getCalls     int
	monthCalls   int
	monthEntries []firestore.EditionIndexEntry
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
