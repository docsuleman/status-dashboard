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
      ? "Major Outage Detected"
      : `Degraded — ${down} Service${down > 1 ? "s" : ""} Down`;

  const statusColor = allUp
    ? "oklch(0.75 0.18 165)"
    : majorOutage
      ? "oklch(0.65 0.22 25)"
      : "oklch(0.78 0.16 80)";

  return (
    <div
      className="relative overflow-hidden rounded-xl border border-border/50 p-6 animate-fade-up"
      style={{ animationDelay: "0.1s" }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          background: `radial-gradient(ellipse at 30% 50%, ${statusColor}, transparent 70%)`,
        }}
      />

      <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          {/* Large pulsing indicator */}
          <div className="relative">
            <div
              className={cn(
                "size-4 rounded-full",
                allUp && "pulse-up",
                !allUp && !majorOutage && "pulse-down",
                majorOutage && "pulse-down"
              )}
              style={{ backgroundColor: statusColor }}
            />
            <div
              className="absolute inset-0 rounded-full blur-md opacity-50"
              style={{ backgroundColor: statusColor }}
            />
          </div>

          <div>
            <p
              className="text-lg font-semibold tracking-tight"
              style={{ color: statusColor, fontFamily: "var(--font-jetbrains)" }}
            >
              {label}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Monitoring {total} endpoints across all platforms
            </p>
          </div>
        </div>

        {/* Stats pills */}
        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-mono"
            style={{
              backgroundColor: "oklch(0.75 0.18 165 / 0.1)",
              color: "oklch(0.75 0.18 165)",
              fontFamily: "var(--font-jetbrains)",
            }}
          >
            <span className="size-1.5 rounded-full bg-[oklch(0.75_0.18_165)]" />
            {up} UP
          </div>
          {down > 0 && (
            <div
              className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-mono"
              style={{
                backgroundColor: "oklch(0.65 0.22 25 / 0.1)",
                color: "oklch(0.65 0.22 25)",
                fontFamily: "var(--font-jetbrains)",
              }}
            >
              <span className="size-1.5 rounded-full bg-[oklch(0.65_0.22_25)]" />
              {down} DOWN
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
