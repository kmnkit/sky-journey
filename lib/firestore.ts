import {
  collection,
  doc,
  getDocs,
  setDoc,
  deleteDoc,
  updateDoc,
  increment,
  serverTimestamp,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Visit, Stamp, Flight } from "@/lib/types";
import { EARTH_CIRCUMFERENCE_KM } from "@/lib/constants";

// --- Haversine distance (km) ---
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

export function formatEarthLaps(totalKm: number): string {
  return (totalKm / EARTH_CIRCUMFERENCE_KM).toFixed(2);
}

// --- Visits ---
export async function addVisit(userId: string, visit: Omit<Visit, "visitedAt">) {
  const ref = doc(db, "users", userId, "visits", visit.prefectureId);
  await setDoc(ref, { ...visit, visitedAt: serverTimestamp() });
  await updateDoc(doc(db, "users", userId), { totalPrefectures: increment(1) });
}

export async function removeVisit(userId: string, prefectureId: string) {
  await deleteDoc(doc(db, "users", userId, "visits", prefectureId));
  await updateDoc(doc(db, "users", userId), { totalPrefectures: increment(-1) });
}

export async function getVisits(userId: string): Promise<Visit[]> {
  const q = query(
    collection(db, "users", userId, "visits"),
    orderBy("visitedAt", "desc"),
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ ...d.data(), prefectureId: d.id }) as Visit);
}

// --- Stamps ---
export async function addStamp(userId: string, stamp: Omit<Stamp, "collectedAt">) {
  const ref = doc(db, "users", userId, "stamps", stamp.airportCode);
  await setDoc(ref, { ...stamp, collectedAt: serverTimestamp() });
  await updateDoc(doc(db, "users", userId), { totalAirports: increment(1) });
}

export async function getStamps(userId: string): Promise<Stamp[]> {
  const snap = await getDocs(collection(db, "users", userId, "stamps"));
  return snap.docs.map((d) => ({ ...d.data(), airportCode: d.id }) as Stamp);
}

// --- Flights ---
export async function addFlight(userId: string, flight: Omit<Flight, "id">) {
  const ref = doc(collection(db, "users", userId, "flights"));
  await setDoc(ref, { ...flight, date: serverTimestamp() });
}

export async function getFlights(userId: string): Promise<Flight[]> {
  const q = query(
    collection(db, "users", userId, "flights"),
    orderBy("date", "desc"),
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ ...d.data(), id: d.id }) as Flight);
}
