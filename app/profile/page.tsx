"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useAuth, getCurrentTitle } from "@/lib/use-auth";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ProfilePage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.replace("/");
  }, [user, loading, router]);

  if (loading || !user) return null;

  const title = getCurrentTitle(user.totalPrefectures);

  return (
    <div className="px-4 py-4">
      <h1 className="mb-4 text-xl font-bold">プロフィール</h1>

      <Card className="mb-4 flex items-center gap-4">
        {user.photoUrl ? (
          <Image
            src={user.photoUrl}
            alt={user.displayName}
            width={56}
            height={56}
            className="h-14 w-14 rounded-full"
          />
        ) : (
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-jal-red text-xl text-white">
            {user.displayName[0]}
          </div>
        )}
        <div>
          <div className="font-semibold">{user.displayName}</div>
          {title && <Badge label={title} className="mt-1" />}
        </div>
      </Card>

      <Card className="mb-4">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-jal-red">{user.totalPrefectures}</div>
            <div className="text-xs text-gray-400">都道府県</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-jal-red">{user.totalAirports}</div>
            <div className="text-xs text-gray-400">空港スタンプ</div>
          </div>
        </div>
      </Card>

      <Button variant="ghost" onClick={logout} className="w-full">
        ログアウト
      </Button>
    </div>
  );
}
