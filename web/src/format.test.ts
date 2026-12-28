import { describe, expect, it } from "vitest";
import {
  findNewestEditionId,
  formatDateTime,
  formatEditionHeading,
  formatEditionLabel,
  formatEditionUpdatedText,
  formatKeyDate,
  isSafeHttpUrl,
  normalizeCategory,
  normalizePriority,
} from "./format";

describe("normalizeCategory", () => {
  it("keeps valid categories unchanged", () => {
    expect(normalizeCategory("weather_warning")).toBe("weather_warning");
    expect(normalizeCategory("transport")).toBe("transport");
    expect(normalizeCategory("living")).toBe("living");
    expect(normalizeCategory("visa")).toBe("visa");
    expect(normalizeCategory("event")).toBe("event");
    expect(normalizeCategory("other")).toBe("other");
  });

  it("falls back to other for unknown values", () => {
    expect(normalizeCategory("unknown")).toBe("other");
    expect(normalizeCategory("")).toBe("other");
  });
});

describe("normalizePriority", () => {
  it("keeps priorities 1 through 4", () => {
    expect(normalizePriority(1)).toBe(1);
    expect(normalizePriority(2)).toBe(2);
    expect(normalizePriority(3)).toBe(3);
    expect(normalizePriority(4)).toBe(4);
  });

  it("falls back to 4 for out-of-range values", () => {
    expect(normalizePriority(0)).toBe(4);
    expect(normalizePriority(5)).toBe(4);
    expect(normalizePriority(-1)).toBe(4);
    expect(normalizePriority(Number.NaN)).toBe(4);
  });
});

describe("formatEditionLabel", () => {
  it("formats am/noon/pm edition IDs", () => {
    expect(formatEditionLabel("2026-12-20-am")).toBe("2026-12-20 朝");
    expect(formatEditionLabel("2026-12-20-noon")).toBe("2026-12-20 昼");
    expect(formatEditionLabel("2026-12-20-pm")).toBe("2026-12-20 夜");
  });

  it("handles empty or non-standard IDs", () => {
    expect(formatEditionLabel("")).toBe("");
    expect(formatEditionLabel("2026-12-20")).toBe("2026-12-20");
  });
});

describe("formatDateTime", () => {
  it("formats ISO timestamps in the given timezone", () => {
    expect(formatDateTime("2026-12-20T00:30:00Z", "Asia/Tokyo")).toBe(
      "12/20 09:30"
    );
    expect(formatDateTime("2026-12-20T00:30:00Z", "Europe/Dublin")).toBe(
      "12/20 00:30"
    );
  });

  it("returns dash for empty or invalid timestamps", () => {
    expect(formatDateTime("", "Asia/Tokyo")).toBe("-");
    expect(formatDateTime("not-a-date", "Asia/Tokyo")).toBe("-");
  });
});

describe("formatKeyDate", () => {
  const now = new Date("2026-12-27T09:00:00Z");

  it.each([
    ["closure", "2026-12-25", "2026-12-29", "休業", "12月25日〜29日"],
    ["event", "2026-12-27", "2027-01-04", "開催", "12月27日〜1月4日"],
    ["event", "2026-12-31", "2026-12-31", "開催", "12月31日"],
    ["disruption", undefined, "2027-01-04", "影響", "1月4日まで"],
    ["deadline", undefined, "2027-01-01", "締切", "1月1日"],
    ["deadline", undefined, "2027-01-01T17:00:00Z", "締切", "1月1日 17:00"],
    ["deadline", undefined, "2027-08-01", "締切", "2027年8月1日"],
    ["effective", "2027-01-01", undefined, "開始", "1月1日から"],
    ["alert", "2026-12-28T06:00:00Z", "2026-12-28T18:30:00Z", "警報", "12月28日 06:00〜18:30"],
    ["alert", "2026-12-28T21:00:00Z", "2026-12-29T09:00:00Z", "警報", "12月28日 21:00〜29日 09:00"],
  ])("formats %s %s to %s", (kind, start, end, label, text) => {
    expect(formatKeyDate({ kind, start, end }, now)).toEqual({
      label,
      text,
      ended: false,
    });
  });

  it("returns null when there is no date to show", () => {
    expect(formatKeyDate(undefined, now)).toBeNull();
    expect(formatKeyDate({ kind: "unknown", end: "2026-12-29" }, now)).toBeNull();
    expect(formatKeyDate({ kind: "closure" }, now)).toBeNull();
    expect(formatKeyDate({ kind: "closure", end: "bad" }, now)).toBeNull();
    expect(formatKeyDate({ kind: "closure", end: "2026-02-30" }, now)).toBeNull();
    expect(formatKeyDate({ kind: "effective", end: "2026-12-29" }, now)).toBeNull();
  });

  it("ignores reversed start bounds and supports default now", () => {
    expect(
      formatKeyDate({ kind: "closure", start: "2026-12-30", end: "2026-12-29" }, now)?.text
    ).toBe("12月29日まで");
    expect(
      formatKeyDate(
        { kind: "alert", start: "2026-12-28T18:30:00Z", end: "2026-12-28T06:00:00Z" },
        now
      )?.text
    ).toBe("12月28日 06:00");
    expect(formatKeyDate({ kind: "effective", start: "2027-01-01" })?.label).toBe("開始");
  });

  it("marks dates that have passed in Dublin", () => {
    const end = "2026-12-29";
    const ended = (at: string) =>
      formatKeyDate({ kind: "closure", end }, new Date(at))?.ended;
    expect(ended("2026-12-29T23:59:00Z")).toBe(false);
    expect(ended("2026-12-30T00:00:00Z")).toBe(true);
    expect(
      formatKeyDate({ kind: "alert", end: "2026-12-27T09:00:00Z" }, now)?.ended
    ).toBe(true);
  });

  it("uses Dublin summer time", () => {
    const summer = new Date("2026-07-01T09:00:00Z");
    expect(
      formatKeyDate({ kind: "alert", end: "2026-07-02T17:30:00Z" }, summer)?.text
    ).toBe("7月2日 18:30まで");
  });
});

describe("edition formatting helpers", () => {
  it("finds the newest editionId by date and slot order", () => {
    expect(findNewestEditionId([])).toBeNull();
    expect(
      findNewestEditionId([
        { editionId: "2026-12-22-pm" },
        { editionId: "2026-12-23-am" },
        { editionId: "2026-12-23-noon" },
        { editionId: "2026-12-21-pm" },
      ])
    ).toBe("2026-12-23-noon");
  });

  it("formats edition heading concisely and includes year when different", () => {
    const now = new Date("2026-12-23T09:00:00Z");
    expect(formatEditionHeading("2026-12-23-am", now)).toBe("12月23日 朝");
    expect(formatEditionHeading("2026-12-23-noon", now)).toBe("12月23日 昼");
    expect(formatEditionHeading("2026-12-23-pm", now)).toBe("12月23日 夜");
    expect(formatEditionHeading("2025-12-23-am", now)).toBe("2025年12月23日 朝");
  });

  it("formats edition update description with Dublin weekday and slot", () => {
    expect(formatEditionUpdatedText("2026-12-23-am")).toBe(
      "12月23日（水）の朝に更新"
    );
    expect(formatEditionUpdatedText("2026-12-23-noon")).toBe(
      "12月23日（水）の昼に更新"
    );
    expect(formatEditionUpdatedText("2026-12-23-pm")).toBe(
      "12月23日（水）の夜に更新"
    );
    expect(formatEditionUpdatedText("2026-12-23")).toBe(
      "12月23日（水）に更新"
    );
    expect(formatEditionUpdatedText("")).toBe("");
  });

  it("validates http/https URLs safely", () => {
    expect(isSafeHttpUrl("https://www.rte.ie/news/")).toBe(true);
    expect(isSafeHttpUrl("http://example.com")).toBe(true);
    expect(isSafeHttpUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeHttpUrl("")).toBe(false);
    expect(isSafeHttpUrl("not a url")).toBe(false);
  });
});
