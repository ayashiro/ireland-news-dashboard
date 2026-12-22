package web

import (
	"fmt"
	"testing"
	"time"
)

func TestTTLCacheExpiration(t *testing.T) {
	c := newTTLCache(20 * time.Millisecond)
	c.put("k", "v")

	if e, ok := c.get("k"); !ok || e.value != "v" {
		t.Fatalf("expected cache hit, got ok=%v value=%v", ok, e.value)
	}
	time.Sleep(30 * time.Millisecond)
	if _, ok := c.get("k"); ok {
		t.Fatalf("expected expired entry to miss")
	}
}

func TestTTLCacheMaxEntries(t *testing.T) {
	c := newTTLCache(time.Minute)
	for i := range maxCacheEntries + 20 {
		c.put(fmt.Sprintf("k%d", i), i)
	}
	if len(c.entries) > maxCacheEntries {
		t.Fatalf("cache exceeded maxEntries: got %d, max %d", len(c.entries), maxCacheEntries)
	}
}
