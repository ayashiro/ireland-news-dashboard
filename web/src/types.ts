export type NewsCategory =
  | "weather_warning"
  | "transport"
  | "living"
  | "visa"
  | "event"
  | "other";

export type PriorityLevel = 1 | 2 | 3 | 4;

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
}

export interface DisplayNewsItem extends NewsItem {
  editionId: string;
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
  expireAt: string;
}

/** カレンダー用の軽量データ。items は含まない。 */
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
  /** 続きがなければ空文字。中身は解釈しない。 */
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

export interface ApiErrorBody {
  error?: string;
  code?: string;
}
