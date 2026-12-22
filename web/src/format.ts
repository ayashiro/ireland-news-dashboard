import type { NewsCategory, PriorityLevel } from "./types";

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

export const PRIORITY_LABELS: Record<PriorityLevel, string> = {
  1: "P1 最重要",
  2: "P2 重要",
  3: "P3 注目",
  4: "P4 話題",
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

const DUBLIN_TZ = "Europe/Dublin";

const dublinPartsFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: DUBLIN_TZ,
  month: "numeric",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

function getDublinParts(date: Date): {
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
    month: num("month"),
    day: num("day"),
    hour: num("hour"),
    minute: num("minute"),
    second: num("second"),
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
