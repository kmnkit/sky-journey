import { Card } from "@/components/ui/card";

interface TitleCardProps {
  name: string;
  description: string;
  isUnlocked: boolean;
  className?: string;
}

export function TitleCard({ name, description, isUnlocked, className = "" }: TitleCardProps) {
  return (
    <Card
      className={`flex items-center gap-3 ${
        isUnlocked ? "" : "opacity-40 grayscale"
      } ${className}`}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-jal-red/10 text-xl">
        {isUnlocked ? "🏆" : "🔒"}
      </div>
      <div>
        <div className="font-medium">{name}</div>
        <div className="text-xs text-gray-400">{description}</div>
      </div>
    </Card>
  );
}
