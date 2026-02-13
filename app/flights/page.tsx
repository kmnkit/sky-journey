"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/use-auth";
import { getFlights } from "@/lib/firestore";
import { FlightCard } from "@/components/flights/flight-card";
import { FlightStats } from "@/components/flights/flight-stats";
import { Button } from "@/components/ui/button";
import type { Flight } from "@/lib/types";

export default function FlightsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [flights, setFlights] = useState<Flight[]>([]);

  useEffect(() => {
    if (!loading && !user) router.replace("/");
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      getFlights(user.uid).then(setFlights);
    }
  }, [user]);

  if (loading || !user) return null;

  const totalDistance = flights.reduce((sum, f) => sum + f.distanceKm, 0);

  return (
    <div className="px-4 py-4">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">フライトログ</h1>
        <Link href="/flights/new">
          <Button size="sm">+ 追加</Button>
        </Link>
      </div>

      <FlightStats
        totalFlights={flights.length}
        totalDistanceKm={totalDistance}
        className="mb-4"
      />

      {flights.length === 0 ? (
        <p className="text-center text-sm text-gray-400">
          フライトを記録しましょう
        </p>
      ) : (
        <div className="space-y-3">
          {flights.map((flight) => (
            <FlightCard key={flight.id} flight={flight} />
          ))}
        </div>
      )}
    </div>
  );
}
