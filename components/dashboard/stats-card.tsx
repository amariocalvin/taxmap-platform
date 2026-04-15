"use client";

import { LucideIcon, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon?: LucideIcon;
  change?: number;
  changeLabel?: string;
  trend?: "up" | "down" | "neutral";
  className?: string;
  variant?: "default" | "primary" | "success" | "warning" | "danger";
}

const variantStyles = {
  default: {
    card: "",
    icon: "bg-muted text-muted-foreground",
    value: "text-foreground",
  },
  primary: {
    card: "border-primary/20 bg-primary/5",
    icon: "bg-primary/10 text-primary",
    value: "text-primary",
  },
  success: {
    card: "border-success/20 bg-success/5",
    icon: "bg-success/10 text-success",
    value: "text-success",
  },
  warning: {
    card: "border-warning/20 bg-warning/5",
    icon: "bg-warning/10 text-warning",
    value: "text-warning",
  },
  danger: {
    card: "border-destructive/20 bg-destructive/5",
    icon: "bg-destructive/10 text-destructive",
    value: "text-destructive",
  },
};

export function StatsCard({
  title,
  value,
  description,
  icon: Icon,
  change,
  changeLabel,
  trend = "neutral",
  className,
  variant = "default",
}: StatsCardProps) {
  const styles = variantStyles[variant];

  const TrendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;
  const trendColor = trend === "up" ? "text-green-600" : trend === "down" ? "text-red-600" : "text-muted-foreground";

  return (
    <Card className={cn(styles.card, className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        {Icon && (
          <div className={cn("rounded-md p-2", styles.icon)}>
            <Icon className="h-4 w-4" />
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div className={cn("text-2xl font-bold", styles.value)}>{value}</div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          {change !== undefined && (
            <div className={cn("flex items-center gap-1", trendColor)}>
              <TrendIcon className="h-3 w-3" />
              <span>{change > 0 ? "+" : ""}{change}%</span>
            </div>
          )}
          {description && <span>{description}</span>}
          {changeLabel && <span>{changeLabel}</span>}
        </div>
      </CardContent>
    </Card>
  );
}

interface StatsGridProps {
  children: React.ReactNode;
  columns?: 2 | 3 | 4;
  className?: string;
}

export function StatsGrid({ children, columns = 4, className }: StatsGridProps) {
  const gridCols = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <div className={cn("grid gap-4", gridCols[columns], className)}>
      {children}
    </div>
  );
}

interface MiniStatsProps {
  label: string;
  value: string | number;
  icon?: LucideIcon;
  trend?: "up" | "down" | "neutral";
  change?: number;
}

export function MiniStats({ label, value, icon: Icon, trend, change }: MiniStatsProps) {
  const trendColor = trend === "up" ? "text-green-600" : trend === "down" ? "text-red-600" : "text-muted-foreground";

  return (
    <div className="flex items-center justify-between rounded-lg border p-3">
      <div className="flex items-center gap-3">
        {Icon && (
          <div className="rounded-md bg-muted p-2">
            <Icon className="h-4 w-4 text-muted-foreground" />
          </div>
        )}
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-lg font-semibold">{value}</p>
        </div>
      </div>
      {change !== undefined && (
        <div className={cn("text-sm font-medium", trendColor)}>
          {change > 0 ? "+" : ""}{change}%
        </div>
      )}
    </div>
  );
}
