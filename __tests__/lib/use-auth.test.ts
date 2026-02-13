import { describe, it, expect } from "vitest";
import { getCurrentTitle } from "@/lib/use-auth";

describe("getCurrentTitle", () => {
  it("returns null for 0 prefectures", () => {
    expect(getCurrentTitle(0)).toBeNull();
  });

  it("returns ルーキー for 1 prefecture", () => {
    expect(getCurrentTitle(1)).toBe("国内線ルーキー");
  });

  it("returns エリアトラベラー for 10 prefectures", () => {
    expect(getCurrentTitle(10)).toBe("エリアトラベラー");
  });

  it("returns コンプリーター for 47 prefectures", () => {
    expect(getCurrentTitle(47)).toBe("日本一周コンプリーター");
  });
});
