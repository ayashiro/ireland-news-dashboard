import type { NewsCategory, NewsItem, PriorityLevel } from "./types";

export const ACTIVE_NEWS_ID = "__active__";
export const ALL_EDITIONS_ID = "__all__";

export const CATEGORY_ORDER: readonly NewsCategory[] = [
  "weather_warning",
  "transport",
  "living",
  "visa",
  "event",
  "other",
];

export const CATEGORY_LABELS: Record<NewsCategory, string> = {
  weather_warning: "気象警報",
  transport: "交通",
  living: "暮らし",
  visa: "ビザ・手続き",
  event: "イベント",
  other: "その他",
};

export const PRIORITY_LABELS: Record<PriorityLevel, string> = {
  1: "P1 最重要",
  2: "P2 重要",
  3: "P3 注目",
  4: "P4 話題",
};

export type DeadlineGroup = "今日まで" | "今週まで" | "今月まで" | "来月以降";

export const DEADLINE_GROUPS: readonly DeadlineGroup[] = [
  "今日まで",
  "今週まで",
  "今月まで",
  "来月以降",
];

export interface DublinDateParts {
  year: number;
  month: number;
  day: number;
}

export interface ResolvedDeadline {
  year: number;
  month: number;
  day: number;
  weekday: string;
  hasTime: boolean;
  timeLabel: string;
  isToday: boolean;
  group: DeadlineGroup;
  doorMonth: string;
  doorDay: string;
  when: string;
  sub: string;
  ariaLabel: string;
}

const WEEKDAYS_JA = ["日", "月", "火", "水", "木", "金", "土"] as const;
const MS_PER_DAY = 86_400_000;
const DUBLIN_TZ = "Europe/Dublin";
const EDITION_ID_RE = /^(\d{4})-(\d{2})-(\d{2})(?:-(am|noon|pm))?$/;

const EDITION_SLOT_RANK: Record<string, number> = {
  am: 1,
  noon: 2,
  pm: 3,
};

const EDITION_SLOT_JA: Record<string, string> = {
  am: "朝",
  noon: "昼",
  pm: "夜",
};

export function normalizeCategory(raw: string): NewsCategory {
  switch (raw) {
    case "weather_warning":
    case "transport":
    case "living":
    case "visa":
    case "event":
    case "other":
      return raw;
    default:
      return "other";
  }
}

export function normalizePriority(raw: number): PriorityLevel {
  if (raw === 1 || raw === 2 || raw === 3 || raw === 4) {
    return raw;
  }
  return 4;
}

export function formatEditionLabel(id: string): string {
  if (!id) return "";
  if (id.endsWith("-am")) return `${id.slice(0, -3)} 朝`;
  if (id.endsWith("-noon")) return `${id.slice(0, -5)} 昼`;
  if (id.endsWith("-pm")) return `${id.slice(0, -3)} 夜`;
  return id;
}

export function formatDateTime(iso: string, timeZone: string): string {
  if (!iso) return "-";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat("ja-JP", {
    timeZone,
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

const dublinPartsFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: DUBLIN_TZ,
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

function getDublinParts(date: Date): {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
} {
  const parts = dublinPartsFormatter.formatToParts(date);
  const num = (type: Intl.DateTimeFormatPartTypes): number =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);
  return {
    year: num("year"),
    month: num("month"),
    day: num("day"),
    hour: num("hour"),
    minute: num("minute"),
    second: num("second"),
  };
}

export function getDublinToday(now = new Date()): DublinDateParts {
  const p = getDublinParts(now);
  return { year: p.year, month: p.month, day: p.day };
}

function dateSerial(year: number, month: number, day: number): number {
  return Math.floor(Date.UTC(year, month - 1, day) / MS_PER_DAY);
}

function getWeekdayIndex(year: number, month: number, day: number): number {
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

function getWeekdayJa(year: number, month: number, day: number): string {
  return WEEKDAYS_JA[getWeekdayIndex(year, month, day)] ?? "";
}

/**
 * Classifies an effective last-valid Dublin date into a deadline group
 * using top-to-bottom precedence: 今日まで -> 今週まで -> 今月まで -> 来月以降.
 */
export function classifyDeadlineGroup(
  effectiveDate: DublinDateParts,
  now = new Date()
): DeadlineGroup {
  const today = getDublinToday(now);
  const todaySerial = dateSerial(today.year, today.month, today.day);
  const effSerial = dateSerial(
    effectiveDate.year,
    effectiveDate.month,
    effectiveDate.day
  );

  if (effSerial <= todaySerial) {
    return "今日まで";
  }

  const todayDow = getWeekdayIndex(today.year, today.month, today.day);
  const daysUntilSunday = (7 - todayDow) % 7;
  const endOfWeekSerial = todaySerial + daysUntilSunday;
  if (effSerial <= endOfWeekSerial) {
    return "今週まで";
  }

  // Day 0 of (today.month) in 0-based UTC Date gives the last day of today's month.
  const endOfMonthSerial = Math.floor(
    Date.UTC(today.year, today.month, 0) / MS_PER_DAY
  );
  if (effSerial <= endOfMonthSerial) {
    return "今月まで";
  }

  return "来月以降";
}

/**
 * Resolves validUntil and validityBasis into unified Europe/Dublin deadline metadata
 * shared by the door terrace, list rows, and deadline grouping.
 * Returns null when validUntil is missing or invalid.
 */
export function resolveDeadline(
  validUntil?: string,
  validityBasis?: string,
  now = new Date()
): ResolvedDeadline | null {
  if (!validUntil) return null;
  const date = new Date(validUntil);
  if (Number.isNaN(date.getTime())) return null;

  const p = getDublinParts(date);
  const isMidnight = p.hour === 0 && p.minute === 0 && p.second === 0;
  let effective: DublinDateParts;
  let hasTime = false;
  let timeLabel = "";

  if (isMidnight) {
    // 12 hours before Dublin midnight is always noon of the previous Dublin date,
    // even across 23-hour spring-forward or 25-hour fall-back DST days.
    const prev = getDublinParts(new Date(date.getTime() - 12 * 60 * 60 * 1000));
    effective = { year: prev.year, month: prev.month, day: prev.day };
  } else {
    effective = { year: p.year, month: p.month, day: p.day };
    hasTime = true;
    const hh = String(p.hour).padStart(2, "0");
    const mm = String(p.minute).padStart(2, "0");
    timeLabel = `${hh}:${mm}`;
  }

  const today = getDublinToday(now);
  const isToday =
    effective.year === today.year &&
    effective.month === today.month &&
    effective.day === today.day;
  const weekday = getWeekdayJa(effective.year, effective.month, effective.day);
  const suffix = validityBasis === "stated" ? "まで" : "ごろまで（目安）";
  const group = classifyDeadlineGroup(effective, now);

  let when: string;
  let sub: string;
  if (isToday && hasTime) {
    when = timeLabel;
    sub = `今日${suffix}`;
  } else if (hasTime) {
    when = `${effective.month}月${effective.day}日`;
    sub = `${weekday}曜 ${timeLabel}${suffix}`;
  } else {
    when = `${effective.month}月${effective.day}日`;
    sub = `${weekday}曜${suffix}`;
  }

  return {
    year: effective.year,
    month: effective.month,
    day: effective.day,
    weekday,
    hasTime,
    timeLabel,
    isToday,
    group,
    doorMonth: `${effective.month}月`,
    doorDay: String(effective.day),
    when,
    sub,
    ariaLabel: `${when} ${sub}`,
  };
}

/**
 * Formats an item's validUntil timestamp in Dublin time.
 * Midnight (00:00:00) represents the start of the day after the last valid day,
 * so the previous calendar day is shown without a time. Non-midnight timestamps
 * include HH:MM. Returns "" when validUntil is missing or invalid.
 */
export function formatValidUntil(
  validUntil?: string,
  validityBasis?: string
): string {
  if (!validUntil) return "";
  const date = new Date(validUntil);
  if (Number.isNaN(date.getTime())) return "";

  const p = getDublinParts(date);
  let dateLabel: string;
  if (p.hour === 0 && p.minute === 0 && p.second === 0) {
    // 12 hours before Dublin midnight is always noon of the previous Dublin date,
    // even across 23-hour spring-forward or 25-hour fall-back DST days.
    const prev = getDublinParts(new Date(date.getTime() - 12 * 60 * 60 * 1000));
    dateLabel = `${prev.month}月${prev.day}日`;
  } else {
    const hh = String(p.hour).padStart(2, "0");
    const mm = String(p.minute).padStart(2, "0");
    dateLabel = `${p.month}月${p.day}日 ${hh}:${mm}`;
  }

  return validityBasis === "stated"
    ? `${dateLabel}まで`
    : `${dateLabel}ごろまで（目安）`;
}

/**
 * Returns a new array sorted by earliest validUntil, then lowest priority number.
 * Never mutates the input array.
 */
export function sortActiveNews<
  T extends Pick<NewsItem, "validUntil" | "priority">,
>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => {
    const ta = a.validUntil ? Date.parse(a.validUntil) : Number.NaN;
    const tb = b.validUntil ? Date.parse(b.validUntil) : Number.NaN;
    const validA = Number.isNaN(ta) ? Number.POSITIVE_INFINITY : ta;
    const validB = Number.isNaN(tb) ? Number.POSITIVE_INFINITY : tb;
    if (validA !== validB) {
      return validA - validB;
    }
    return normalizePriority(a.priority) - normalizePriority(b.priority);
  });
}

export interface DeadlineGroupBucket<T> {
  group: DeadlineGroup;
  items: T[];
}

/**
 * Groups items into non-empty deadline sections in canonical order.
 */
export function groupActiveNews<T extends Pick<NewsItem, "validUntil">>(
  items: readonly T[],
  now = new Date()
): DeadlineGroupBucket<T>[] {
  const buckets = new Map<DeadlineGroup, T[]>();
  for (const g of DEADLINE_GROUPS) {
    buckets.set(g, []);
  }
  for (const item of items) {
    const resolved = resolveDeadline(item.validUntil, undefined, now);
    const group: DeadlineGroup = resolved ? resolved.group : "来月以降";
    buckets.get(group)?.push(item);
  }
  const result: DeadlineGroupBucket<T>[] = [];
  for (const g of DEADLINE_GROUPS) {
    const list = buckets.get(g);
    if (list && list.length > 0) {
      result.push({ group: g, items: list });
    }
  }
  return result;
}

function parseEditionId(
  editionId: string
): { year: number; month: number; day: number; slot: string } | null {
  const match = EDITION_ID_RE.exec(editionId);
  if (!match?.[1] || !match[2] || !match[3]) return null;
  return {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
    slot: match[4] ?? "",
  };
}

function compareEditionIds(a: string, b: string): number {
  const pa = parseEditionId(a);
  const pb = parseEditionId(b);
  if (pa && pb) {
    const serialDiff =
      dateSerial(pa.year, pa.month, pa.day) -
      dateSerial(pb.year, pb.month, pb.day);
    if (serialDiff !== 0) return serialDiff;
    return (EDITION_SLOT_RANK[pa.slot] ?? 0) - (EDITION_SLOT_RANK[pb.slot] ?? 0);
  }
  return a.localeCompare(b);
}

/**
 * Returns the newest editionId among items, or null if none are present.
 */
export function findNewestEditionId(
  items: readonly { editionId: string }[]
): string | null {
  let newest: string | null = null;
  for (const item of items) {
    if (!item.editionId) continue;
    if (newest === null || compareEditionIds(item.editionId, newest) > 0) {
      newest = item.editionId;
    }
  }
  return newest;
}

/**
 * Formats an edition heading such as "12月23日 朝" (includes year if different from Dublin current year).
 */
export function formatEditionHeading(
  editionId: string,
  now = new Date()
): string {
  const parsed = parseEditionId(editionId);
  if (!parsed) return formatEditionLabel(editionId);
  const today = getDublinToday(now);
  const slotLabel = EDITION_SLOT_JA[parsed.slot] ?? "";
  const datePart =
    parsed.year !== today.year
      ? `${parsed.year}年${parsed.month}月${parsed.day}日`
      : `${parsed.month}月${parsed.day}日`;
  return slotLabel ? `${datePart} ${slotLabel}` : datePart;
}

/**
 * Formats the update description from the newest displayed editionId
 * (e.g. "12月23日（水）、ダブリン時間の朝に更新。").
 */
export function formatEditionUpdatedText(editionId: string): string {
  const parsed = parseEditionId(editionId);
  if (!parsed) return "";
  const weekday = getWeekdayJa(parsed.year, parsed.month, parsed.day);
  const slotLabel = EDITION_SLOT_JA[parsed.slot];
  if (slotLabel) {
    return `${parsed.month}月${parsed.day}日（${weekday}）、ダブリン時間の${slotLabel}に更新。`;
  }
  return `${parsed.month}月${parsed.day}日（${weekday}）、ダブリン時間で更新。`;
}

/**
 * Returns true only when url is a valid http/https URL.
 */
export function isSafeHttpUrl(raw: string): boolean {
  if (!raw) return false;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}
