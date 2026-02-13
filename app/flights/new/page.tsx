"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/use-auth";
import { addFlight, calculateDistance } from "@/lib/firestore";
import { AIRPORTS } from "@/lib/airports";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function NewFlightPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [departure, setDeparture] = useState("");
  const [arrival, setArrival] = useState("");
  const [aircraftType, setAircraftType] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !departure || !arrival) return;

    setSubmitting(true);
    const depAirport = AIRPORTS.find((a) => a.code === departure);
    const arrAirport = AIRPORTS.find((a) => a.code === arrival);
    const distance =
      depAirport && arrAirport
        ? calculateDistance(depAirport.lat, depAirport.lng, arrAirport.lat, arrAirport.lng)
        : 0;

    await addFlight(user.uid, {
      departureAirport: departure,
      arrivalAirport: arrival,
      date: new Date(),
      aircraftType: aircraftType || null,
      distanceKm: distance,
    });

    router.push("/flights");
  };

  return (
    <div className="px-4 py-4">
      <button onClick={() => router.back()} className="mb-4 text-sm text-gray-400">
        ← 戻る
      </button>
      <h1 className="mb-4 text-xl font-bold">フライトを記録</h1>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">出発空港</label>
            <select
              value={departure}
              onChange={(e) => setDeparture(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-background p-2 text-sm"
              required
            >
              <option value="">選択してください</option>
              {AIRPORTS.map((a) => (
                <option key={a.code} value={a.code}>
                  {a.name} ({a.code})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">到着空港</label>
            <select
              value={arrival}
              onChange={(e) => setArrival(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-background p-2 text-sm"
              required
            >
              <option value="">選択してください</option>
              {AIRPORTS.map((a) => (
                <option key={a.code} value={a.code}>
                  {a.name} ({a.code})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">機材（任意）</label>
            <input
              type="text"
              value={aircraftType}
              onChange={(e) => setAircraftType(e.target.value)}
              placeholder="例: A350, B787"
              className="w-full rounded-lg border border-gray-200 bg-background p-2 text-sm"
            />
          </div>

          <Button type="submit" disabled={submitting} className="w-full">
            {submitting ? "記録中..." : "フライトを記録"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
