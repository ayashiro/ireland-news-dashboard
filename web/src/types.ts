export type NewsCategory =
  | "weather_warning"
  | "transport"
  | "living"
  | "visa"
  | "event"
  | "other";

export type PriorityLevel = 1 | 2 | 3 | 4;

export type ValidityBasis = "stated" | "estimated" | "default";

/** Start and end are Dublin dates ("YYYY-MM-DD", inclusive) or ISO timestamps. */
export interface KeyDate {
  kind: string;
  start?: string;
  end?: string;
}

export interface NewsItem {
  id: string;
  priority: number;
  category: string;
  source: string;
  url: string;
  urlVerified: boolean;
  headline: string;
  lead: string;
  detail: string;
  validUntil?: string;
  validityBasis?: ValidityBasis | string;
  keyDate?: KeyDate;
}

export interface DisplayNewsItem extends NewsItem {
  editionId: string;
}

export interface ActiveNewsItem extends DisplayNewsItem {
  createdAt: string;
}

export interface Edition {
  editionId: string;
  status: string;
  createdAt: string;
  windowStart: string;
  windowEnd: string;
  provider: string;
  model: string;
  inputTokens: number;
  outputTokens: number;
  thinkingTokens: number;
  searchQueries: string[];
  attempts: number;
  items: NewsItem[];
  maxValidUntil?: string;
  expireAt: string;
}

/** Lightweight edition metadata for the calendar. Excludes items. */
export interface EditionIndexEntry {
  editionId: string;
  status: string;
  createdAt: string;
}

export interface EditionsResponse {
  projectId: string;
  databaseId: string;
  fetchedAt: string;
  cached: boolean;
  editions: Edition[];
  /** Empty string when there are no more pages. Treat as opaque. */
  nextPageToken: string;
}

export interface EditionResponse {
  fetchedAt: string;
  cached: boolean;
  edition: Edition;
}

export interface CalendarResponse {
  fetchedAt: string;
  cached: boolean;
  month: string;
  editions: EditionIndexEntry[];
}

export interface ActiveNewsResponse {
  fetchedAt: string;
  cached: boolean;
  items: ActiveNewsItem[];
}

export interface ApiErrorBody {
  error?: string;
  code?: string;
}
