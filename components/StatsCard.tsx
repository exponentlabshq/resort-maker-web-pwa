import { ReactNode } from "react";

interface StatsCardProps {
  label: string;
  value: string;
  subValue?: string;
  icon?: ReactNode;
  gradient?: string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
}

function StatsCard({
  label,
  value,
  subValue,
  icon,
  gradient = "from-primary-500 to-primary-600",
  trend,
  trendValue,
}: StatsCardProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-background-100 to-background-50 border border-background-300 p-6 hover:shadow-lg transition-all duration-300 group">
      {/* Gradient Accent */}
      <div
        className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${gradient} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity`}
      />

      <div className="relative">
        {/* Icon */}
        {icon && (
          <div className="mb-3">
            <div className={`inline-flex p-2 rounded-lg bg-gradient-to-br ${gradient} bg-opacity-10`}>{icon}</div>
          </div>
        )}

        {/* Label */}
        <p className="text-typography-600 text-sm font-medium mb-2">{label}</p>

        {/* Value */}
        <div className="flex items-baseline gap-2">
          <h3 className="text-typography-950 text-3xl font-bold">{value}</h3>
          {subValue && <span className="text-typography-500 text-lg">{subValue}</span>}
        </div>

        {/* Trend */}
        {trend && trendValue && (
          <div className="mt-2 flex items-center gap-1">
            <div
              className={`text-xs font-semibold ${
                trend === "up" ? "text-success-600" : trend === "down" ? "text-error-600" : "text-typography-500"
              }`}
            >
              {trend === "up" ? "↑" : trend === "down" ? "↓" : "−"} {trendValue}
            </div>
            <span className="text-typography-500 text-xs">vs last month</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default StatsCard;
