import { afterEach, describe, expect, it, vi } from "vitest";
import { ApiError, getActiveNews, getCalendar, getEdition, listEditions } from "./api";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("listEditions", () => {
  it("omits pageToken when empty and URL-encodes tokens with special characters", async () => {
    const fetchMock = vi.fn().mockImplementation(async () =>
      new Response(
        JSON.stringify({
          projectId: "p",
          databaseId: "d",
          fetchedAt: "2026-12-22T09:00:00Z",
          cached: false,
          editions: [],
          nextPageToken: "",
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )
    );
    vi.stubGlobal("fetch", fetchMock);

    await listEditions(1);
    expect(fetchMock).toHaveBeenNthCalledWith(1, "/api/editions?pageSize=1", {
      cache: "no-store",
    });

    await listEditions(5, "a+b/c=d");
    expect(fetchMock).toHaveBeenNthCalledWith(
      2,
      "/api/editions?pageSize=5&pageToken=a%2Bb%2Fc%3Dd",
      { cache: "no-store" }
    );
  });
});

describe("ApiError handling", () => {
  it("throws ApiError with status even when error body is not JSON", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response("<html>502 Bad Gateway</html>", {
        status: 502,
        headers: { "Content-Type": "text/html" },
      })
    );
    vi.stubGlobal("fetch", fetchMock);

    await expect(getEdition("2026-12-20-am")).rejects.toMatchObject({
      name: "ApiError",
      status: 502,
      message: "HTTP 502",
    });
  });

  it("uses JSON error message when present", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({ error: "月が不正です", code: "INVALID_ARGUMENT" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      )
    );
    vi.stubGlobal("fetch", fetchMock);

    try {
      await getCalendar("bad");
      expect.unreachable("expected ApiError");
    } catch (err) {
      expect(err).toBeInstanceOf(ApiError);
      const apiErr = err as ApiError;
      expect(apiErr.status).toBe(400);
      expect(apiErr.message).toBe("月が不正です");
    }
  });
});

describe("getActiveNews", () => {
  it("requests /api/news/active with no-store cache", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          fetchedAt: "2026-12-22T09:00:00Z",
          cached: false,
          items: [],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )
    );
    vi.stubGlobal("fetch", fetchMock);

    const res = await getActiveNews();
    expect(res.items).toEqual([]);
    expect(fetchMock).toHaveBeenCalledWith("/api/news/active", {
      cache: "no-store",
    });
  });
});
