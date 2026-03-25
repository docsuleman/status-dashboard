"use client";

import { cn } from "@/lib/utils";

export function ServiceCard({ service, index = 0 }) {
  const isUp = service.status === "up";
  const rt = service.responseTime;

  // Response time categorization
  const isFast = rt < 300;
  const isMedium = rt >= 300 && rt < 1000;
  const isSlow = rt >= 1000;

  const rtColor = isFast
    ? "oklch(0.75 0.18 165)"
    : isMedium
      ? "oklch(0.78 0.16 80)"
      : "oklch(0.65 0.22 25)";

  // Bar width as percentage (cap at 3000ms)
  const barWidth = Math.min((rt / 3000) * 100, 100);

  return (
    <div
      className={cn(
        "group relative flex items-center gap-4 px-4 py-3 transition-colors duration-200",
        "hover:bg-[oklch(1_0_0/0.02)] border-b border-border/30 last:border-b-0"
      )}
    >
      {/* Status indicator */}
      <div className="relative shrink-0">
        <div
          className={cn(
            "size-2 rounded-full",
            isUp ? "pulse-up" : "pulse-down"
          )}
          style={{
            backgroundColor: isUp
              ? "oklch(0.75 0.18 165)"
              : "oklch(0.65 0.22 25)",
          }}
        />
      </div>

      {/* Service info */}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <p
            className="text-sm font-medium truncate"
            style={{ fontFamily: "var(--font-jetbrains)" }}
          >
            {service.name}
          </p>
          <p className="text-[10px] text-muted-foreground truncate hidden sm:block">
            {service.description}
          </p>
        </div>

        {/* Response time bar */}
        {isUp && rt != null && (
          <div className="mt-1.5 flex items-center gap-2">
            <div className="h-[3px] flex-1 max-w-32 rounded-full bg-border/50 overflow-hidden">
              <div
                className="h-full rounded-full bar-fill"
                style={{
                  width: `${barWidth}%`,
                  backgroundColor: rtColor,
                  animationDelay: `${index * 0.05}s`,
                }}
              />
            </div>
            <span
              className="text-[10px] tabular-nums opacity-60"
              style={{
                color: rtColor,
                fontFamily: "var(--font-jetbrains)",
              }}
            >
              {rt}ms
            </span>
          </div>
        )}

        {/* Error message */}
        {!isUp && service.error && (
          <p
            className="mt-1 text-[10px] truncate"
            style={{
              color: "oklch(0.65 0.22 25 / 0.7)",
              fontFamily: "var(--font-jetbrains)",
            }}
          >
            ERR: {service.error}
          </p>
        )}
      </div>

      {/* Status badge */}
      <div
        className={cn(
          "shrink-0 rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider border",
        )}
        style={{
          fontFamily: "var(--font-jetbrains)",
          color: isUp ? "oklch(0.75 0.18 165)" : "oklch(0.65 0.22 25)",
          backgroundColor: isUp
            ? "oklch(0.75 0.18 165 / 0.08)"
            : "oklch(0.65 0.22 25 / 0.08)",
          borderColor: isUp
            ? "oklch(0.75 0.18 165 / 0.2)"
            : "oklch(0.65 0.22 25 / 0.2)",
        }}
      >
        {isUp ? "Online" : "Offline"}
      </div>
    </div>
  );
}
