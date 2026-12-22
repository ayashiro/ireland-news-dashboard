import { describe, expect, it } from "vitest";
import {
  extractEditionDate,
  extractEditionSlotLabel,
  getMonthCalendarCells,
  groupEditionsByDate,
  isRecentMonth,
  parseDateKey,
  toMonthKey,
} from "./calendar";
import type { Edition, EditionIndexEntry } from "./types";

function makeEdition(overrides: Partial<Edition>): Edition {
  return {
    editionId: "2026-12-20-am",
    status: "ready",
    createdAt: "2026-12-20T08:00:00Z",
    windowStart: "2026-12-19T20:00:00Z",
    windowEnd: "2026-12-20T08:00:00Z",
    provider: "gemini",
    model: "gemini-2.5-pro",
    inputTokens: 100,
    outputTokens: 50,
    thinkingTokens: 0,
    searchQueries: [],
    attempts: 1,
    items: [],
    expireAt: "2027-01-20T08:00:00Z",
    ...overrides,
  };
}

describe("extractEditionDate", () => {
  it("extracts YYYY-MM-DD from standard edition IDs", () => {
    expect(extractEditionDate(makeEdition({ editionId: "2026-12-20-am" }))).toBe(
      "2026-12-20"
    );
    expect(
      extractEditionDate(makeEdition({ editionId: "2026-12-20-noon" }))
    ).toBe("2026-12-20");
    expect(extractEditionDate(makeEdition({ editionId: "2026-12-20" }))).toBe(
      "2026-12-20"
    );
  });

  it("falls back to createdAt when editionId has no date prefix", () => {
    const date = extractEditionDate(
      makeEdition({
        editionId: "custom-edition",
        createdAt: "2026-03-05T12:00:00Z",
      })
    );
    expect(date).toMatch(/^2026-03-0[56]$/);
  });

  it("returns null when neither editionId nor createdAt is valid", () => {
    expect(
      extractEditionDate(
        makeEdition({ editionId: "invalid", createdAt: "not-a-date" })
      )
    ).toBeNull();
  });
});

describe("extractEditionSlotLabel", () => {
  it("maps known slot suffixes to Japanese labels", () => {
    expect(extractEditionSlotLabel("2026-12-20-am")).toBe("朝");
    expect(extractEditionSlotLabel("2026-12-20-noon")).toBe("昼");
    expect(extractEditionSlotLabel("2026-12-20-pm")).toBe("夜");
  });

  it("returns the original ID for unknown suffixes", () => {
    expect(extractEditionSlotLabel("2026-12-20-extra")).toBe(
      "2026-12-20-extra"
    );
  });
});

describe("groupEditionsByDate", () => {
  it("groups editions by date and sorts slots in am -> noon -> pm order", () => {
    const editions = [
      makeEdition({ editionId: "2026-12-20-pm" }),
      makeEdition({ editionId: "2026-12-19-am" }),
      makeEdition({ editionId: "2026-12-20-am" }),
      makeEdition({ editionId: "2026-12-20-noon" }),
    ];

    const grouped = groupEditionsByDate(editions);

    expect(grouped.size).toBe(2);
    expect(grouped.get("2026-12-20")?.map((e) => e.editionId)).toEqual([
      "2026-12-20-am",
      "2026-12-20-noon",
      "2026-12-20-pm",
    ]);
    expect(grouped.get("2026-12-19")?.map((e) => e.editionId)).toEqual([
      "2026-12-19-am",
    ]);
  });

  it("skips editions without extractable dates", () => {
    const grouped = groupEditionsByDate([
      makeEdition({ editionId: "broken", createdAt: "" }),
    ]);
    expect(grouped.size).toBe(0);
  });

  it("works with lightweight EditionIndexEntry objects without items", () => {
    const entries: EditionIndexEntry[] = [
      {
        editionId: "2026-12-20-pm",
        status: "ready",
        createdAt: "2026-12-20T18:00:00Z",
      },
      {
        editionId: "2026-12-20-am",
        status: "empty",
        createdAt: "2026-12-20T07:00:00Z",
      },
    ];
    const grouped = groupEditionsByDate(entries);
    expect(grouped.get("2026-12-20")?.map((e) => e.editionId)).toEqual([
      "2026-12-20-am",
      "2026-12-20-pm",
    ]);
  });
});

describe("toMonthKey", () => {
  it("formats zero-based months with leading zeros", () => {
    expect(toMonthKey(2026, 0)).toBe("2026-01");
    expect(toMonthKey(2026, 11)).toBe("2026-12");
  });
});

describe("isRecentMonth", () => {
  it("includes previous year December when Dublin time is January", () => {
    // 2026-12-31T23:30:00Z is still Dec in Dublin; 2027-01-01T00:30:00Z is Jan in Dublin.
    const janDublin = new Date("2027-01-01T00:30:00Z");
    expect(isRecentMonth("2027-01", janDublin)).toBe(true);
    expect(isRecentMonth("2026-12", janDublin)).toBe(true);
    expect(isRecentMonth("2026-11", janDublin)).toBe(false);
  });

  it("evaluates month boundary using Europe/Dublin timezone", () => {
    // 2026-11-30T23:30:00Z is 2026-11-30 in Dublin (still Nov, not Dec).
    const lateNovUtc = new Date("2026-11-30T23:30:00Z");
    expect(isRecentMonth("2026-11", lateNovUtc)).toBe(true);
    expect(isRecentMonth("2026-10", lateNovUtc)).toBe(true);
    expect(isRecentMonth("2026-12", lateNovUtc)).toBe(false);
  });
});

describe("parseDateKey", () => {
  it("parses valid YYYY-MM-DD into zero-based month object", () => {
    expect(parseDateKey("2026-12-22")).toEqual({
      year: 2026,
      month: 11,
      day: 22,
    });
  });

  it("returns null for malformed keys", () => {
    expect(parseDateKey("2026-12")).toBeNull();
    expect(parseDateKey("invalid")).toBeNull();
  });
});

describe("getMonthCalendarCells", () => {
  it("produces leading spacers and all days for December 2026", () => {
    // 2026-12-01 is Tuesday (day index 2), December has 31 days.
    const cells = getMonthCalendarCells(2026, 11);
    expect(cells).toHaveLength(2 + 31);
    expect(cells[0]?.inCurrentMonth).toBe(false);
    expect(cells[1]?.inCurrentMonth).toBe(false);
    expect(cells[2]).toEqual({
      dateKey: "2026-12-01",
      day: 1,
      inCurrentMonth: true,
    });
    expect(cells[cells.length - 1]).toEqual({
      dateKey: "2026-12-31",
      day: 31,
      inCurrentMonth: true,
    });
  });

  it("handles leap year February (2024)", () => {
    const cells = getMonthCalendarCells(2024, 1);
    const inMonth = cells.filter((c) => c.inCurrentMonth);
    expect(inMonth).toHaveLength(29);
    expect(inMonth[inMonth.length - 1]?.dateKey).toBe("2024-02-29");
  });
});
