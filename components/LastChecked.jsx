"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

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

  return (
    <div className="flex items-center justify-between text-sm text-muted-foreground">
      <span>
        {checkedAt
          ? `Last checked ${secondsAgo}s ago · Next check in ${nextIn}s`
          : "Checking..."}
      </span>
      <Button
        variant="ghost"
        size="sm"
        onClick={onRefresh}
        disabled={loading}
        className="gap-1.5"
      >
        <RefreshCw className={cn("size-3.5", loading && "animate-spin")} />
        Refresh
      </Button>
    </div>
  );
}
