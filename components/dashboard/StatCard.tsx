import type { LucideIcon } from "lucide-react";
import Card from "../design-system/Card";

interface StatCardProps {
  label: string;
  value: string;
  description: string;
  icon: LucideIcon;
  trend?: string;
}

export default function StatCard({
  label,
  value,
  description,
  icon: Icon,
  trend,
}: StatCardProps) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-(--radius-md) bg-(--surface-soft)">
          <Icon
            size={18}
            strokeWidth={1.8}
            className="text-(--text-secondary)"
          />
        </div>

        {trend && (
          <span className="text-xs font-medium text-(--success)">
            {trend}
          </span>
        )}
      </div>

      <div className="mt-5">
        <p className="text-sm text-(--text-secondary)">
          {label}
        </p>

        <p className="mt-1 text-2xl font-bold tracking-tight text-(--text-primary)">
          {value}
        </p>

        <p className="mt-1 text-xs text-(--text-muted)">
          {description}
        </p>
      </div>
    </Card>
  );
}