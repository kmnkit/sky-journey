import { describe, it, expect } from "vitest";
import { checkAreaBadge, getUnlockedTitles } from "@/lib/achievements";

describe("getUnlockedTitles", () => {
  it("returns empty for 0 prefectures", () => {
    expect(getUnlockedTitles(0)).toEqual([]);
  });

  it("returns ルーキー for 1 prefecture", () => {
    const titles = getUnlockedTitles(1);
    expect(titles).toHaveLength(1);
    expect(titles[0].name).toBe("国内線ルーキー");
  });

  it("returns 2 titles for 10 prefectures", () => {
    expect(getUnlockedTitles(10)).toHaveLength(2);
  });
});

describe("checkAreaBadge", () => {
  it("returns false for empty visits", () => {
    expect(checkAreaBadge("kanto", new Set())).toBe(false);
  });

  it("returns true when all Shikoku prefectures visited", () => {
    const visited = new Set(["tokushima", "kagawa", "ehime", "kochi"]);
    expect(checkAreaBadge("shikoku", visited)).toBe(true);
  });

  it("returns false when Shikoku is incomplete", () => {
    const visited = new Set(["tokushima", "kagawa"]);
    expect(checkAreaBadge("shikoku", visited)).toBe(false);
  });
});
