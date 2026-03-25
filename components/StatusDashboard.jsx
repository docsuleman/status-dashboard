"use client";

import { useEffect, useState, useCallback } from "react";
import { serviceGroups } from "@/lib/services";
import { OverallStatus } from "./OverallStatus";
import { ServiceGroup } from "./ServiceGroup";
import { LastChecked } from "./LastChecked";
import { Skeleton } from "@/components/ui/skeleton";

const POLL_INTERVAL = 60000;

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

  // Group services by their group name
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
        <Skeleton className="h-14 w-full rounded-xl" />
      )}

      <LastChecked
        checkedAt={data?.checkedAt}
        onRefresh={fetchStatus}
        loading={loading}
      />

      <div className="grid gap-6 md:grid-cols-2">
        {grouped
          ? grouped.map((group) => (
              <ServiceGroup
                key={group.name}
                name={group.name}
                services={group.services}
              />
            ))
          : serviceGroups.map((group) => (
              <Skeleton
                key={group.name}
                className="h-48 w-full rounded-xl"
              />
            ))}
      </div>
    </div>
  );
}
