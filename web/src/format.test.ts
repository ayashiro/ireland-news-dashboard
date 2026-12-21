import { describe, expect, it } from "vitest";
import {
  formatDateTime,
  formatEditionLabel,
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
