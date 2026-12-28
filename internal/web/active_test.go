package web

import (
	"testing"
	"time"

	"github.com/ayashiro/ireland-news-dashboard/internal/firestore"
)

func TestFilterActiveItemsSwitchesToTheNextPeriod(t *testing.T) {
	firstEnd := time.Date(2026, 12, 27, 0, 0, 0, 0, time.UTC)
	secondEnd := time.Date(2027, 1, 2, 0, 0, 0, 0, time.UTC)
	editions := []firestore.Edition{{EditionID: "2026-12-24-am", Items: []firestore.Item{{
		ID: "rail", Headline: "鉄道が全便運休", ValidUntil: &firstEnd,
		KeyDate: &firestore.KeyDate{Kind: "disruption", Start: "2026-12-25", End: "2026-12-26"},
		FollowUps: []firestore.FollowUp{{
			Headline: "大晦日の特別ダイヤ", ValidUntil: secondEnd,
			KeyDate: &firestore.KeyDate{Kind: "disruption", Start: "2026-12-31", End: "2027-01-01"},
		}},
	}}}}
	cases := []struct {
		name     string
		now      time.Time
		headline string
		end      string
	}{
		{"first period", firstEnd.Add(-time.Second), "鉄道が全便運休", "2026-12-26"},
		{"next period", firstEnd, "大晦日の特別ダイヤ", "2027-01-01"},
		{"all ended", secondEnd, "", ""},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			got := filterActiveItems(editions, tc.now)
			if tc.headline == "" {
				if len(got) != 0 {
					t.Fatalf("want no items, got %+v", got)
				}
				return
			}
			if len(got) != 1 || got[0].Headline != tc.headline || got[0].KeyDate.End != tc.end {
				t.Errorf("got %+v", got)
			}
		})
	}
	if editions[0].Items[0].Headline != "鉄道が全便運休" {
		t.Error("cached editions must not be modified")
	}
}

func TestFilterActiveItemsHidesRetiredItems(t *testing.T) {
	now := time.Date(2026, 12, 27, 9, 0, 0, 0, time.UTC)
	end := now.Add(24 * time.Hour)
	got := filterActiveItems([]firestore.Edition{
		{EditionID: "2026-12-27-am", Retired: []string{"2026-12-26-am/a"}, Items: []firestore.Item{{ID: "a", ValidUntil: &end, Headline: "新"}}},
		{EditionID: "2026-12-26-am", Items: []firestore.Item{{ID: "a", ValidUntil: &end, Headline: "旧"}, {ID: "b", ValidUntil: &end, Headline: "別"}, {ID: "legacy", Headline: "期限なし"}}},
	}, now)
	if len(got) != 2 || got[0].Headline == "旧" || got[1].Headline == "旧" {
		t.Errorf("got %+v", got)
	}
}
