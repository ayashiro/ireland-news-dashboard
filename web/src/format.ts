import type { KeyDate, NewsCategory, PriorityLevel } from "./types";

export const ACTIVE_NEWS_ID = "__active__";
export const ALL_EDITIONS_ID = "__all__";

export const CATEGORY_LABELS: Record<NewsCategory, string> = {
  weather_warning: "気象警報",
  transport: "交通",
  living: "暮らし",
  visa: "ビザ・手続き",
  event: "イベント",
  other: "その他",
};

export interface DublinDateParts {
  year: number;
  month: number;
  day: number;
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

const KEY_DATE_LABELS: ReadonlyMap<string, string> = new Map([
  ["deadline", "締切"],
  ["closure", "休業"],
  ["disruption", "影響"],
  ["event", "開催"],
  ["alert", "警報"],
  ["effective", "開始"],
]);

const DATE_ONLY_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Beyond this distance a month and day alone could be read as the wrong year. */
const SHOW_YEAR_AFTER_DAYS = 180;

interface KeyDateBound extends DublinDateParts {
  serial: number;
  /** "HH:MM", or empty for a whole day. */
  time: string;
  passed: boolean;
}

export interface KeyDateText {
  label: string;
  text: string;
  ended: boolean;
}

function parseKeyDateBound(
  raw: string | undefined,
  now: Date
): KeyDateBound | null {
  if (!raw) return null;
  const today = getDublinToday(now);
  const todaySerial = dateSerial(today.year, today.month, today.day);
  const match = DATE_ONLY_RE.exec(raw);
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const utc = new Date(Date.UTC(year, month - 1, day));
    if (
      utc.getUTCFullYear() !== year ||
      utc.getUTCMonth() + 1 !== month ||
      utc.getUTCDate() !== day
    ) {
      return null;
    }
    const serial = dateSerial(year, month, day);
    return { year, month, day, serial, time: "", passed: serial < todaySerial };
  }
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return null;
  const p = getDublinParts(date);
  const hh = String(p.hour).padStart(2, "0");
  const mm = String(p.minute).padStart(2, "0");
  return {
    year: p.year,
    month: p.month,
    day: p.day,
    serial: dateSerial(p.year, p.month, p.day),
    time: `${hh}:${mm}`,
    passed: date.getTime() <= now.getTime(),
  };
}

function formatBound(b: KeyDateBound, now: Date, omitMonth = false): string {
  const today = getDublinToday(now);
  const distance = Math.abs(
    b.serial - dateSerial(today.year, today.month, today.day)
  );
  const year =
    b.year !== today.year && distance > SHOW_YEAR_AFTER_DAYS
      ? `${b.year}年`
      : "";
  const day = omitMonth ? `${b.day}日` : `${year}${b.month}月${b.day}日`;
  return b.time ? `${day} ${b.time}` : day;
}

/**
 * Formats the date an article states, with a label for what the date means.
 * Returns null when there is no such date: validUntil is never used here because
 * it only says when the item leaves the active list.
 */
export function formatKeyDate(
  keyDate?: KeyDate,
  now = new Date()
): KeyDateText | null {
  const label = KEY_DATE_LABELS.get(keyDate?.kind ?? "");
  if (!keyDate || !label) return null;
  const start = parseKeyDateBound(keyDate.start, now);
  const end = parseKeyDateBound(keyDate.end, now);

  if (keyDate.kind === "effective") {
    return start
      ? { label, text: `${formatBound(start, now)}から`, ended: false }
      : null;
  }
  if (!end) return null;

  const ended = end.passed;
  if (keyDate.kind === "deadline") {
    return { label, text: formatBound(end, now), ended };
  }
  if (!start || start.serial > end.serial) {
    return { label, text: `${formatBound(end, now)}まで`, ended };
  }
  if (start.serial === end.serial) {
    const isTimedRange =
      start.time !== "" && end.time !== "" && start.time < end.time;
    const text = isTimedRange
      ? `${formatBound(start, now)}〜${end.time}`
      : formatBound(end, now);
    return { label, text, ended };
  }
  const sameMonth = start.year === end.year && start.month === end.month;
  return {
    label,
    text: `${formatBound(start, now)}〜${formatBound(end, now, sameMonth)}`,
    ended,
  };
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
 * Formats the update description from the newest active editionId
 * (e.g. "12月23日（水）の朝に更新").
 */
export function formatEditionUpdatedText(editionId: string): string {
  const parsed = parseEditionId(editionId);
  if (!parsed) return "";
  const weekday = getWeekdayJa(parsed.year, parsed.month, parsed.day);
  const slotLabel = EDITION_SLOT_JA[parsed.slot];
  if (slotLabel) {
    return `${parsed.month}月${parsed.day}日（${weekday}）の${slotLabel}に更新`;
  }
  return `${parsed.month}月${parsed.day}日（${weekday}）に更新`;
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
