"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/lib/use-auth";
import { getStamps, addStamp } from "@/lib/firestore";
import { getAirportByCode } from "@/lib/airports";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export default function StampDetailPage() {
  const { airportCode } = useParams<{ airportCode: string }>();
  const { user, loading } = useAuth();
  const router = useRouter();
  const [isCollected, setIsCollected] = useState(false);

  const airport = getAirportByCode(airportCode);

  useEffect(() => {
    if (!loading && !user) router.replace("/");
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      getStamps(user.uid).then((stamps) =>
        setIsCollected(stamps.some((s) => s.airportCode === airportCode)),
      );
    }
  }, [user, airportCode]);

  const handleCollect = async () => {
    if (!user || !airport) return;
    await addStamp(user.uid, {
      airportCode: airport.code,
      airportName: airport.name,
      prefectureId: airport.prefectureId,
      stampImageUrl: airport.stampDesignUrl,
      method: "manual",
    });
    setIsCollected(true);
  };

  if (loading || !user || !airport) return null;

  return (
    <div className="px-4 py-4">
      <button onClick={() => router.back()} className="mb-4 text-sm text-gray-400">
        ← スタンプ帳に戻る
      </button>

      <Card className="mb-4 text-center">
        <div className="mb-3 text-5xl">{isCollected ? "✈️" : "❓"}</div>
        <h1 className="text-xl font-bold">{airport.name}</h1>
        <p className="text-sm text-gray-400">{airport.code}</p>
        <p className="mt-2 text-sm text-gray-600">{airport.description}</p>
        <div className="mt-3">
          <Badge
            label={isCollected ? "収集済み" : "未収集"}
            variant={isCollected ? "success" : "locked"}
          />
        </div>
      </Card>

      {!isCollected && (
        <Button onClick={handleCollect} className="w-full">
          スタンプを獲得する（手動）
        </Button>
      )}
    </div>
  );
}
