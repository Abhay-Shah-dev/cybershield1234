import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "safe" | "warning" | "critical";
}

const StatusBadge = ({ status }: StatusBadgeProps) => {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-mono font-medium",
        status === "safe" && "bg-primary/15 text-primary",
        status === "warning" && "bg-cyber-yellow/15 text-cyber-yellow",
        status === "critical" && "bg-destructive/15 text-destructive"
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "safe" && "bg-primary",
          status === "warning" && "bg-cyber-yellow",
          status === "critical" && "bg-destructive"
        )}
      />
      {status.toUpperCase()}
    </span>
  );
};

export default StatusBadge;
