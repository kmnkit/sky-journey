import { describe, it, expect } from "vitest";
import { findNearbyAirports } from "@/lib/geolocation";
import { AIRPORTS } from "@/lib/airports";

describe("findNearbyAirports", () => {
  it("finds HND when at Haneda coordinates", () => {
    const nearby = findNearbyAirports(35.5494, 139.7798, AIRPORTS, 2);
    expect(nearby.some((a) => a.code === "HND")).toBe(true);
  });

  it("returns empty when far from any airport", () => {
    const nearby = findNearbyAirports(0, 0, AIRPORTS, 2);
    expect(nearby).toHaveLength(0);
  });
});
