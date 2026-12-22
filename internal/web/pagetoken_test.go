package web

import (
	"encoding/base64"
	"testing"
	"time"

	"github.com/ayashiro/ireland-news-dashboard/internal/firestore"
)

func TestPageTokenRoundTrip(t *testing.T) {
	ts := time.Date(2026, 12, 22, 7, 0, 12, 345678000, time.UTC)
	orig := &firestore.Cursor{CreatedAt: ts, DocID: "2026-12-22-am"}

	tok := encodePageToken(orig)
	got, err := decodePageToken(tok)
	if err != nil {
		t.Fatalf("decode failed: %v", err)
	}
	if got == nil || got.DocID != orig.DocID || !got.CreatedAt.Equal(orig.CreatedAt) {
		t.Fatalf("round-trip mismatch: got=%+v orig=%+v", got, orig)
	}
	if encodePageToken(nil) != "" {
		t.Fatalf("expected empty token for nil cursor")
	}
	if c, err := decodePageToken(""); err != nil || c != nil {
		t.Fatalf("expected (nil, nil) for empty token, got (%v, %v)", c, err)
	}
}

func TestDecodePageTokenRejectsInvalidInputs(t *testing.T) {
	cases := []struct {
		name string
		raw  string
	}{
		{"invalid base64", "!!!not-base64!!!"},
		{"invalid json", base64.RawURLEncoding.EncodeToString([]byte(`{bad`))},
		{"wrong version", base64.RawURLEncoding.EncodeToString([]byte(`{"v":2,"c":"2026-12-22T07:00:00Z","id":"2026-12-22-am"}`))},
		{"missing createdAt", base64.RawURLEncoding.EncodeToString([]byte(`{"v":1,"id":"2026-12-22-am"}`))},
		{"slash in id", base64.RawURLEncoding.EncodeToString([]byte(`{"v":1,"c":"2026-12-22T07:00:00Z","id":"../secret"}`))},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			if _, err := decodePageToken(tc.raw); err == nil {
				t.Fatalf("expected error for %s", tc.name)
			}
		})
	}
}
