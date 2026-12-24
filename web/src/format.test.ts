import { describe, expect, it } from "vitest";
import {
  findNewestEditionId,
  formatDateTime,
  formatDeadline,
  formatEditionHeading,
  formatEditionLabel,
  formatEditionUpdatedText,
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

describe("formatDeadline", () => {
  const now = new Date("2026-12-23T09:00:00Z"); // Wed Dec 23 Dublin (GMT)

  it("returns empty string when validUntil is missing or invalid", () => {
    expect(formatDeadline(undefined, "stated", now)).toBe("");
    expect(formatDeadline("", "estimated", now)).toBe("");
    expect(formatDeadline("not-a-date", "stated", now)).toBe("");
  });

  it("formats all 8 cases from the spec table", () => {
    // Today, with a time
    expect(formatDeadline("2026-12-23T21:00:00Z", "stated", now)).toBe(
      "今日 21:00まで"
    );
    expect(formatDeadline("2026-12-23T21:00:00Z", "estimated", now)).toBe(
      "今日 21:00ごろまで（目安）"
    );
    expect(formatDeadline("2026-12-23T21:00:00Z", "default", now)).toBe(
      "今日 21:00ごろまで（目安）"
    );

    // Today, no time (next midnight 00:00 Dublin -> effective today)
    expect(formatDeadline("2026-12-24T00:00:00Z", "stated", now)).toBe(
      "今日まで"
    );
    expect(formatDeadline("2026-12-24T00:00:00Z", "estimated", now)).toBe(
      "今日いっぱい（目安）"
    );
    expect(formatDeadline("2026-12-24T00:00:00Z", undefined, now)).toBe(
      "今日いっぱい（目安）"
    );

    // Tomorrow or later, with a time
    expect(formatDeadline("2026-12-24T18:00:00Z", "stated", now)).toBe(
      "12月24日 18:00まで"
    );
    expect(formatDeadline("2026-12-24T18:00:00Z", "estimated", now)).toBe(
      "12月24日 18:00ごろまで（目安）"
    );

    // Tomorrow or later, no time (midnight -> previous day)
    expect(formatDeadline("2026-12-27T00:00:00Z", "stated", now)).toBe(
      "12月26日まで"
    );
    expect(formatDeadline("2027-01-05T00:00:00Z", "estimated", now)).toBe(
      "1月4日ごろまで（目安）"
    );
  });

  it("writes date directly and never uses 今日 for passed deadlines", () => {
    // Earlier today (already passed)
    expect(formatDeadline("2026-12-23T08:00:00Z", "stated", now)).toBe(
      "12月23日 08:00まで"
    );
    expect(formatDeadline("2026-12-23T08:00:00Z", "estimated", now)).toBe(
      "12月23日 08:00ごろまで（目安）"
    );

    // Yesterday, with a time
    expect(formatDeadline("2026-12-22T18:00:00Z", "stated", now)).toBe(
      "12月22日 18:00まで"
    );
    expect(formatDeadline("2026-12-22T18:00:00Z", "estimated", now)).toBe(
      "12月22日 18:00ごろまで（目安）"
    );

    // Yesterday, no time (midnight of Dec 23 -> effective Dec 22)
    expect(formatDeadline("2026-12-23T00:00:00Z", "stated", now)).toBe(
      "12月22日まで"
    );
    expect(formatDeadline("2026-12-23T00:00:00Z", "estimated", now)).toBe(
      "12月22日ごろまで（目安）"
    );
  });

  it("handles Europe/Dublin daylight saving time (IST UTC+1) and transitions", () => {
    // Spring forward 2026-03-29: next midnight is 2026-03-30 00:00 IST = 2026-03-29T23:00:00Z
    const springNow = new Date("2026-03-29T10:00:00Z");
    expect(formatDeadline("2026-03-29T23:00:00Z", "stated", springNow)).toBe(
      "今日まで"
    );
    expect(formatDeadline("2026-03-29T23:00:00Z", "estimated", springNow)).toBe(
      "今日いっぱい（目安）"
    );
    // Summer non-midnight: 2026-07-02T17:30:00Z = 2026-07-02 18:30 IST
    expect(formatDeadline("2026-07-02T17:30:00Z", "stated", springNow)).toBe(
      "7月2日 18:30まで"
    );

    // Autumn fall back 2026-10-25: next midnight is 2026-10-26 00:00 GMT = 2026-10-26T00:00:00Z
    const octNow = new Date("2026-10-24T10:00:00Z");
    expect(formatDeadline("2026-10-26T00:00:00Z", "stated", octNow)).toBe(
      "10月25日まで"
    );
    // Day before autumn fall back: 2026-10-24T23:00:00Z = 2026-10-25 00:00 IST -> Oct 24 (today)
    expect(formatDeadline("2026-10-24T23:00:00Z", "estimated", octNow)).toBe(
      "今日いっぱい（目安）"
    );
  });

  it("uses Europe/Dublin time even when Tokyo is already on the next day/year", () => {
    // 2026-12-31T23:30:00Z is 2026-12-31 23:30 in Dublin, 2027-01-01 08:30 in Tokyo.
    const dublinNewYearsEve = new Date("2026-12-31T23:30:00Z");
    expect(
      formatDeadline("2027-01-01T00:00:00Z", "stated", dublinNewYearsEve)
    ).toBe("今日まで");
    expect(
      formatDeadline("2027-01-01T00:00:00Z", "estimated", dublinNewYearsEve)
    ).toBe("今日いっぱい（目安）");
    expect(
      formatDeadline("2027-01-02T00:00:00Z", "stated", dublinNewYearsEve)
    ).toBe("1月1日まで");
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
