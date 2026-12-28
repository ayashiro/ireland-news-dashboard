package web

import (
	"sort"
	"time"

	"github.com/ayashiro/ireland-news-dashboard/internal/firestore"
)

const defaultActiveCacheTTL = 5 * time.Minute

// ActiveItem is a currently valid news item enriched with its source edition metadata.
type ActiveItem struct {
	firestore.Item
	EditionID string    `json:"editionId"`
	CreatedAt time.Time `json:"createdAt"`
}

type activeNewsResponse struct {
	FetchedAt time.Time    `json:"fetchedAt"`
	Cached    bool         `json:"cached"`
	Items     []ActiveItem `json:"items"`
}

// filterActiveItems builds a fresh slice of items whose ValidUntil is strictly
// after now, deduplicated by URL (or item ID when URL is empty) keeping the
// newest edition, and sorted by priority ascending then earliest ValidUntil.
// Retired items are skipped, and an item whose first period has ended is shown
// with its next one. Cached editions are shared across requests and are never modified.
func filterActiveItems(editions []firestore.Edition, now time.Time) []ActiveItem {
	retired := make(map[string]bool)
	for _, ed := range editions {
		for _, key := range ed.Retired {
			retired[key] = true
		}
	}
	byKey := make(map[string]ActiveItem)
	for _, ed := range editions {
		for _, it := range ed.Items {
			if retired[ed.EditionID+"/"+it.ID] {
				continue
			}
			it, ok := currentPeriod(it, now)
			if !ok {
				continue
			}
			key := it.URL
			if key == "" {
				key = "id:" + it.ID
			}
			cand := ActiveItem{
				Item:      it,
				EditionID: ed.EditionID,
				CreatedAt: ed.CreatedAt,
			}
			if prev, exists := byKey[key]; exists {
				if !isNewerEdition(cand, prev) {
					continue
				}
			}
			byKey[key] = cand
		}
	}

	items := make([]ActiveItem, 0, len(byKey))
	for _, it := range byKey {
		items = append(items, it)
	}
	sort.Slice(items, func(i, j int) bool {
		a, b := items[i], items[j]
		if a.Priority != b.Priority {
			return a.Priority < b.Priority
		}
		if !a.ValidUntil.Equal(*b.ValidUntil) {
			return a.ValidUntil.Before(*b.ValidUntil)
		}
		if !a.CreatedAt.Equal(b.CreatedAt) {
			return a.CreatedAt.After(b.CreatedAt)
		}
		if a.EditionID != b.EditionID {
			return a.EditionID > b.EditionID
		}
		return a.ID < b.ID
	})
	return items
}

// currentPeriod returns it with the text and dates of its first period that has
// not ended at now, or false when every period has ended.
func currentPeriod(it firestore.Item, now time.Time) (firestore.Item, bool) {
	if it.ValidUntil == nil {
		return it, false
	}
	if it.ValidUntil.After(now) {
		return it, true
	}
	for _, fu := range it.FollowUps {
		if fu.ValidUntil.After(now) {
			until := fu.ValidUntil
			it.Headline, it.Lead, it.Detail = fu.Headline, fu.Lead, fu.Detail
			it.ValidUntil, it.KeyDate = &until, fu.KeyDate
			return it, true
		}
	}
	return it, false
}

func isNewerEdition(a, b ActiveItem) bool {
	if !a.CreatedAt.Equal(b.CreatedAt) {
		return a.CreatedAt.After(b.CreatedAt)
	}
	return a.EditionID > b.EditionID
}
