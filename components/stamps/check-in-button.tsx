"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { getCurrentPosition, findNearbyAirports } from "@/lib/geolocation";
import { addStamp, addVisit } from "@/lib/firestore";
import { AIRPORTS } from "@/lib/airports";
import { PREFECTURES } from "@/lib/constants";
import type { Airport } from "@/lib/types";

interface CheckInButtonProps {
  userId: string;
  onCheckIn: () => void;
  className?: string;
}

export function CheckInButton({ userId, onCheckIn, className = "" }: CheckInButtonProps) {
  const [checking, setChecking] = useState(false);
  const [nearbyAirports, setNearbyAirports] = useState<Airport[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckIn = async () => {
    setChecking(true);
    setError(null);
    try {
      const position = await getCurrentPosition();
      const nearby = findNearbyAirports(
        position.coords.latitude,
        position.coords.longitude,
        AIRPORTS,
        2,
      );
      if (nearby.length === 0) {
        setError("近くにJAL就航空港が見つかりませんでした");
      } else {
        setNearbyAirports(nearby);
        setShowModal(true);
      }
    } catch {
      setError("位置情報を取得できませんでした");
    } finally {
      setChecking(false);
    }
  };

  const handleConfirm = async (airport: Airport) => {
    const pref = PREFECTURES[airport.prefectureId];
    await addStamp(userId, {
      airportCode: airport.code,
      airportName: airport.name,
      prefectureId: airport.prefectureId,
      stampImageUrl: airport.stampDesignUrl,
      method: "gps",
    });
    if (pref) {
      await addVisit(userId, {
        prefectureId: airport.prefectureId,
        prefectureName: pref.name,
        airportCode: airport.code,
        method: "gps",
      });
    }
    setShowModal(false);
    onCheckIn();
  };

  return (
    <>
      <Button
        onClick={handleCheckIn}
        disabled={checking}
        className={className}
      >
        {checking ? "位置確認中..." : "📍 GPSチェックイン"}
      </Button>
      {error && <p className="mt-2 text-sm text-jal-red">{error}</p>}

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="空港が見つかりました！"
      >
        <div className="space-y-2">
          {nearbyAirports.map((airport) => (
            <Button
              key={airport.code}
              variant="secondary"
              onClick={() => handleConfirm(airport)}
              className="w-full"
            >
              {airport.name} ({airport.code})
            </Button>
          ))}
        </div>
      </Modal>
    </>
  );
}
