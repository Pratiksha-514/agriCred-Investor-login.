
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  className?: string;
}

export const MetricCard = ({ title, value, icon, className }: MetricCardProps) => {
  return (
    <div className={cn("bg-white rounded-2xl p-4 shadow-card border border-slate-100", className)}>
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{title}</span>
        <div className="p-1.5 bg-primary-50 rounded-full text-primary-500">
          {icon}
        </div>
      </div>
      <div className="text-xl font-semibold mt-2">{value}</div>
    </div>
  );
};
