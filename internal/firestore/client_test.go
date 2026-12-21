package firestore

import (
	"context"
	"io"
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestRecentEditionsDecodesResponse(t *testing.T) {
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Header.Get("Authorization") != "Bearer test-token" {
			t.Errorf("unexpected auth header: %q", r.Header.Get("Authorization"))
		}
		if r.URL.Path != "/projects/renbaitter/databases/ireland-news/documents:runQuery" {
			t.Errorf("unexpected path: %q", r.URL.Path)
		}
		_, _ = io.WriteString(w, `[
			{"document": {"name": "projects/renbaitter/databases/ireland-news/documents/editions/2026-12-20-am", "fields": {
				"editionId": {"stringValue": "2026-12-20-am"},
				"status": {"stringValue": "ready"},
				"createdAt": {"timestampValue": "2026-12-20T07:30:00Z"},
				"windowStart": {"timestampValue": "2026-12-19T19:30:00Z"},
				"windowEnd": {"timestampValue": "2026-12-20T07:30:00Z"},
				"provider": {"stringValue": "gemini"},
				"model": {"stringValue": "gemini-helium"},
				"inputTokens": {"integerValue": "850"},
				"outputTokens": {"integerValue": "620"},
				"thinkingTokens": {"integerValue": "120"},
				"attempts": {"integerValue": "1"},
				"searchQueries": {"arrayValue": {"values": [{"stringValue": "ireland news"}]}},
				"items": {"arrayValue": {"values": [{"mapValue": {"fields": {
					"id": {"stringValue": "abc123"},
					"priority": {"integerValue": "1"},
					"category": {"stringValue": "weather_warning"},
					"source": {"stringValue": "Met Éireann"},
					"url": {"stringValue": "https://met.ie/warnings"},
					"urlVerified": {"booleanValue": true},
					"headline": {"stringValue": "強風警報"},
					"lead": {"stringValue": "西部に黄色の強風警報。"},
					"detail": {"stringValue": "外出時は注意してください。"}
				}}}]}},
				"expireAt": {"timestampValue": "2027-01-19T07:30:00Z"}
			}}}
		]`)
	}))
	defer srv.Close()

	c := NewClient("renbaitter", "ireland-news", WithEndpoint(srv.URL), WithStaticToken("test-token"))
	editions, err := c.RecentEditions(context.Background(), 10)
	if err != nil {
		t.Fatal(err)
	}
	if len(editions) != 1 {
		t.Fatalf("want 1 edition, got %d", len(editions))
	}
	ed := editions[0]
	if ed.EditionID != "2026-12-20-am" || ed.Status != "ready" || ed.InputTokens != 850 {
		t.Errorf("unexpected edition metadata: %+v", ed)
	}
	if len(ed.Items) != 1 || !ed.Items[0].URLVerified || ed.Items[0].Headline != "強風警報" {
		t.Errorf("unexpected items: %+v", ed.Items)
	}
}
