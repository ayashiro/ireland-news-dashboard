import { describe, expect, it } from "vitest";
import {
  classifyDeadlineGroup,
  findNewestEditionId,
  formatDateTime,
  formatEditionHeading,
  formatEditionLabel,
  formatEditionUpdatedText,
  formatValidUntil,
  groupActiveNews,
  isSafeHttpUrl,
  normalizeCategory,
  normalizePriority,
  resolveDeadline,
  sortActiveNews,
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

describe("resolveDeadline", () => {
  it("returns null for missing or invalid validUntil", () => {
    const now = new Date("2026-12-23T09:00:00Z");
    expect(resolveDeadline(undefined, "stated", now)).toBeNull();
    expect(resolveDeadline("", "stated", now)).toBeNull();
    expect(resolveDeadline("bad-date", "stated", now)).toBeNull();
  });

  it("emphasizes time instead of date when deadline is today with a time", () => {
    const now = new Date("2026-12-23T09:00:00Z"); // Wed Dec 23 Dublin
    const res = resolveDeadline("2026-12-23T21:00:00Z", "stated", now);
    expect(res).toMatchObject({
      year: 2026,
      month: 12,
      day: 23,
      weekday: "水",
      hasTime: true,
      timeLabel: "21:00",
      isToday: true,
      group: "今日まで",
      doorMonth: "12月",
      doorDay: "23",
      when: "21:00",
      sub: "今日まで",
    });

    const est = resolveDeadline("2026-12-23T18:30:00Z", "estimated", now);
    expect(est).toMatchObject({
      when: "18:30",
      sub: "今日ごろまで（目安）",
      group: "今日まで",
    });
  });

  it("maps Dublin midnight to the previous calendar day for door, row, and group", () => {
    // Today is Wed Dec 23 Dublin. Midnight of Dec 24 Dublin means valid through end of Dec 23 (today!).
    const now = new Date("2026-12-23T09:00:00Z");
    const todayMidnight = resolveDeadline(
      "2026-12-24T00:00:00Z",
      "stated",
      now
    );
    expect(todayMidnight).toMatchObject({
      year: 2026,
      month: 12,
      day: 23,
      hasTime: false,
      isToday: true,
      group: "今日まで",
      doorMonth: "12月",
      doorDay: "23",
      when: "12月23日",
      sub: "水曜まで",
    });

    // Midnight of Dec 27 Dublin -> Dec 26 (Sat) -> 今週まで
    const sat = resolveDeadline("2026-12-27T00:00:00Z", "stated", now);
    expect(sat).toMatchObject({
      day: 26,
      group: "今週まで",
      doorMonth: "12月",
      doorDay: "26",
      when: "12月26日",
      sub: "土曜まで",
    });
  });

  it("formats non-today deadlines with and without time and validityBasis", () => {
    const now = new Date("2026-12-23T09:00:00Z");
    const withTime = resolveDeadline("2026-12-24T18:00:00Z", "stated", now);
    expect(withTime).toMatchObject({
      group: "今週まで",
      when: "12月24日",
      sub: "木曜 18:00まで",
    });

    const nextMonth = resolveDeadline("2027-01-05T00:00:00Z", "estimated", now);
    expect(nextMonth).toMatchObject({
      year: 2027,
      month: 1,
      day: 4,
      group: "来月以降",
      doorMonth: "1月",
      doorDay: "4",
      when: "1月4日",
      sub: "月曜ごろまで（目安）",
    });
  });

  it("handles DST spring-forward and fall-back transitions accurately in Dublin", () => {
    // Spring forward 2026-03-29 (Sun): 2026-03-29T23:00:00Z is 2026-03-30 00:00 IST -> effective Mar 29
    const springNow = new Date("2026-03-29T10:00:00Z"); // Sun Mar 29 IST
    const springMidnight = resolveDeadline(
      "2026-03-29T23:00:00Z",
      "stated",
      springNow
    );
    expect(springMidnight).toMatchObject({
      year: 2026,
      month: 3,
      day: 29,
      hasTime: false,
      isToday: true,
      group: "今日まで",
      doorMonth: "3月",
      doorDay: "29",
      when: "3月29日",
      sub: "日曜まで",
    });

    // Fall back 2026-10-25 (Sun):
    // 2026-10-24T23:00:00Z is 2026-10-25 00:00 IST -> effective Oct 24 (Sat)
    const satBeforeFallback = new Date("2026-10-24T10:00:00Z");
    const oct24 = resolveDeadline(
      "2026-10-24T23:00:00Z",
      "stated",
      satBeforeFallback
    );
    expect(oct24).toMatchObject({
      month: 10,
      day: 24,
      isToday: true,
      group: "今日まで",
      when: "10月24日",
      sub: "土曜まで",
    });

    // 2026-10-26T00:00:00Z is 2026-10-26 00:00 GMT -> effective Oct 25 (Sun)
    const oct25 = resolveDeadline(
      "2026-10-26T00:00:00Z",
      "stated",
      satBeforeFallback
    );
    expect(oct25).toMatchObject({
      month: 10,
      day: 25,
      isToday: false,
      group: "今週まで",
      when: "10月25日",
      sub: "日曜まで",
    });
  });

  it("handles year-end to New Year rollover using Dublin time even when Tokyo is already next year", () => {
    // 2026-12-31T23:30:00Z is 2026-12-31 23:30 in Dublin, but 2027-01-01 08:30 in Tokyo.
    const dublinNewYearsEve = new Date("2026-12-31T23:30:00Z"); // Thu Dec 31 Dublin

    // Midnight of Jan 1 Dublin -> effective Dec 31 -> 今日まで
    const dec31 = resolveDeadline(
      "2027-01-01T00:00:00Z",
      "stated",
      dublinNewYearsEve
    );
    expect(dec31).toMatchObject({
      year: 2026,
      month: 12,
      day: 31,
      isToday: true,
      group: "今日まで",
      doorMonth: "12月",
      doorDay: "31",
    });

    // Jan 3, 2027 is Sunday of that same week -> 今週まで (top-to-bottom precedence)
    const jan3 = resolveDeadline(
      "2027-01-04T00:00:00Z",
      "stated",
      dublinNewYearsEve
    );
    expect(jan3).toMatchObject({
      year: 2027,
      month: 1,
      day: 3,
      group: "今週まで",
      doorMonth: "1月",
      doorDay: "3",
    });

    // Jan 4, 2027 (Monday next week) -> 来月以降
    const jan4 = resolveDeadline(
      "2027-01-05T00:00:00Z",
      "stated",
      dublinNewYearsEve
    );
    expect(jan4).toMatchObject({
      year: 2027,
      month: 1,
      day: 4,
      group: "来月以降",
    });
  });

  it("handles mid-week month change by matching 今週まで before 今月まで/来月以降", () => {
    // Wed Apr 29, 2026: week ends Sun May 3, 2026; month ends Thu Apr 30, 2026.
    const now = new Date("2026-04-29T10:00:00Z"); // IST UTC+1 -> 11:00 Dublin
    expect(classifyDeadlineGroup({ year: 2026, month: 4, day: 29 }, now)).toBe(
      "今日まで"
    );
    expect(classifyDeadlineGroup({ year: 2026, month: 4, day: 30 }, now)).toBe(
      "今週まで"
    );
    expect(classifyDeadlineGroup({ year: 2026, month: 5, day: 1 }, now)).toBe(
      "今週まで"
    );
    expect(classifyDeadlineGroup({ year: 2026, month: 5, day: 3 }, now)).toBe(
      "今週まで"
    );
    expect(classifyDeadlineGroup({ year: 2026, month: 5, day: 4 }, now)).toBe(
      "来月以降"
    );
  });

  it("handles Sunday today where no other days remain in 今週まで", () => {
    // Sun Dec 20, 2026
    const now = new Date("2026-12-20T12:00:00Z");
    expect(classifyDeadlineGroup({ year: 2026, month: 12, day: 20 }, now)).toBe(
      "今日まで"
    );
    expect(classifyDeadlineGroup({ year: 2026, month: 12, day: 21 }, now)).toBe(
      "今月まで"
    );
    expect(classifyDeadlineGroup({ year: 2026, month: 12, day: 31 }, now)).toBe(
      "今月まで"
    );
    expect(classifyDeadlineGroup({ year: 2027, month: 1, day: 1 }, now)).toBe(
      "来月以降"
    );
  });
});

describe("sortActiveNews", () => {
  it("sorts by validUntil ascending, then priority ascending, without mutating input", () => {
    const input = [
      { id: "a", priority: 1, validUntil: "2026-12-26T00:00:00Z" },
      { id: "b", priority: 3, validUntil: "2026-12-24T18:00:00Z" },
      { id: "c", priority: 2, validUntil: "2026-12-24T18:00:00Z" },
      { id: "d", priority: 1, validUntil: "2026-12-23T21:00:00Z" },
    ];
    const snapshot = input.map((i) => i.id);

    const sorted = sortActiveNews(input);

    expect(sorted.map((i) => i.id)).toEqual(["d", "c", "b", "a"]);
    expect(input.map((i) => i.id)).toEqual(snapshot);
    expect(sorted).not.toBe(input);
  });
});

describe("groupActiveNews", () => {
  it("groups items in canonical order and omits empty groups", () => {
    const now = new Date("2026-12-23T09:00:00Z"); // Wed Dec 23
    const items = [
      { id: "today", validUntil: "2026-12-23T21:00:00Z" },
      { id: "month", validUntil: "2026-12-31T00:00:00Z" },
      { id: "next", validUntil: "2027-01-05T00:00:00Z" },
    ];
    const groups = groupActiveNews(items, now);
    expect(groups.map((g) => g.group)).toEqual([
      "今日まで",
      "今月まで",
      "来月以降",
    ]);
    expect(groups[0]?.items.map((i) => i.id)).toEqual(["today"]);
    expect(groups[1]?.items.map((i) => i.id)).toEqual(["month"]);
    expect(groups[2]?.items.map((i) => i.id)).toEqual(["next"]);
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
      "12月23日（水）、ダブリン時間の朝に更新。"
    );
    expect(formatEditionUpdatedText("2026-12-23-noon")).toBe(
      "12月23日（水）、ダブリン時間の昼に更新。"
    );
    expect(formatEditionUpdatedText("2026-12-23-pm")).toBe(
      "12月23日（水）、ダブリン時間の夜に更新。"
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
