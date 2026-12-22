import { describe, expect, it } from "vitest";
import {
  formatDateTime,
  formatEditionLabel,
  formatValidUntil,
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

describe("formatValidUntil", () => {
  it("returns empty string when validUntil is missing or invalid", () => {
    expect(formatValidUntil(undefined, "stated")).toBe("");
    expect(formatValidUntil("", "estimated")).toBe("");
    expect(formatValidUntil("not-a-date", "stated")).toBe("");
  });

  it("shows previous calendar day for midnight in Dublin winter (GMT)", () => {
    // 2026-12-29 00:00 Dublin (GMT) -> valid through Dec 28
    expect(formatValidUntil("2026-12-29T00:00:00Z", "stated")).toBe(
      "12月28日まで"
    );
    expect(formatValidUntil("2026-12-29T00:00:00Z", "estimated")).toBe(
      "12月28日ごろまで（目安）"
    );
    expect(formatValidUntil("2026-12-29T00:00:00Z", "default")).toBe(
      "12月28日ごろまで（目安）"
    );
  });

  it("includes HH:MM when validUntil is not midnight", () => {
    expect(formatValidUntil("2026-12-28T18:30:00Z", "stated")).toBe(
      "12月28日 18:30まで"
    );
    expect(formatValidUntil("2026-12-28T09:05:00Z", "estimated")).toBe(
      "12月28日 09:05ごろまで（目安）"
    );
  });

  it("handles Europe/Dublin daylight saving time (IST UTC+1) and transitions", () => {
    // Spring forward 2026-03-29: next midnight is 2026-03-30 00:00 IST = 2026-03-29T23:00:00Z
    expect(formatValidUntil("2026-03-29T23:00:00Z", "stated")).toBe(
      "3月29日まで"
    );
    // Summer non-midnight: 2026-07-02T17:30:00Z = 2026-07-02 18:30 IST
    expect(formatValidUntil("2026-07-02T17:30:00Z", "stated")).toBe(
      "7月2日 18:30まで"
    );
    // Autumn fall back 2026-10-25: next midnight is 2026-10-26 00:00 GMT = 2026-10-26T00:00:00Z
    expect(formatValidUntil("2026-10-26T00:00:00Z", "stated")).toBe(
      "10月25日まで"
    );
    // Day before autumn fall back: 2026-10-24T23:00:00Z = 2026-10-25 00:00 IST -> Oct 24
    expect(formatValidUntil("2026-10-24T23:00:00Z", "estimated")).toBe(
      "10月24日ごろまで（目安）"
    );
  });
});
