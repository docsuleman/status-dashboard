"use client";

import { useEffect, useState, useCallback } from "react";
import { serviceGroups } from "@/lib/services";
import { OverallStatus } from "./OverallStatus";
import { ServiceGroup } from "./ServiceGroup";
import { LastChecked } from "./LastChecked";

const POLL_INTERVAL = 60000;

function SkeletonCard() {
  return (
    <div className="rounded-xl border border-border/50 bg-card overflow-hidden animate-pulse">
      <div className="px-4 py-3 border-b border-border/30 flex justify-between">
        <div className="h-4 w-24 rounded bg-muted" />
        <div className="h-4 w-8 rounded bg-muted" />
      </div>
      {[1, 2, 3].map((i) => (
        <div key={i} className="flex items-center gap-4 px-4 py-3 border-b border-border/30 last:border-b-0">
          <div className="size-2 rounded-full bg-muted" />
          <div className="flex-1 space-y-2">
            <div className="h-3.5 w-20 rounded bg-muted" />
            <div className="h-[3px] w-24 rounded bg-muted" />
          </div>
          <div className="h-5 w-14 rounded bg-muted" />
        </div>
      ))}
    </div>
  );
}

export function StatusDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStatus = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/status");
      const json = await res.json();
      setData(json);
    } catch {
      // Keep previous data on error
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStatus();
    const timer = setInterval(fetchStatus, POLL_INTERVAL);
    return () => clearInterval(timer);
  }, [fetchStatus]);

  const grouped = data
    ? serviceGroups.map((group) => ({
        name: group.name,
        services: data.services.filter((s) => s.group === group.name),
      }))
    : null;

  return (
    <div className="space-y-6">
      {data ? (
        <OverallStatus summary={data.summary} />
      ) : (
        <div className="h-20 rounded-xl border border-border/50 bg-card animate-pulse" />
      )}

      <LastChecked
        checkedAt={data?.checkedAt}
        onRefresh={fetchStatus}
        loading={loading}
      />

      <div className="grid gap-5 md:grid-cols-2">
        {grouped
          ? grouped.map((group, i) => (
              <ServiceGroup
                key={group.name}
                name={group.name}
                services={group.services}
                delay={0.2 + i * 0.1}
              />
            ))
          : serviceGroups.map((group) => (
              <SkeletonCard key={group.name} />
            ))}
      </div>

      {/* Footer */}
      <div
        className="pt-6 pb-4 text-center animate-fade-up"
        style={{ animationDelay: "0.7s" }}
      >
        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent mb-4" />
        <p
          className="text-[10px] text-muted-foreground/50 uppercase tracking-[0.2em]"
          style={{ fontFamily: "var(--font-jetbrains)" }}
        >
          Uplink v1.0 // Dr. Suleman
        </p>
      </div>
    </div>
  );
}
