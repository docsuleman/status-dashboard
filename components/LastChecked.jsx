"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { RefreshCw } from "lucide-react";

const INTERVAL = 60;

export function LastChecked({ checkedAt, onRefresh, loading }) {
  const [secondsAgo, setSecondsAgo] = useState(0);

  useEffect(() => {
    if (!checkedAt) return;
    setSecondsAgo(0);
    const timer = setInterval(() => {
      setSecondsAgo((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [checkedAt]);

  const nextIn = Math.max(0, INTERVAL - secondsAgo);

  // Progress bar percentage
  const progress = ((INTERVAL - nextIn) / INTERVAL) * 100;

  return (
    <div
      className="animate-fade-up flex flex-col gap-2"
      style={{ animationDelay: "0.15s" }}
    >
      <div className="flex items-center justify-between">
        <span
          className="text-xs text-muted-foreground"
          style={{ fontFamily: "var(--font-jetbrains)" }}
        >
          {checkedAt ? (
            <>
              <span className="opacity-50">LAST PING</span>{" "}
              <span className="text-foreground/70">{secondsAgo}s ago</span>
              <span className="mx-2 opacity-30">//</span>
              <span className="opacity-50">NEXT</span>{" "}
              <span className="text-foreground/70">{nextIn}s</span>
            </>
          ) : (
            <span className="opacity-50">INITIALIZING...</span>
          )}
        </span>

        <button
          onClick={onRefresh}
          disabled={loading}
          className={cn(
            "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[10px] uppercase tracking-wider font-medium",
            "border border-border/50 text-muted-foreground transition-all duration-200",
            "hover:border-[oklch(0.75_0.18_165/0.3)] hover:text-[oklch(0.75_0.18_165)] hover:bg-[oklch(0.75_0.18_165/0.05)]",
            "disabled:opacity-40 disabled:pointer-events-none"
          )}
          style={{ fontFamily: "var(--font-jetbrains)" }}
        >
          <RefreshCw
            className={cn("size-3", loading && "animate-spin")}
          />
          Refresh
        </button>
      </div>

      {/* Progress bar to next check */}
      <div className="h-[2px] rounded-full bg-border/30 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-linear"
          style={{
            width: `${progress}%`,
            backgroundColor: "oklch(0.75 0.18 165 / 0.4)",
          }}
        />
      </div>
    </div>
  );
}
