import { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: ReactNode;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  variant?: "default" | "dark" | "primary";
  className?: string;
}

export function MetricCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  trendValue,
  variant = "default",
  className,
}: MetricCardProps) {
  return (
    <Card
      className={cn(
        "p-6 transition-all duration-200 hover:shadow-elevated",
        variant === "dark" && "bg-gradient-card text-dashboard-card-foreground border-dashboard-card",
        variant === "primary" && "bg-gradient-primary text-primary-foreground border-primary",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className={cn(
            "text-sm font-medium",
            variant === "dark" ? "text-muted-foreground" : "text-muted-foreground"
          )}>
            {title}
          </p>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-bold">{value}</span>
            {trendValue && (
              <span
                className={cn(
                  "text-sm font-medium",
                  trend === "up" && "text-dashboard-success",
                  trend === "down" && "text-dashboard-danger",
                  trend === "neutral" && "text-dashboard-warning"
                )}
              >
                {trendValue}
              </span>
            )}
          </div>
          {subtitle && (
            <p className={cn(
              "text-sm",
              variant === "dark" ? "text-muted-foreground" : "text-muted-foreground"
            )}>
              {subtitle}
            </p>
          )}
        </div>
        {icon && (
          <div className={cn(
            "flex h-12 w-12 items-center justify-center rounded-lg",
            variant === "dark" ? "bg-dashboard-metric/20" : "bg-primary/10"
          )}>
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
}