package firestore

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"path"
	"strings"
	"testing"
	"time"
)

func editionDocJSON(id, createdAt string) string {
	return fmt.Sprintf(`{"document": {"name": "projects/renbaitter/databases/ireland-news/documents/editions/%s", "fields": {
		"editionId": {"stringValue": "%s"},
		"status": {"stringValue": "ready"},
		"createdAt": {"timestampValue": "%s"},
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
	}}}`, id, id, createdAt)
}

func TestListEditionsQueryAndHasMore(t *testing.T) {
	var captured map[string]any
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Header.Get("Authorization") != "Bearer test-token" {
			t.Errorf("unexpected auth header: %q", r.Header.Get("Authorization"))
		}
		if r.URL.Path != "/projects/renbaitter/databases/ireland-news/documents:runQuery" {
			t.Errorf("unexpected path: %q", r.URL.Path)
		}
		body, _ := io.ReadAll(r.Body)
		if err := json.Unmarshal(body, &captured); err != nil {
			t.Errorf("invalid json body: %v", err)
		}
		// Return 3 docs for pageSize=2 (limit=3) -> Next should be set from 2nd doc.
		_, _ = io.WriteString(w, "["+
			editionDocJSON("2026-12-20-pm", "2026-12-20T18:00:00.123456Z")+","+
			editionDocJSON("2026-12-20-noon", "2026-12-20T12:00:00.654321Z")+","+
			editionDocJSON("2026-12-20-am", "2026-12-20T07:30:00Z")+
			"]")
	}))
	defer srv.Close()

	c := NewClient("renbaitter", "ireland-news", WithEndpoint(srv.URL), WithStaticToken("test-token"))

	// Without cursor: no startAt, limit = pageSize + 1.
	page, err := c.ListEditions(context.Background(), 2, nil)
	if err != nil {
		t.Fatal(err)
	}
	sq := captured["structuredQuery"].(map[string]any)
	if _, hasStartAt := sq["startAt"]; hasStartAt {
		t.Errorf("expected no startAt when cursor is nil")
	}
	if int(sq["limit"].(float64)) != 3 {
		t.Errorf("expected limit 3, got %v", sq["limit"])
	}
	if len(page.Editions) != 2 {
		t.Fatalf("want 2 editions, got %d", len(page.Editions))
	}
	if page.Next == nil {
		t.Fatalf("expected Next cursor when pageSize+1 docs returned")
	}
	if page.Next.DocID != "2026-12-20-noon" {
		t.Errorf("unexpected Next.DocID: %q", page.Next.DocID)
	}
	if page.Next.CreatedAt.UTC().Format(time.RFC3339Nano) != "2026-12-20T12:00:00.654321Z" {
		t.Errorf("unexpected Next.CreatedAt: %v", page.Next.CreatedAt)
	}

	// With cursor: startAt values ordered (createdAt, referenceValue), before=false.
	_, err = c.ListEditions(context.Background(), 2, page.Next)
	if err != nil {
		t.Fatal(err)
	}
	sq2 := captured["structuredQuery"].(map[string]any)
	startAt := sq2["startAt"].(map[string]any)
	if startAt["before"] != false {
		t.Errorf("expected before=false, got %v", startAt["before"])
	}
	vals := startAt["values"].([]any)
	if len(vals) != 2 {
		t.Fatalf("expected 2 cursor values, got %d", len(vals))
	}
	v0 := vals[0].(map[string]any)
	v1 := vals[1].(map[string]any)
	if v0["timestampValue"] != "2026-12-20T12:00:00.654321Z" {
		t.Errorf("unexpected timestampValue: %v", v0["timestampValue"])
	}
	wantRef := "projects/renbaitter/databases/ireland-news/documents/editions/2026-12-20-noon"
	if v1["referenceValue"] != wantRef {
		t.Errorf("want referenceValue %q, got %v", wantRef, v1["referenceValue"])
	}
}

func TestListEditionsLastPageAndTieBreaking(t *testing.T) {
	sameTime := "2026-12-20T07:30:00Z"
	allDocs := []struct {
		id string
		at string
	}{
		{"2026-12-20-pm", sameTime},
		{"2026-12-20-noon", sameTime},
		{"2026-12-20-am", sameTime},
	}

	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		var req struct {
			StructuredQuery struct {
				Limit   int `json:"limit"`
				StartAt *struct {
					Values []struct {
						TimestampValue string `json:"timestampValue"`
						ReferenceValue string `json:"referenceValue"`
					} `json:"values"`
				} `json:"startAt"`
			} `json:"structuredQuery"`
		}
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			t.Errorf("decode request: %v", err)
		}
		startIdx := 0
		if req.StructuredQuery.StartAt != nil {
			afterID := path.Base(req.StructuredQuery.StartAt.Values[1].ReferenceValue)
			for i, d := range allDocs {
				if d.id == afterID {
					startIdx = i + 1
					break
				}
			}
		}
		endIdx := startIdx + req.StructuredQuery.Limit
		if endIdx > len(allDocs) {
			endIdx = len(allDocs)
		}
		parts := make([]string, 0, endIdx-startIdx)
		for _, d := range allDocs[startIdx:endIdx] {
			parts = append(parts, editionDocJSON(d.id, d.at))
		}
		_, _ = io.WriteString(w, "["+strings.Join(parts, ",")+"]")
	}))
	defer srv.Close()

	c := NewClient("renbaitter", "ireland-news", WithEndpoint(srv.URL), WithStaticToken("test-token"))

	var got []string
	var cursor *Cursor
	for {
		page, err := c.ListEditions(context.Background(), 2, cursor)
		if err != nil {
			t.Fatal(err)
		}
		for _, ed := range page.Editions {
			got = append(got, ed.EditionID)
		}
		if page.Next == nil {
			break
		}
		cursor = page.Next
	}
	want := []string{"2026-12-20-pm", "2026-12-20-noon", "2026-12-20-am"}
	if strings.Join(got, ",") != strings.Join(want, ",") {
		t.Fatalf("got %v, want %v", got, want)
	}
}

func TestGetEdition(t *testing.T) {
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.URL.Path {
		case "/projects/renbaitter/databases/ireland-news/documents/editions/2026-12-20-am":
			_, _ = io.WriteString(w, `{"name": "projects/renbaitter/databases/ireland-news/documents/editions/2026-12-20-am", "fields": {
				"editionId": {"stringValue": "2026-12-20-am"},
				"status": {"stringValue": "ready"},
				"createdAt": {"timestampValue": "2026-12-20T07:30:00Z"}
			}}`)
		case "/projects/renbaitter/databases/ireland-news/documents/editions/missing":
			w.WriteHeader(http.StatusNotFound)
		default:
			w.WriteHeader(http.StatusInternalServerError)
			_, _ = io.WriteString(w, "boom")
		}
	}))
	defer srv.Close()

	c := NewClient("renbaitter", "ireland-news", WithEndpoint(srv.URL), WithStaticToken("test-token"))

	ed, err := c.GetEdition(context.Background(), "2026-12-20-am")
	if err != nil || ed.EditionID != "2026-12-20-am" {
		t.Fatalf("unexpected result: ed=%+v err=%v", ed, err)
	}
	if _, err := c.GetEdition(context.Background(), "missing"); !errors.Is(err, ErrNotFound) {
		t.Fatalf("expected ErrNotFound, got %v", err)
	}
	if _, err := c.GetEdition(context.Background(), "server-err"); err == nil || errors.Is(err, ErrNotFound) {
		t.Fatalf("expected non-ErrNotFound error, got %v", err)
	}
}

func TestListMonthDecemberUpperBound(t *testing.T) {
	var captured map[string]any
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		body, _ := io.ReadAll(r.Body)
		if err := json.Unmarshal(body, &captured); err != nil {
			t.Errorf("invalid json: %v", err)
		}
		_, _ = io.WriteString(w, `[
			{"document": {"name": "projects/p/databases/d/documents/editions/2026-12-20-am", "fields": {
				"editionId": {"stringValue": "2026-12-20-am"},
				"status": {"stringValue": "ready"},
				"createdAt": {"timestampValue": "2026-12-20T07:30:00Z"}
			}}}
		]`)
	}))
	defer srv.Close()

	c := NewClient("renbaitter", "ireland-news", WithEndpoint(srv.URL), WithStaticToken("test-token"))
	entries, err := c.ListMonth(context.Background(), 2026, time.December)
	if err != nil {
		t.Fatal(err)
	}
	if len(entries) != 1 || entries[0].EditionID != "2026-12-20-am" {
		t.Fatalf("unexpected entries: %+v", entries)
	}
	sq := captured["structuredQuery"].(map[string]any)
	where := sq["where"].(map[string]any)
	comp := where["compositeFilter"].(map[string]any)
	filters := comp["filters"].([]any)
	if len(filters) != 2 {
		t.Fatalf("expected 2 filters, got %d", len(filters))
	}
	lower := filters[0].(map[string]any)["fieldFilter"].(map[string]any)["value"].(map[string]any)["stringValue"]
	upper := filters[1].(map[string]any)["fieldFilter"].(map[string]any)["value"].(map[string]any)["stringValue"]
	if lower != "2026-12-01" || upper != "2027-01-01" {
		t.Fatalf("unexpected bounds: [%v, %v)", lower, upper)
	}
}

func TestClientListActiveAndValidityDecoding(t *testing.T) {
	now := time.Date(2026, 12, 22, 12, 0, 0, 0, time.UTC)
	var gotQuery map[string]any
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		var body map[string]any
		_ = json.NewDecoder(r.Body).Decode(&body)
		gotQuery = body["structuredQuery"].(map[string]any)
		w.Header().Set("Content-Type", "application/json")
		_, _ = w.Write([]byte(`[
			{"document":{"name":"projects/p/databases/d/documents/editions/2026-12-22-am","fields":{
				"editionId":{"stringValue":"2026-12-22-am"},
				"status":{"stringValue":"ready"},
				"createdAt":{"timestampValue":"2026-12-22T07:00:00Z"},
				"maxValidUntil":{"timestampValue":"2026-12-29T00:00:00Z"},
				"items":{"arrayValue":{"values":[
					{"mapValue":{"fields":{
						"id":{"stringValue":"item-1"},
						"priority":{"integerValue":"1"},
						"headline":{"stringValue":"有効な記事"},
						"validUntil":{"timestampValue":"2026-12-29T00:00:00Z"},
						"validityBasis":{"stringValue":"stated"}
					}}},
					{"mapValue":{"fields":{
						"id":{"stringValue":"legacy-item"},
						"priority":{"integerValue":"2"},
						"headline":{"stringValue":"旧形式の記事"}
					}}}
				]}}
			}}}
		]`))
	}))
	defer srv.Close()

	c := NewClient("p", "d", WithEndpoint(srv.URL), WithStaticToken("tok"))
	eds, err := c.ListActive(context.Background(), now)
	if err != nil {
		t.Fatal(err)
	}
	if len(eds) != 1 {
		t.Fatalf("want 1 edition, got %d", len(eds))
	}
	if eds[0].MaxValidUntil == nil || !eds[0].MaxValidUntil.Equal(time.Date(2026, 12, 29, 0, 0, 0, 0, time.UTC)) {
		t.Errorf("unexpected MaxValidUntil: %v", eds[0].MaxValidUntil)
	}
	if eds[0].Items[0].ValidUntil == nil || eds[0].Items[0].ValidityBasis != "stated" {
		t.Errorf("unexpected item 0 validity: %+v", eds[0].Items[0])
	}
	if eds[0].Items[1].ValidUntil != nil || eds[0].Items[1].ValidityBasis != "" {
		t.Errorf("legacy item must have nil ValidUntil and empty ValidityBasis: %+v", eds[0].Items[1])
	}
	if limit, _ := gotQuery["limit"].(float64); int(limit) != maxActiveEditions {
		t.Errorf("limit = %v, want %d", gotQuery["limit"], maxActiveEditions)
	}
	ff := gotQuery["where"].(map[string]any)["fieldFilter"].(map[string]any)
	if ff["op"] != "GREATER_THAN" || ff["field"].(map[string]any)["fieldPath"] != "maxValidUntil" {
		t.Errorf("unexpected filter: %+v", ff)
	}
}

func TestDecodeKeyDate(t *testing.T) {
	str := func(s string) value { return value{StringValue: &s} }
	edition := func(keyDate value) map[string]value {
		item := value{MapValue: &mapValue{Fields: map[string]value{"keyDate": keyDate}}}
		return map[string]value{"items": {ArrayValue: &arrayValue{Values: []value{item}}}}
	}

	ed, err := decodeEdition(edition(value{MapValue: &mapValue{Fields: map[string]value{
		"kind": str("closure"), "start": str("2026-12-25"), "end": str("2026-12-29"),
	}}}))
	if err != nil {
		t.Fatal(err)
	}
	want := KeyDate{Kind: "closure", Start: "2026-12-25", End: "2026-12-29"}
	if got := ed.Items[0].KeyDate; got == nil || *got != want {
		t.Errorf("key date = %+v, want %+v", got, want)
	}

	null := "NULL_VALUE"
	ed, err = decodeEdition(edition(value{NullValue: &null}))
	if err != nil || ed.Items[0].KeyDate != nil {
		t.Errorf("null key date = %+v, %v", ed.Items[0].KeyDate, err)
	}
	if _, err := decodeEdition(edition(str("2026-12-29"))); err == nil {
		t.Error("want an error for a keyDate that is not a map")
	}
}

func TestDecodeFollowUpsAndRetired(t *testing.T) {
	str := func(s string) value { return value{StringValue: &s} }
	arr := func(vs ...value) value { return value{ArrayValue: &arrayValue{Values: vs}} }
	obj := func(f map[string]value) value { return value{MapValue: &mapValue{Fields: f}} }
	until := "2027-01-02T00:00:00Z"
	fields := func(followUp value) map[string]value {
		return map[string]value{
			"retired": arr(str("2026-12-26-am/a")),
			"items":   arr(obj(map[string]value{"followUps": arr(followUp)})),
		}
	}
	ed, err := decodeEdition(fields(obj(map[string]value{
		"headline": str("h"), "validUntil": {TimestampValue: &until},
		"keyDate": obj(map[string]value{"kind": str("disruption"), "end": str("2027-01-01")}),
	})))
	if err != nil {
		t.Fatal(err)
	}
	if len(ed.Retired) != 1 || ed.Retired[0] != "2026-12-26-am/a" {
		t.Errorf("retired = %v", ed.Retired)
	}
	fu := ed.Items[0].FollowUps
	if len(fu) != 1 || fu[0].Headline != "h" || fu[0].KeyDate.End != "2027-01-01" || fu[0].ValidUntil.Year() != 2027 {
		t.Errorf("follow-ups = %+v", fu)
	}
	if _, err := decodeEdition(fields(str("x"))); err == nil {
		t.Error("want an error for a follow-up that is not a map")
	}
}
