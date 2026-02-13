import { describe, it, expect } from "vitest";
import { calculateDistance, formatEarthLaps } from "@/lib/firestore";

describe("calculateDistance", () => {
  it("calculates distance between Tokyo and Osaka", () => {
    const distance = calculateDistance(35.5494, 139.7798, 34.4347, 135.244);
    expect(distance).toBeGreaterThan(400);
    expect(distance).toBeLessThan(450);
  });

  it("returns 0 for same point", () => {
    expect(calculateDistance(35, 139, 35, 139)).toBe(0);
  });
});

describe("formatEarthLaps", () => {
  it("formats 0 km", () => {
    expect(formatEarthLaps(0)).toBe("0.00");
  });

  it("formats 40075 km as 1 lap", () => {
    expect(formatEarthLaps(40075)).toBe("1.00");
  });

  it("formats partial laps", () => {
    expect(formatEarthLaps(20000)).toBe("0.50");
  });
});
