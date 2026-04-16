import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/react-app/lib/utils";

interface MetricCardProps {
  title: string;
  value: string;
  change?: string;
  trend?: "up" | "down" | "neutral";
  icon: LucideIcon;
  iconColor?: string;
}

export default function MetricCard({ title, value, change, trend, icon: Icon, iconColor = "bg-primary" }: MetricCardProps) {
  return (
    <div className="bg-card rounded-xl border border-border p-5 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <p className="text-2xl font-bold text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            {value}
          </p>
          {change && (
            <div className="flex items-center gap-1">
              {trend === "up" && <TrendingUp className="w-4 h-4 text-success" />}
              {trend === "down" && <TrendingDown className="w-4 h-4 text-destructive" />}
              <span
                className={cn(
                  "text-xs font-medium",
                  trend === "up" && "text-success",
                  trend === "down" && "text-destructive",
                  trend === "neutral" && "text-muted-foreground"
                )}
              >
                {change}
              </span>
            </div>
          )}
        </div>
        <div className={cn("p-3 rounded-xl", iconColor)}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );
}
