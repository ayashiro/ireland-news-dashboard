package web

import (
	"encoding/base64"
	"encoding/json"
	"errors"
	"regexp"
	"time"

	"github.com/ayashiro/ireland-news-dashboard/internal/firestore"
)

var (
	errBadPageToken = errors.New("invalid page token")
	editionIDRe     = regexp.MustCompile(`^[A-Za-z0-9_-]{1,64}$`)
)

type pageToken struct {
	Version   int       `json:"v"`
	CreatedAt time.Time `json:"c"`
	DocID     string    `json:"id"`
}

func encodePageToken(c *firestore.Cursor) string {
	if c == nil {
		return ""
	}
	b, _ := json.Marshal(pageToken{Version: 1, CreatedAt: c.CreatedAt.UTC(), DocID: c.DocID})
	return base64.RawURLEncoding.EncodeToString(b)
}

func decodePageToken(raw string) (*firestore.Cursor, error) {
	if raw == "" {
		return nil, nil
	}
	b, err := base64.RawURLEncoding.DecodeString(raw)
	if err != nil {
		return nil, errBadPageToken
	}
	var t pageToken
	if err := json.Unmarshal(b, &t); err != nil {
		return nil, errBadPageToken
	}
	if t.Version != 1 || t.CreatedAt.IsZero() || !editionIDRe.MatchString(t.DocID) {
		return nil, errBadPageToken
	}
	return &firestore.Cursor{CreatedAt: t.CreatedAt, DocID: t.DocID}, nil
}
