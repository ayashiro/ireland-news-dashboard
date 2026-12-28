# ireland-news-dashboard

A lightweight Go + TypeScript (Lit + Material Web) web application that reads collected Ireland news editions from Cloud Firestore (`ireland-news`) and displays them in a responsive dashboard.

## Architecture

- **Backend (`cmd/dashboard`, `internal/`)**: Go HTTP server that reads `editions` directly from Cloud Firestore via the REST API (zero external Go dependencies) and serves the API endpoints plus the compiled frontend assets embedded via `embed.FS`.
- **Frontend (`web/`)**: TypeScript + Lit + Vite application using Material Web (M3). On initial load it opens the "Currently valid" view (`GET /api/news/active`), loads calendar months and individual editions on demand, and paginates the "Show all" feed with a "Load more" button. Each card shows the item's `keyDate` in Dublin time with a label for what the date means (deadline, closure, disruption, event, alert or effective date), and no date when the item has none. `validUntil` is never shown: it only decides when an item leaves the "Currently valid" view. In development, Vite runs with HMR and proxies `/api` and `/healthz` to the Go backend; for production, `npm run build` outputs static assets to `internal/web/static/`.

## API Endpoints

- `GET /api/news/active` — Returns currently valid news items (`validUntil > now`) across active editions (`maxValidUntil > now`, up to 300 editions), without items that a newer edition lists in `retired`, showing the current period of items with `followUps`, deduplicated by URL (or item `id` when URL is empty, keeping the newest edition) and sorted by `priority` then earliest `validUntil`. Uses a separate 5-minute in-memory cache and re-filters expired items on every request.
- `GET /api/editions?pageSize=N&pageToken=...` — Returns editions newest first using a Firestore cursor (`pageSize` defaults to `DEFAULT_PAGE_SIZE`, max `20`).
- `GET /api/editions/{editionId}` — Returns a single edition (`404` if not found or expired by TTL).
- `GET /api/calendar?month=YYYY-MM` — Returns lightweight index entries (`editionId`, `status`, `createdAt`) for the given month (Dublin date).
- `GET /healthz` — Health check endpoint.

`/api/editions*` and `/api/calendar` share a per-key in-memory TTL cache (`CACHE_TTL`, default `60s`, max `128` entries), while `/api/news/active` uses its own 5-minute TTL cache. All `/api/*` endpoints accept `?refresh=1` or `?refresh=true` to bypass the cache. Errors and `404` responses are not cached.

## Prerequisites

- Go 1.24+
- Node.js 22+ (managed via `mise.toml` if you use [mise](https://mise.jdx.dev/))

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `GCP_PROJECT_ID` | `renbaitter` | GCP / Firebase project ID |
| `FIRESTORE_DATABASE_ID` | `ireland-news` | Named Firestore database ID |
| `PORT` | `8080` | HTTP server port |
| `DEFAULT_PAGE_SIZE` | `5` | Default page size for `/api/editions` (max `20`) |
| `CACHE_TTL` | `60s` | Per-key in-memory cache duration for Firestore queries |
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
