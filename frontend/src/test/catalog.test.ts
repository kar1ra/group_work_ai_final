import { describe, expect, it, vi } from "vitest";
import { CATALOG, catalogSubjects, normalizeTokens, searchCatalog, scoreCatalog } from "@/lib/catalog";
import { searchVideos } from "@/lib/api";
import { GUEST_CAN_OPEN_VIDEO, validVideoId } from "@/lib/auth";

describe("catalog search", () => {
  it("keeps the supplied videos and derives topic counts from the catalog", () => {
    expect(CATALOG).toHaveLength(43);
    expect(CATALOG.find((v) => v.id === 1)?.videoId).toBe("Ye4lx98j71w");
    expect(catalogSubjects("en").map((s) => s.topics.length)).toEqual([6, 6, 6, 5]);
    expect(catalogSubjects("ru").map((s) => s.topics.length)).toEqual([6, 5, 5, 4]);
    expect(catalogSubjects("kz")).toEqual(catalogSubjects("ru"));
  });
  it("normalizes punctuation, case, ё, and stop words", () => {
    expect(normalizeTokens("  THE, Ёлка и matrix! ")).toEqual(["елка", "matrix"]);
  });
  it("matches RU/EN synonyms, inflections, prefixes and typos", () => {
    for (const query of ["matrix multiplication", "умножение матриц", "matrx multiplication", "matrix product"]) {
      const result = searchCatalog(query, "en");
      expect(result.kind).toBe("strong");
      expect(result.videos[0]?.id).toBe(24);
    }
    expect(searchCatalog("производная", "en").videos[0]?.id).toBe(31);
    expect(searchCatalog("Gaussian", "ru").videos[0]?.id).toBe(3);
  });
  it("prioritizes the requested language and limits strong results to three", () => {
    expect(searchCatalog("matrix", "en").videos.length).toBeLessThanOrEqual(3);
    expect(searchCatalog("Matrix multiplication", "ru").videos[0]?.lang).toBe("ru");
    expect(searchCatalog("Matrix multiplication", "kz").videos[0]?.lang).toBe("ru");
  });
  it("uses smaller subject bonuses and distinguishes partial from unavailable", () => {
    const calculus = CATALOG.find((v) => v.id === 30)!;
    expect(scoreCatalog("calculus", calculus)).toBe(0.35);
    const partial = searchCatalog("matrix multiplication spaceship", "en");
    expect(partial.kind).toBe("strong");
    const weaker = searchCatalog("matrix multiplication spaceship telescope", "en");
    expect(weaker.kind).toBe("partial");
    expect(weaker.videos.length).toBeLessThanOrEqual(4);
    const none = searchCatalog("zzzzzzzzzzzzz", "en");
    expect(none.kind).toBe("none");
    expect(none.videos).toEqual([]);
    expect(none.related).toHaveLength(4);
    expect(new Set(none.related.map((v) => v.subject)).size).toBe(4);
    expect(none.related.every((v) => v.level === "basic")).toBe(true);
  });
  it("never calls an API for search even when demo is off", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const videos = await searchVideos("Matrix multiplication", "en", false);
    expect(videos[0]?.video_id).toBe("2spTnAiQg4M");
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });
  it("locks guest video opening and validates remembered video IDs", () => {
    expect(GUEST_CAN_OPEN_VIDEO).toBe(false);
    expect(validVideoId("2spTnAiQg4M")).toBe("2spTnAiQg4M");
    expect(validVideoId("https://example.com")).toBeUndefined();
  });
});
