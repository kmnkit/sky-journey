"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth, getCurrentTitle } from "@/lib/use-auth";
import { getVisits, addVisit, removeVisit } from "@/lib/firestore";
import dynamic from "next/dynamic";

const JapanGlobe = dynamic(
  () => import("@/components/map/japan-globe").then((mod) => ({ default: mod.JapanGlobe })),
  { ssr: false }
);
import { ProgressBar } from "@/components/ui/progress-bar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { PREFECTURES } from "@/lib/constants";
import type { Visit } from "@/lib/types";

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [visits, setVisits] = useState<Visit[]>([]);
  const [selectedPrefecture, setSelectedPrefecture] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) router.replace("/");
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      getVisits(user.uid).then(setVisits);
    }
  }, [user]);

  const visitedIds = new Set(visits.map((v) => v.prefectureId));

  const handleSelectPrefecture = useCallback((id: string) => {
    setSelectedPrefecture(id);
  }, []);

  const handleToggleVisit = async () => {
    if (!user || !selectedPrefecture) return;
    const pref = PREFECTURES[selectedPrefecture];
    if (!pref) return;

    if (visitedIds.has(selectedPrefecture)) {
      await removeVisit(user.uid, selectedPrefecture);
      setVisits((prev) => prev.filter((v) => v.prefectureId !== selectedPrefecture));
    } else {
      await addVisit(user.uid, {
        prefectureId: selectedPrefecture,
        prefectureName: pref.name,
        airportCode: null,
        method: "manual",
      });
      setVisits((prev) => [
        ...prev,
        {
          prefectureId: selectedPrefecture,
          prefectureName: pref.name,
          visitedAt: new Date(),
          airportCode: null,
          method: "manual",
        },
      ]);
    }
    setSelectedPrefecture(null);
  };

  if (loading || !user) return null;

  const title = getCurrentTitle(visitedIds.size);
  const selectedPref = selectedPrefecture ? PREFECTURES[selectedPrefecture] : null;
  const isSelectedVisited = selectedPrefecture ? visitedIds.has(selectedPrefecture) : false;

  return (
    <div className="flex flex-col">
      <header className="px-4 pt-4">
        <h1 className="text-lg font-bold">
          <span className="text-jal-red">JAL</span> Sky Journey
        </h1>
        {title && <p className="text-sm text-gray-400">{title}</p>}
      </header>

      <div className="px-4 py-2">
        <ProgressBar current={visitedIds.size} total={47} />
      </div>

      <JapanGlobe
        visitedIds={visitedIds}
        onSelectPrefecture={handleSelectPrefecture}
      />

      <div className="px-4 py-4">
        <Card>
          <h2 className="mb-2 font-semibold">最近の訪問</h2>
          {visits.length === 0 ? (
            <p className="text-sm text-gray-400">
              マップをタップして都道府県を登録しましょう
            </p>
          ) : (
            <ul className="space-y-1">
              {visits.slice(0, 5).map((v) => (
                <li key={v.prefectureId} className="text-sm">
                  {v.prefectureName}
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <Modal
        isOpen={!!selectedPrefecture}
        onClose={() => setSelectedPrefecture(null)}
        title={selectedPref?.name}
      >
        <p className="mb-4 text-sm text-gray-600">
          {isSelectedVisited ? "訪問済みです" : "まだ訪問していません"}
        </p>
        <div className="flex gap-2">
          <Button
            variant={isSelectedVisited ? "ghost" : "primary"}
            onClick={handleToggleVisit}
            className="flex-1"
          >
            {isSelectedVisited ? "訪問を取り消す" : "訪問済みにする"}
          </Button>
          <Button
            variant="ghost"
            onClick={() => setSelectedPrefecture(null)}
            className="flex-1"
          >
            閉じる
          </Button>
        </div>
      </Modal>
    </div>
  );
}
