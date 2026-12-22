// Command dashboard serves the Ireland News Dashboard web application.
package main

import (
	"context"
	"errors"
	"log/slog"
	"net/http"
	"os"
	"os/signal"
	"strconv"
	"strings"
	"syscall"
	"time"

	"github.com/ayashiro/ireland-news-dashboard/internal/firestore"
	"github.com/ayashiro/ireland-news-dashboard/internal/web"
)

func main() {
	logger := slog.New(slog.NewJSONHandler(os.Stdout, &slog.HandlerOptions{
		ReplaceAttr: func(_ []string, a slog.Attr) slog.Attr {
			switch a.Key {
			case slog.LevelKey:
				a.Key = "severity"
			case slog.MessageKey:
				a.Key = "message"
			}
			return a
		},
	}))

	projectID := envOrDefault("GCP_PROJECT_ID", envOrDefault("GOOGLE_CLOUD_PROJECT", "renbaitter"))
	databaseID := envOrDefault("FIRESTORE_DATABASE_ID", "ireland-news")
	port := envOrDefault("PORT", "8080")
	defaultPageSize := envIntOrDefault("DEFAULT_PAGE_SIZE", 5)
	cacheTTL := envDurationOrDefault("CACHE_TTL", 60*time.Second)

	client := firestore.NewClient(projectID, databaseID)
	handler := web.NewHandler(client, web.Config{
		ProjectID:       projectID,
		DatabaseID:      databaseID,
		DefaultPageSize: defaultPageSize,
		CacheTTL:        cacheTTL,
		Logger:          logger,
	})

	srv := &http.Server{
		Addr:              ":" + port,
		Handler:           handler,
		ReadHeaderTimeout: 10 * time.Second,
	}

	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()

	go func() {
		<-ctx.Done()
		shutdownCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancel()
		if err := srv.Shutdown(shutdownCtx); err != nil {
			logger.Error("graceful shutdown failed", "error", err)
		}
	}()

	logger.Info("starting ireland-news-dashboard",
		"port", port,
		"projectId", projectID,
		"databaseId", databaseID)

	if err := srv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
		logger.Error("server error", "error", err)
		os.Exit(1)
	}
}

func envOrDefault(key, def string) string {
	if v := strings.TrimSpace(os.Getenv(key)); v != "" {
		return v
	}
	return def
}

func envIntOrDefault(key string, def int) int {
	raw := strings.TrimSpace(os.Getenv(key))
	if raw == "" {
		return def
	}
	n, err := strconv.Atoi(raw)
	if err != nil || n <= 0 {
		return def
	}
	return n
}

func envDurationOrDefault(key string, def time.Duration) time.Duration {
	raw := strings.TrimSpace(os.Getenv(key))
	if raw == "" {
		return def
	}
	d, err := time.ParseDuration(raw)
	if err != nil || d <= 0 {
		return def
	}
	return d
}
