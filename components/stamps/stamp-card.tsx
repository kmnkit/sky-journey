import Link from "next/link";
import type { Airport } from "@/lib/types";

interface StampCardProps {
  airport: Airport;
  isCollected: boolean;
  className?: string;
}

export function StampCard({ airport, isCollected, className = "" }: StampCardProps) {
  return (
    <Link
      href={`/stamps/${airport.code}`}
      className={`flex flex-col items-center rounded-xl border p-3 text-center transition-all ${
        isCollected
          ? "border-jal-red/30 bg-jal-red/5"
          : "border-gray-200 opacity-50 grayscale"
      } ${className}`}
    >
      <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-2xl">
        {isCollected ? "✈️" : "❓"}
      </div>
      <span className="text-xs font-medium">{airport.name}</span>
      <span className="text-[10px] text-gray-400">{airport.code}</span>
    </Link>
  );
}
