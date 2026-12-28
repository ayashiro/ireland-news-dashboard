// Package firestore reads news editions from Cloud Firestore via the REST API v1.
package firestore

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"path"
	"path/filepath"
	"strconv"
	"strings"
	"sync"
	"time"
)

const (
	defaultFirestoreHost = "https://firestore.googleapis.com/v1"
	editionsCollection   = "editions"
	metadataTokenURL     = "http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token"
	googleOAuthTokenURL  = "https://oauth2.googleapis.com/token"
)

// Edition represents one collected news edition stored at editions/{editionId}.
type Edition struct {
	EditionID      string     `json:"editionId"`
	Status         string     `json:"status"`
	CreatedAt      time.Time  `json:"createdAt"`
	WindowStart    time.Time  `json:"windowStart"`
	WindowEnd      time.Time  `json:"windowEnd"`
	Provider       string     `json:"provider"`
	Model          string     `json:"model"`
	InputTokens    int64      `json:"inputTokens"`
	OutputTokens   int64      `json:"outputTokens"`
	ThinkingTokens int64      `json:"thinkingTokens"`
	SearchQueries  []string   `json:"searchQueries"`
	Attempts       int64      `json:"attempts"`
	Items          []Item     `json:"items"`
	MaxValidUntil  *time.Time `json:"maxValidUntil,omitempty"`
	// Retired lists "editionId/itemId" of older items this edition hides.
	Retired  []string  `json:"retired,omitempty"`
	ExpireAt time.Time `json:"expireAt"`
}

// Item represents a single news entry inside an edition.
type Item struct {
	ID            string     `json:"id"`
	Priority      int64      `json:"priority"`
	Category      string     `json:"category"`
	Source        string     `json:"source"`
	URL           string     `json:"url"`
	URLVerified   bool       `json:"urlVerified"`
	Headline      string     `json:"headline"`
	Lead          string     `json:"lead"`
	Detail        string     `json:"detail"`
	ValidUntil    *time.Time `json:"validUntil,omitempty"`
	ValidityBasis string     `json:"validityBasis,omitempty"`
	KeyDate       *KeyDate   `json:"keyDate,omitempty"`
	FollowUps     []FollowUp `json:"followUps,omitempty"`
}

// FollowUp is a later period of an item. It takes the item's place when the
// period before it ends.
type FollowUp struct {
	Headline   string    `json:"headline"`
	Lead       string    `json:"lead"`
	Detail     string    `json:"detail"`
	ValidUntil time.Time `json:"validUntil"`
	KeyDate    *KeyDate  `json:"keyDate,omitempty"`
}

// KeyDate is the date shown on a news item. Start and End are Dublin calendar
// dates ("YYYY-MM-DD", inclusive) or RFC 3339 UTC timestamps.
type KeyDate struct {
	Kind  string `json:"kind"`
	Start string `json:"start,omitempty"`
	End   string `json:"end,omitempty"`
}

// EditionIndexEntry is the lightweight form of an edition used by the calendar.
type EditionIndexEntry struct {
	EditionID string    `json:"editionId"`
	Status    string    `json:"status"`
	CreatedAt time.Time `json:"createdAt"`
}

// Cursor is a position in the (createdAt DESC, __name__ DESC) ordering.
type Cursor struct {
	CreatedAt time.Time
	DocID     string
}

// Page is one page of editions. Next is nil on the last page.
type Page struct {
	Editions []Edition
	Next     *Cursor
}

// ErrNotFound is returned by GetEdition when the document does not exist.
var ErrNotFound = errors.New("firestore: edition not found")

// Reader loads editions from storage.
type Reader interface {
	// ListEditions returns up to pageSize editions, newest first, after the cursor.
	ListEditions(ctx context.Context, pageSize int, after *Cursor) (Page, error)
	// GetEdition returns one edition, or ErrNotFound.
	GetEdition(ctx context.Context, id string) (Edition, error)
	// ListMonth returns index entries whose Dublin date is in the given month.
	ListMonth(ctx context.Context, year int, month time.Month) ([]EditionIndexEntry, error)
	// ListActive returns editions whose maxValidUntil is later than now.
	ListActive(ctx context.Context, now time.Time) ([]Edition, error)
}

// Option configures a Client.
type Option func(*Client)

// WithEndpoint overrides the Firestore REST API host (useful for tests).
func WithEndpoint(host string) Option {
	return func(c *Client) {
		c.baseURL = strings.TrimRight(host, "/") + c.baseURL[len(defaultFirestoreHost):]
	}
}

// WithStaticToken sets a fixed OAuth2 bearer token (useful for tests).
func WithStaticToken(token string) Option {
	return func(c *Client) {
		c.tokens = staticToken(token)
	}
}

// Client reads editions from a named Firestore database using net/http.
type Client struct {
	baseURL    string
	docRoot    string // "projects/{p}/databases/{d}/documents", used in referenceValue
	httpClient *http.Client
	tokens     tokenSource
}

// NewClient constructs a Firestore REST client.
// Credentials are resolved in order:
//  1. FIRESTORE_ACCESS_TOKEN environment variable
//  2. Local Application Default Credentials (GOOGLE_APPLICATION_CREDENTIALS or ~/.config/gcloud/application_default_credentials.json)
//  3. GCP metadata server (Cloud Run / GCE)
func NewClient(projectID, databaseID string, opts ...Option) *Client {
	c := &Client{
		baseURL: fmt.Sprintf("%s/projects/%s/databases/%s/documents",
			defaultFirestoreHost, url.PathEscape(projectID), url.PathEscape(databaseID)),
		docRoot:    fmt.Sprintf("projects/%s/databases/%s/documents", projectID, databaseID),
		httpClient: &http.Client{Timeout: 20 * time.Second},
	}
	if tok := strings.TrimSpace(os.Getenv("FIRESTORE_ACCESS_TOKEN")); tok != "" {
		c.tokens = staticToken(tok)
	} else if adc, ok := loadADC(); ok {
		c.tokens = &adcToken{
			client:       &http.Client{Timeout: 10 * time.Second},
			clientID:     adc.ClientID,
			clientSecret: adc.ClientSecret,
			refreshToken: adc.RefreshToken,
		}
	} else {
		c.tokens = &metadataToken{client: &http.Client{Timeout: 10 * time.Second}}
	}
	for _, opt := range opts {
		if opt != nil {
			opt(c)
		}
	}
	return c
}

// ListEditions implements Reader. It reads pageSize+1 documents so that it can
// tell whether another page exists without a second query.
func (c *Client) ListEditions(ctx context.Context, pageSize int, after *Cursor) (Page, error) {
	if pageSize <= 0 {
		return Page{Editions: []Edition{}}, nil
	}
	query := map[string]any{
		"from": []any{map[string]any{"collectionId": editionsCollection}},
		"orderBy": []any{
			map[string]any{"field": map[string]any{"fieldPath": "createdAt"}, "direction": "DESCENDING"},
			map[string]any{"field": map[string]any{"fieldPath": "__name__"}, "direction": "DESCENDING"},
		},
		"limit": pageSize + 1,
	}
	if after != nil {
		query["startAt"] = map[string]any{
			"values": []any{
				map[string]any{"timestampValue": after.CreatedAt.UTC().Format(time.RFC3339Nano)},
				map[string]any{"referenceValue": c.docRoot + "/" + editionsCollection + "/" + after.DocID},
			},
			"before": false, // start just after this position
		}
	}
	docs, err := c.runQuery(ctx, query)
	if err != nil {
		return Page{}, err
	}
	hasMore := len(docs) > pageSize
	if hasMore {
		docs = docs[:pageSize]
	}
	page := Page{Editions: make([]Edition, 0, len(docs))}
	for _, doc := range docs {
		ed, err := decodeEdition(doc.Fields)
		if err != nil {
			return Page{}, fmt.Errorf("firestore: decode %s: %w", doc.Name, err)
		}
		page.Editions = append(page.Editions, ed)
	}
	if hasMore {
		last := len(docs) - 1
		page.Next = &Cursor{CreatedAt: page.Editions[last].CreatedAt, DocID: path.Base(docs[last].Name)}
	}
	return page, nil
}

// GetEdition implements Reader.
func (c *Client) GetEdition(ctx context.Context, id string) (Edition, error) {
	status, body, err := c.do(ctx, http.MethodGet, "/"+editionsCollection+"/"+url.PathEscape(id), nil)
	if err != nil {
		return Edition{}, err
	}
	switch status {
	case http.StatusOK:
	case http.StatusNotFound:
		return Edition{}, ErrNotFound
	default:
		return Edition{}, statusError(status, body)
	}
	var doc document
	if err := json.Unmarshal(body, &doc); err != nil {
		return Edition{}, fmt.Errorf("firestore: decode document: %w", err)
	}
	ed, err := decodeEdition(doc.Fields)
	if err != nil {
		return Edition{}, fmt.Errorf("firestore: decode %s: %w", doc.Name, err)
	}
	return ed, nil
}

// maxMonthEntries is above the most a month can hold (31 days x 3 slots = 93).
const maxMonthEntries = 100

// ListMonth implements Reader. editionId starts with the Dublin date, so a string
// range on it selects one month, already in am, noon, pm order within a day.
func (c *Client) ListMonth(ctx context.Context, year int, month time.Month) ([]EditionIndexEntry, error) {
	first := time.Date(year, month, 1, 0, 0, 0, 0, time.UTC)
	editionID := map[string]any{"fieldPath": "editionId"}
	bound := func(op string, t time.Time) map[string]any {
		return map[string]any{"fieldFilter": map[string]any{
			"field": editionID, "op": op,
			"value": map[string]any{"stringValue": t.Format("2006-01-02")},
		}}
	}
	docs, err := c.runQuery(ctx, map[string]any{
		"select": map[string]any{"fields": []any{
			editionID,
			map[string]any{"fieldPath": "status"},
			map[string]any{"fieldPath": "createdAt"},
		}},
		"from": []any{map[string]any{"collectionId": editionsCollection}},
		"where": map[string]any{"compositeFilter": map[string]any{
			"op": "AND",
			"filters": []any{
				bound("GREATER_THAN_OR_EQUAL", first),
				bound("LESS_THAN", first.AddDate(0, 1, 0)),
			},
		}},
		"orderBy": []any{map[string]any{"field": editionID, "direction": "ASCENDING"}},
		"limit":   maxMonthEntries,
	})
	if err != nil {
		return nil, err
	}
	entries := make([]EditionIndexEntry, 0, len(docs))
	for _, doc := range docs {
		var decErr error
		d := decoder{f: doc.Fields, err: &decErr}
		e := EditionIndexEntry{EditionID: d.str("editionId"), Status: d.str("status"), CreatedAt: d.time("createdAt")}
		if decErr != nil {
			return nil, fmt.Errorf("firestore: decode %s: %w", doc.Name, decErr)
		}
		entries = append(entries, e)
	}
	return entries, nil
}

// maxActiveEditions bounds how many active editions ListActive reads (up to ~90 days x 3/day).
const maxActiveEditions = 300

// ListActive implements Reader. It queries editions whose maxValidUntil is
// strictly after now, capped at maxActiveEditions.
func (c *Client) ListActive(ctx context.Context, now time.Time) ([]Edition, error) {
	maxValidField := map[string]any{"fieldPath": "maxValidUntil"}
	docs, err := c.runQuery(ctx, map[string]any{
		"from": []any{map[string]any{"collectionId": editionsCollection}},
		"where": map[string]any{"fieldFilter": map[string]any{
			"field": maxValidField,
			"op":    "GREATER_THAN",
			"value": map[string]any{"timestampValue": now.UTC().Format(time.RFC3339Nano)},
		}},
		"orderBy": []any{map[string]any{"field": maxValidField, "direction": "ASCENDING"}},
		"limit":   maxActiveEditions,
	})
	if err != nil {
		return nil, err
	}
	editions := make([]Edition, 0, len(docs))
	for _, doc := range docs {
		ed, err := decodeEdition(doc.Fields)
		if err != nil {
			return nil, fmt.Errorf("firestore: decode %s: %w", doc.Name, err)
		}
		editions = append(editions, ed)
	}
	return editions, nil
}

type document struct {
	Name   string           `json:"name"`
	Fields map[string]value `json:"fields"`
}

func (c *Client) runQuery(ctx context.Context, structuredQuery map[string]any) ([]document, error) {
	status, body, err := c.do(ctx, http.MethodPost, ":runQuery", map[string]any{"structuredQuery": structuredQuery})
	if err != nil {
		return nil, err
	}
	if status != http.StatusOK {
		return nil, statusError(status, body)
	}
	var rows []struct {
		Document *document `json:"document"`
	}
	if err := json.Unmarshal(body, &rows); err != nil {
		return nil, fmt.Errorf("firestore: decode query result: %w", err)
	}
	docs := make([]document, 0, len(rows))
	for _, row := range rows {
		if row.Document != nil { // a row with only readTime has no document
			docs = append(docs, *row.Document)
		}
	}
	return docs, nil
}

// do sends one authenticated request; suffix is appended to baseURL.
func (c *Client) do(ctx context.Context, method, suffix string, payload any) (int, []byte, error) {
	var body io.Reader
	if payload != nil {
		b, err := json.Marshal(payload)
		if err != nil {
			return 0, nil, fmt.Errorf("firestore: marshal request: %w", err)
		}
		body = bytes.NewReader(b)
	}
	tok, err := c.tokens.Token(ctx)
	if err != nil {
		return 0, nil, fmt.Errorf("firestore: get access token: %w", err)
	}
	req, err := http.NewRequestWithContext(ctx, method, c.baseURL+suffix, body)
	if err != nil {
		return 0, nil, fmt.Errorf("firestore: create request: %w", err)
	}
	req.Header.Set("Authorization", "Bearer "+tok)
	if payload != nil {
		req.Header.Set("Content-Type", "application/json")
	}
	resp, err := c.httpClient.Do(req)
	if err != nil {
		return 0, nil, fmt.Errorf("firestore: send request: %w", err)
	}
	defer resp.Body.Close()
	respBody, err := io.ReadAll(io.LimitReader(resp.Body, 10<<20))
	if err != nil {
		return 0, nil, fmt.Errorf("firestore: read response: %w", err)
	}
	return resp.StatusCode, respBody, nil
}

func statusError(status int, body []byte) error {
	msg := string(body)
	if len(msg) > 500 {
		msg = msg[:500] + "..."
	}
	return fmt.Errorf("firestore: status %d: %s", status, msg)
}

// --- Firestore value decoder ---

type value struct {
	StringValue    *string     `json:"stringValue,omitempty"`
	IntegerValue   *string     `json:"integerValue,omitempty"`
	BooleanValue   *bool       `json:"booleanValue,omitempty"`
	TimestampValue *string     `json:"timestampValue,omitempty"`
	ArrayValue     *arrayValue `json:"arrayValue,omitempty"`
	MapValue       *mapValue   `json:"mapValue,omitempty"`
	NullValue      *string     `json:"nullValue,omitempty"`
}

type arrayValue struct {
	Values []value `json:"values,omitempty"`
}

type mapValue struct {
	Fields map[string]value `json:"fields,omitempty"`
}

func decodeEdition(fields map[string]value) (Edition, error) {
	var e Edition
	var err error
	d := decoder{f: fields, err: &err}
	e.EditionID = d.str("editionId")
	e.Status = d.str("status")
	e.CreatedAt = d.time("createdAt")
	e.WindowStart = d.time("windowStart")
	e.WindowEnd = d.time("windowEnd")
	e.Provider = d.str("provider")
	e.Model = d.str("model")
	e.InputTokens = d.int("inputTokens")
	e.OutputTokens = d.int("outputTokens")
	e.ThinkingTokens = d.int("thinkingTokens")
	e.Attempts = d.int("attempts")
	e.ExpireAt = d.time("expireAt")
	if t := d.time("maxValidUntil"); !t.IsZero() {
		e.MaxValidUntil = &t
	}
	e.SearchQueries = []string{}
	for _, v := range d.arr("searchQueries") {
		if v.StringValue != nil {
			e.SearchQueries = append(e.SearchQueries, *v.StringValue)
		}
	}
	for _, v := range d.arr("retired") {
		if v.StringValue != nil {
			e.Retired = append(e.Retired, *v.StringValue)
		}
	}
	e.Items = []Item{}
	for i, v := range d.arr("items") {
		if v.MapValue == nil {
			return e, fmt.Errorf("items[%d] is not a map", i)
		}
		id := decoder{f: v.MapValue.Fields, err: &err}
		var validUntil *time.Time
		if t := id.time("validUntil"); !t.IsZero() {
			validUntil = &t
		}
		e.Items = append(e.Items, Item{
			ID:            id.str("id"),
			Priority:      id.int("priority"),
			Category:      id.str("category"),
			Source:        id.str("source"),
			URL:           id.str("url"),
			URLVerified:   id.bool("urlVerified"),
			Headline:      id.str("headline"),
			Lead:          id.str("lead"),
			Detail:        id.str("detail"),
			ValidUntil:    validUntil,
			ValidityBasis: id.str("validityBasis"),
			KeyDate:       id.keyDate("keyDate"),
			FollowUps:     id.followUps("followUps"),
		})
	}
	return e, err
}

type decoder struct {
	f   map[string]value
	err *error
}

func (d decoder) fail(key, want string) {
	if *d.err == nil {
		*d.err = fmt.Errorf("field %q is not a %s", key, want)
	}
}

func (d decoder) str(k string) string {
	v, ok := d.f[k]
	if !ok || v.NullValue != nil {
		return ""
	}
	if v.StringValue == nil {
		d.fail(k, "string")
		return ""
	}
	return *v.StringValue
}

func (d decoder) int(k string) int64 {
	v, ok := d.f[k]
	if !ok || v.NullValue != nil {
		return 0
	}
	if v.IntegerValue == nil {
		d.fail(k, "integer")
		return 0
	}
	n, err := strconv.ParseInt(*v.IntegerValue, 10, 64)
	if err != nil {
		d.fail(k, "integer")
	}
	return n
}

func (d decoder) bool(k string) bool {
	v, ok := d.f[k]
	if !ok || v.NullValue != nil {
		return false
	}
	if v.BooleanValue == nil {
		d.fail(k, "boolean")
		return false
	}
	return *v.BooleanValue
}

func (d decoder) time(k string) time.Time {
	v, ok := d.f[k]
	if !ok || v.NullValue != nil {
		return time.Time{}
	}
	if v.TimestampValue == nil {
		d.fail(k, "timestamp")
		return time.Time{}
	}
	t, err := time.Parse(time.RFC3339Nano, *v.TimestampValue)
	if err != nil {
		d.fail(k, "timestamp")
	}
	return t
}

func (d decoder) keyDate(k string) *KeyDate {
	v, ok := d.f[k]
	if !ok || v.NullValue != nil {
		return nil
	}
	if v.MapValue == nil {
		d.fail(k, "map")
		return nil
	}
	kd := decoder{f: v.MapValue.Fields, err: d.err}
	return &KeyDate{Kind: kd.str("kind"), Start: kd.str("start"), End: kd.str("end")}
}

func (d decoder) followUps(k string) []FollowUp {
	var out []FollowUp
	for _, v := range d.arr(k) {
		if v.MapValue == nil {
			d.fail(k, "array of maps")
			return nil
		}
		fd := decoder{f: v.MapValue.Fields, err: d.err}
		out = append(out, FollowUp{
			Headline:   fd.str("headline"),
			Lead:       fd.str("lead"),
			Detail:     fd.str("detail"),
			ValidUntil: fd.time("validUntil"),
			KeyDate:    fd.keyDate("keyDate"),
		})
	}
	return out
}

func (d decoder) arr(k string) []value {
	v, ok := d.f[k]
	if !ok || v.NullValue != nil {
		return nil
	}
	if v.ArrayValue == nil {
		d.fail(k, "array")
		return nil
	}
	return v.ArrayValue.Values
}

// --- Credentials ---

type tokenSource interface {
	Token(ctx context.Context) (string, error)
}

type staticToken string

func (s staticToken) Token(context.Context) (string, error) { return string(s), nil }

type adcFile struct {
	Type         string `json:"type"`
	ClientID     string `json:"client_id"`
	ClientSecret string `json:"client_secret"`
	RefreshToken string `json:"refresh_token"`
}

func loadADC() (adcFile, bool) {
	path := strings.TrimSpace(os.Getenv("GOOGLE_APPLICATION_CREDENTIALS"))
	if path == "" {
		home, err := os.UserHomeDir()
		if err != nil {
			return adcFile{}, false
		}
		path = filepath.Join(home, ".config", "gcloud", "application_default_credentials.json")
	}
	b, err := os.ReadFile(path)
	if err != nil {
		return adcFile{}, false
	}
	var adc adcFile
	if err := json.Unmarshal(b, &adc); err != nil {
		return adcFile{}, false
	}
	if adc.Type != "authorized_user" || adc.ClientID == "" || adc.RefreshToken == "" {
		return adcFile{}, false
	}
	return adc, true
}

type adcToken struct {
	client       *http.Client
	clientID     string
	clientSecret string
	refreshToken string
	mu           sync.Mutex
	tok          string
	exp          time.Time
}

func (a *adcToken) Token(ctx context.Context) (string, error) {
	a.mu.Lock()
	defer a.mu.Unlock()
	if a.tok != "" && time.Now().Before(a.exp.Add(-time.Minute)) {
		return a.tok, nil
	}
	form := url.Values{
		"client_id":     {a.clientID},
		"client_secret": {a.clientSecret},
		"refresh_token": {a.refreshToken},
		"grant_type":    {"refresh_token"},
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, googleOAuthTokenURL, strings.NewReader(form.Encode()))
	if err != nil {
		return "", err
	}
	req.Header.Set("Content-Type", "application/x-www-form-urlencoded")
	resp, err := a.client.Do(req)
	if err != nil {
		return "", fmt.Errorf("adc token refresh: %w", err)
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		b, _ := io.ReadAll(io.LimitReader(resp.Body, 512))
		return "", fmt.Errorf("adc token refresh: status %d: %s", resp.StatusCode, b)
	}
	var t struct {
		AccessToken string `json:"access_token"`
		ExpiresIn   int64  `json:"expires_in"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&t); err != nil {
		return "", err
	}
	if t.AccessToken == "" {
		return "", errors.New("adc token refresh: empty token")
	}
	a.tok = t.AccessToken
	a.exp = time.Now().Add(time.Duration(t.ExpiresIn) * time.Second)
	return a.tok, nil
}

type metadataToken struct {
	client *http.Client
	mu     sync.Mutex
	tok    string
	exp    time.Time
}

func (m *metadataToken) Token(ctx context.Context) (string, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.tok != "" && time.Now().Before(m.exp.Add(-time.Minute)) {
		return m.tok, nil
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, metadataTokenURL, nil)
	if err != nil {
		return "", err
	}
	req.Header.Set("Metadata-Flavor", "Google")
	resp, err := m.client.Do(req)
	if err != nil {
		return "", fmt.Errorf("metadata server (run gcloud auth application-default login or set FIRESTORE_ACCESS_TOKEN locally): %w", err)
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		b, _ := io.ReadAll(io.LimitReader(resp.Body, 512))
		return "", fmt.Errorf("metadata server: status %d: %s", resp.StatusCode, b)
	}
	var t struct {
		AccessToken string `json:"access_token"`
		ExpiresIn   int64  `json:"expires_in"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&t); err != nil {
		return "", err
	}
	if t.AccessToken == "" {
		return "", errors.New("metadata server: empty token")
	}
	m.tok = t.AccessToken
	m.exp = time.Now().Add(time.Duration(t.ExpiresIn) * time.Second)
	return m.tok, nil
}
