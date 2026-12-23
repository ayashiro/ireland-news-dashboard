import type { EditionIndexEntry } from "./types";

/** Minimal shape accepted by helpers for both Edition and EditionIndexEntry. */
export type DatedEdition = Pick<EditionIndexEntry, "editionId" | "createdAt">;

const DATE_PREFIX_RE = /^(\d{4}-\d{2}-\d{2})(?:-|$)/;

const SLOT_ORDER: Record<string, number> = {
  am: 1,
  noon: 2,
  pm: 3,
};

export interface CalendarCell {
  dateKey: string;
  day: number;
  inCurrentMonth: boolean;
}

const dublinDateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Dublin",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function formatDublinDateKey(date: Date): string {
  const parts = dublinDateFormatter.formatToParts(date);
  const y = parts.find((p) => p.type === "year")?.value ?? "";
  const m = parts.find((p) => p.type === "month")?.value ?? "";
  const d = parts.find((p) => p.type === "day")?.value ?? "";
  return `${y}-${m}-${d}`;
}

export function extractEditionDate(ed: DatedEdition): string | null {
  const match = DATE_PREFIX_RE.exec(ed.editionId);
  if (match?.[1]) {
    return match[1];
  }
  if (ed.createdAt) {
    const parsed = new Date(ed.createdAt);
    if (!Number.isNaN(parsed.getTime())) {
      return formatDublinDateKey(parsed);
    }
  }
  return null;
}

export function extractEditionSlotLabel(editionId: string): string {
  if (editionId.endsWith("-am")) return "朝";
  if (editionId.endsWith("-noon")) return "昼";
  if (editionId.endsWith("-pm")) return "夜";
  return editionId;
}

function getSlotRank(editionId: string): number {
  const suffix = editionId.split("-").at(-1) ?? "";
  return SLOT_ORDER[suffix] ?? 99;
}

export function groupEditionsByDate<T extends DatedEdition>(
  editions: readonly T[]
): Map<string, T[]> {
  const grouped = new Map<string, T[]>();
  for (const ed of editions) {
    const dateKey = extractEditionDate(ed);
    if (!dateKey) continue;
    const list = grouped.get(dateKey) ?? [];
    list.push(ed);
    grouped.set(dateKey, list);
  }
  for (const list of grouped.values()) {
    list.sort((a, b) => getSlotRank(a.editionId) - getSlotRank(b.editionId));
  }
  return grouped;
}

export function parseDateKey(
  dateKey: string
): { year: number; month: number; day: number } | null {
  const parts = dateKey.split("-").map(Number);
  const [year, month, day] = parts;
  if (
    year === undefined ||
    month === undefined ||
    day === undefined ||
    Number.isNaN(year) ||
    Number.isNaN(month) ||
    Number.isNaN(day)
  ) {
    return null;
  }
  return { year, month: month - 1, day };
}

/** Zero-based month (matching Date). Returns the YYYY-MM format expected by the API. */
export function toMonthKey(year: number, month: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}`;
}

/** Returns the current year and zero-based month in Europe/Dublin. */
export function getDublinYearMonth(now = new Date()): {
  year: number;
  month: number;
} {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Dublin",
    year: "numeric",
    month: "2-digit",
  }).formatToParts(now);
  const year = Number(parts.find((p) => p.type === "year")?.value);
  const month = Number(parts.find((p) => p.type === "month")?.value) - 1;
  return { year, month };
}

/** Returns true for the current and previous month in Europe/Dublin, where new editions may arrive. */
export function isRecentMonth(monthKey: string, now = new Date()): boolean {
  const { year, month } = getDublinYearMonth(now);
  const prev =
    month === 0 ? toMonthKey(year - 1, 11) : toMonthKey(year, month - 1);
  return monthKey === toMonthKey(year, month) || monthKey === prev;
}

export function getTodayDateKey(now = new Date()): string {
  return formatDublinDateKey(now);
}

export function getMonthCalendarCells(
  year: number,
  month: number
): CalendarCell[] {
  const firstDayOfWeek = new Date(Date.UTC(year, month, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const cells: CalendarCell[] = [];

  for (let i = 0; i < firstDayOfWeek; i++) {
    cells.push({ dateKey: "", day: 0, inCurrentMonth: false });
  }

  const monthStr = String(month + 1).padStart(2, "0");
  for (let day = 1; day <= daysInMonth; day++) {
    const dayStr = String(day).padStart(2, "0");
    cells.push({
      dateKey: `${year}-${monthStr}-${dayStr}`,
      day,
      inCurrentMonth: true,
    });
  }

  return cells;
}
