import { Card } from "@/components/ui/card";
import type { Flight } from "@/lib/types";

interface FlightCardProps {
  flight: Flight;
  className?: string;
}

export function FlightCard({ flight, className = "" }: FlightCardProps) {
  const dateStr = flight.date instanceof Date
    ? flight.date.toLocaleDateString("ja-JP")
    : "";

  return (
    <Card className={`flex items-center gap-4 ${className}`}>
      <div className="text-2xl">✈️</div>
      <div className="flex-1">
        <div className="font-medium">
          {flight.departureAirport} → {flight.arrivalAirport}
        </div>
        <div className="text-sm text-gray-400">
          {dateStr}
          {flight.aircraftType && ` · ${flight.aircraftType}`}
        </div>
      </div>
      <div className="text-right text-sm text-gray-600">
        {flight.distanceKm.toLocaleString()} km
      </div>
    </Card>
  );
}
