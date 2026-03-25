"use client";

import { cn } from "@/lib/utils";

export function OverallStatus({ summary }) {
  if (!summary) return null;

  const { total, up, down } = summary;
  const allUp = down === 0;
  const majorOutage = down >= Math.ceil(total / 2);

  const label = allUp
    ? "All Systems Operational"
    : majorOutage
      ? "Major Outage"
      : `${down} Service${down > 1 ? "s" : ""} Down`;

  return (
    <div
      className={cn(
        "rounded-xl px-6 py-4 text-center font-semibold text-lg",
        allUp && "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
        !allUp &&
          !majorOutage &&
          "bg-amber-500/15 text-amber-700 dark:text-amber-400",
        majorOutage && "bg-red-500/15 text-red-700 dark:text-red-400"
      )}
    >
      <span className="mr-2">
        {allUp ? "●" : majorOutage ? "●" : "●"}
      </span>
      {label}
      <span className="ml-3 text-sm font-normal opacity-70">
        {up}/{total} services up
      </span>
    </div>
  );
}
