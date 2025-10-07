
import { cn } from "@/lib/utils";

type RiskLevel = "low" | "moderate" | "medium-high" | "high";

type RiskBadgeProps = {
  level: RiskLevel;
  className?: string;
  showIcon?: boolean;
};

export default function RiskBadge({ level, className, showIcon = true }: RiskBadgeProps) {
  let bgColor = "";
  let textColor = "";
  let icon = "";
  
  switch (level) {
    case "low":
      bgColor = "bg-green-100";
      textColor = "text-green-800";
      icon = "✅";
      break;
    case "moderate":
      bgColor = "bg-yellow-100";
      textColor = "text-yellow-800";
      icon = "⚠️";
      break;
    case "medium-high":
      bgColor = "bg-orange-100";
      textColor = "text-orange-800";
      icon = "🔔";
      break;
    case "high":
      bgColor = "bg-red-100";
      textColor = "text-red-800";
      icon = "🔴";
      break;
  }
  
  return (
    <span className={cn(
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
      bgColor,
      textColor,
      className
    )}>
      {showIcon && <span className="mr-1">{icon}</span>}
      {level === "medium-high" ? "Medium-High" : level.charAt(0).toUpperCase() + level.slice(1)}
    </span>
  );
}
