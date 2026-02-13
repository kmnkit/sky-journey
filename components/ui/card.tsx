import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export function Card({ className = "", children, ...props }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-gray-200 bg-background p-4 shadow-sm ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
