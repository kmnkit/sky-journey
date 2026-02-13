"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/use-auth";
import { getStamps } from "@/lib/firestore";
import { StampGrid } from "@/components/stamps/stamp-grid";
import { AIRPORTS } from "@/lib/airports";

export default function StampsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [collectedCodes, setCollectedCodes] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!loading && !user) router.replace("/");
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      getStamps(user.uid).then((stamps) =>
        setCollectedCodes(new Set(stamps.map((s) => s.airportCode))),
      );
    }
  }, [user]);

  if (loading || !user) return null;

  return (
    <div className="px-4 py-4">
      <h1 className="mb-1 text-xl font-bold">空港スタンプ帳</h1>
      <p className="mb-4 text-sm text-gray-400">
        {collectedCodes.size}/{AIRPORTS.length} 空港
      </p>
      <StampGrid airports={AIRPORTS} collectedCodes={collectedCodes} />
    </div>
  );
}
