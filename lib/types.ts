export interface User {
  uid: string;
  displayName: string;
  photoUrl: string;
  totalPrefectures: number;
  totalAirports: number;
  rank: string;
}

export interface Visit {
  prefectureId: string;
  prefectureName: string;
  visitedAt: Date;
  airportCode: string | null;
  method: "gps" | "manual";
}

export interface Airport {
  code: string;
  name: string;
  prefectureId: string;
  lat: number;
  lng: number;
  stampDesignUrl: string;
  description: string;
}

export interface Stamp {
  airportCode: string;
  airportName: string;
  prefectureId: string;
  stampImageUrl: string;
  collectedAt: Date;
  method: "gps" | "manual";
}

export interface Flight {
  id: string;
  departureAirport: string;
  arrivalAirport: string;
  date: Date;
  aircraftType: string | null;
  distanceKm: number;
}

export interface Achievement {
  id: string;
  type: "title" | "badge";
  name: string;
  description: string;
  iconUrl: string;
  unlockedAt: Date | null;
}

export type PrefectureStatus = "visited" | "unvisited";

export interface PrefectureData {
  id: string;
  name: string;
  nameEn: string;
  region: string;
  status: PrefectureStatus;
  visitedAt: Date | null;
}
