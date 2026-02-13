import type { Airport } from "@/lib/types";
import { calculateDistance } from "@/lib/firestore";

export function findNearbyAirports(
  lat: number,
  lng: number,
  airports: Airport[],
  radiusKm: number,
): Airport[] {
  return airports.filter((airport) => {
    const distance = calculateDistance(lat, lng, airport.lat, airport.lng);
    return distance <= radiusKm;
  });
}

export function getCurrentPosition(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported"));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 60000,
    });
  });
}
