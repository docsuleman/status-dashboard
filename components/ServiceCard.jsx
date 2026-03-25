"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function ServiceCard({ service }) {
  const isUp = service.status === "up";
  const rt = service.responseTime;

  const responseColor =
    rt < 300
      ? "text-emerald-600 dark:text-emerald-400"
      : rt < 1000
        ? "text-amber-600 dark:text-amber-400"
        : "text-red-600 dark:text-red-400";

  return (
    <div className="flex items-center justify-between py-3 px-4 border-b last:border-b-0">
      <div className="flex items-center gap-3 min-w-0">
        <span
          className={cn(
            "size-2.5 rounded-full shrink-0",
            isUp ? "bg-emerald-500" : "bg-red-500"
          )}
        />
        <div className="min-w-0">
          <p className="font-medium text-sm truncate">{service.name}</p>
          <p className="text-xs text-muted-foreground truncate">
            {service.description}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        {isUp && rt != null && (
          <span className={cn("text-xs font-mono tabular-nums", responseColor)}>
            {rt}ms
          </span>
        )}
        {!isUp && service.error && (
          <span className="text-xs text-muted-foreground max-w-24 truncate">
            {service.error}
          </span>
        )}
        <Badge
          variant={isUp ? "outline" : "destructive"}
          className={cn(
            "text-xs",
            isUp && "border-emerald-500/30 text-emerald-700 dark:text-emerald-400"
          )}
        >
          {isUp ? "Up" : "Down"}
        </Badge>
      </div>
    </div>
  );
}
