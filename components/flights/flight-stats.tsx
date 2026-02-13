import { Card } from "@/components/ui/card";
import { formatEarthLaps } from "@/lib/firestore";

interface FlightStatsProps {
  totalFlights: number;
  totalDistanceKm: number;
  className?: string;
}

export function FlightStats({ totalFlights, totalDistanceKm, className = "" }: FlightStatsProps) {
  return (
    <div className={`grid grid-cols-2 gap-3 ${className}`}>
      <Card className="text-center">
        <div className="text-2xl font-bold text-jal-red">{totalFlights}</div>
        <div className="text-xs text-gray-400">フライト数</div>
      </Card>
      <Card className="text-center">
        <div className="text-2xl font-bold text-jal-red">
          {formatEarthLaps(totalDistanceKm)}
        </div>
        <div className="text-xs text-gray-400">地球周回</div>
      </Card>
    </div>
  );
}
