# ireland-news-dashboard

A lightweight Go + TypeScript web application that reads collected Ireland news editions from Cloud Firestore (`ireland-news`) and displays them in a responsive dashboard.

## Architecture

- **Backend (`cmd/dashboard`, `internal/`)**: Go HTTP server that reads `editions` directly from Cloud Firestore via the REST API (zero external Go dependencies) and serves both `/api/editions` and the compiled frontend assets embedded via `embed.FS`.
- **Frontend (`web/`)**: TypeScript + Vite application. In development, Vite runs with HMR and proxies `/api` and `/healthz` to the Go backend; for production, `npm run build` outputs static assets to `internal/web/static/`.

## Features

- Reads `editions` directly from Cloud Firestore via the REST API (zero external Go dependencies).
- Edition switcher (latest, past editions, or all editions combined).
- Category filters (`weather_warning`, `transport`, `living`, `visa`, `event`, `other`) and instant keyword search.
- Displays verified source links, Dublin/JST timestamps, and model/token metadata.
- Built-in short-lived in-memory cache (`60s` default) with manual refresh (`?refresh=1`).

## Prerequisites

- Go 1.24+
- Node.js 22+ (managed via `mise.toml` if you use [mise](https://mise.jdx.dev/))

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `GCP_PROJECT_ID` | `renbaitter` | GCP / Firebase project ID |
| `FIRESTORE_DATABASE_ID` | `ireland-news` | Named Firestore database ID |
| `PORT` | `8080` | HTTP server port |
| `DEFAULT_LIMIT` | `20` | Default number of recent editions fetched |
| `CACHE_TTL` | `60s` | In-memory cache duration for Firestore queries |
| `FIRESTORE_ACCESS_TOKEN` | (none) | Optional static token; locally falls back to ADC, on Cloud Run uses the metadata server |
| `VITE_API_TARGET` | `http://localhost:8080` | Backend URL proxied by Vite during frontend development |

## Running Locally (Development with TypeScript / Vite)

1. Start the Go backend API server:

```sh
go run ./cmd/dashboard
```

Locally, the server automatically uses Application Default Credentials (`~/.config/gcloud/application_default_credentials.json`).

2. In another terminal, install frontend dependencies and start the Vite dev server:

```sh
cd web
npm install
npm run dev
```

Then open http://localhost:5173 in your browser. Requests to `/api/*` and `/healthz` are proxied to `http://localhost:8080`.

## Building & Testing

```sh
# Frontend unit tests, typecheck, and production build (outputs to internal/web/static/)
cd web
npm test
npm run typecheck
npm run build

# Go vet and unit tests
cd ..
go vet ./...
go test ./...
```

After `npm run build`, running `go run ./cmd/dashboard` serves the built TypeScript UI directly at http://localhost:8080.
