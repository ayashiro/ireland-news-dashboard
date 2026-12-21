# ireland-news-dashboard

A lightweight Go web application that reads collected Ireland news editions from Cloud Firestore (`ireland-news`) and displays them in a responsive dashboard.

## Features

- Reads `editions` directly from Cloud Firestore via the REST API (zero external Go dependencies).
- Edition switcher (latest, past editions, or all editions combined).
- Category filters (`weather_warning`, `transport`, `living`, `visa`, `event`, `other`) and instant keyword search.
- Displays verified source links, Dublin/JST timestamps, and model/token metadata.
- Built-in short-lived in-memory cache (`60s` default) with manual refresh (`?refresh=1`).

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `GCP_PROJECT_ID` | `renbaitter` | GCP / Firebase project ID |
| `FIRESTORE_DATABASE_ID` | `ireland-news` | Named Firestore database ID |
| `PORT` | `8080` | HTTP server port |
| `DEFAULT_LIMIT` | `20` | Default number of recent editions fetched |
| `CACHE_TTL` | `60s` | In-memory cache duration for Firestore queries |
| `FIRESTORE_ACCESS_TOKEN` | (none) | Optional static token; locally falls back to ADC, on Cloud Run uses the metadata server |

## Running Locally

```sh
go test ./...
go run ./cmd/dashboard
```

Then open http://localhost:8080 in your browser.
Locally, the server automatically uses Application Default Credentials (`~/.config/gcloud/application_default_credentials.json`).
