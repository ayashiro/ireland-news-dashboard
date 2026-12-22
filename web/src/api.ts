import type {
  ActiveNewsResponse,
  ApiErrorBody,
  CalendarResponse,
  EditionResponse,
  EditionsResponse,
} from "./types";

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    // A proxy may answer with HTML, so the body is not always JSON.
    const body = (await res.json().catch(() => ({}))) as ApiErrorBody;
    throw new ApiError(res.status, body.error ?? `HTTP ${res.status}`);
  }
  return (await res.json()) as T;
}

export function listEditions(
  pageSize: number,
  pageToken = ""
): Promise<EditionsResponse> {
  const params = new URLSearchParams({ pageSize: String(pageSize) });
  if (pageToken) params.set("pageToken", pageToken);
  return getJson<EditionsResponse>(`/api/editions?${params}`);
}

export function getEdition(editionId: string): Promise<EditionResponse> {
  return getJson<EditionResponse>(
    `/api/editions/${encodeURIComponent(editionId)}`
  );
}

export function getCalendar(month: string): Promise<CalendarResponse> {
  return getJson<CalendarResponse>(
    `/api/calendar?${new URLSearchParams({ month })}`
  );
}

export function getActiveNews(): Promise<ActiveNewsResponse> {
  return getJson<ActiveNewsResponse>("/api/news/active");
}
