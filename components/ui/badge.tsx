interface BadgeProps {
  label: string;
  variant?: "default" | "success" | "locked";
  className?: string;
}

const badgeVariants = {
  default: "bg-jal-red/10 text-jal-red",
  success: "bg-success/10 text-success",
  locked: "bg-gray-200 text-gray-400",
};

export function Badge({ label, variant = "default", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${badgeVariants[variant]} ${className}`}
    >
      {label}
    </span>
  );
}
