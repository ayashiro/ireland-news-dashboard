package web

import (
	"sync"
	"time"
)

const maxCacheEntries = 128

type cacheEntry struct {
	value     any
	fetchedAt time.Time
}

// ttlCache is a small keyed cache. Cached values are shared: never modify them.
type ttlCache struct {
	ttl     time.Duration
	now     func() time.Time
	mu      sync.Mutex
	entries map[string]cacheEntry
}

func newTTLCache(ttl time.Duration) *ttlCache {
	return newTTLCacheWithClock(ttl, time.Now)
}

func newTTLCacheWithClock(ttl time.Duration, now func() time.Time) *ttlCache {
	if now == nil {
		now = time.Now
	}
	return &ttlCache{ttl: ttl, now: now, entries: make(map[string]cacheEntry)}
}

func (c *ttlCache) get(key string) (cacheEntry, bool) {
	c.mu.Lock()
	defer c.mu.Unlock()
	e, ok := c.entries[key]
	if !ok || c.now().Sub(e.fetchedAt) >= c.ttl {
		return cacheEntry{}, false
	}
	return e, true
}

func (c *ttlCache) put(key string, value any) cacheEntry {
	c.mu.Lock()
	defer c.mu.Unlock()
	if _, exists := c.entries[key]; !exists && len(c.entries) >= maxCacheEntries {
		c.evictLocked()
	}
	e := cacheEntry{value: value, fetchedAt: c.now().UTC()}
	c.entries[key] = e
	return e
}

// evictLocked drops expired entries, or the oldest one if none has expired.
func (c *ttlCache) evictLocked() {
	now := c.now()
	var oldestKey string
	var oldest time.Time
	removed := false
	for k, e := range c.entries {
		if now.Sub(e.fetchedAt) >= c.ttl {
			delete(c.entries, k)
			removed = true
		} else if oldestKey == "" || e.fetchedAt.Before(oldest) {
			oldestKey, oldest = k, e.fetchedAt
		}
	}
	if !removed {
		delete(c.entries, oldestKey)
	}
}
