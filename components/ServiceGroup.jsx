"use client";

import { ServiceCard } from "./ServiceCard";

export function ServiceGroup({ name, services, delay = 0 }) {
  const upCount = services.filter((s) => s.status === "up").length;
  const allUp = upCount === services.length;

  return (
    <div
      className="glow-card relative rounded-xl border border-border/50 bg-card overflow-hidden animate-fade-up"
      style={{ animationDelay: `${delay}s` }}
    >
      {/* Card header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border/30">
        <div className="flex items-center gap-2.5">
          <div
            className="size-1.5 rounded-full"
            style={{
              backgroundColor: allUp
                ? "oklch(0.75 0.18 165)"
                : "oklch(0.78 0.16 80)",
            }}
          />
          <h2
            className="text-sm font-semibold tracking-wide uppercase"
            style={{ fontFamily: "var(--font-jetbrains)" }}
          >
            {name}
          </h2>
        </div>
        <span
          className="text-[10px] text-muted-foreground tabular-nums"
          style={{ fontFamily: "var(--font-jetbrains)" }}
        >
          {upCount}/{services.length}
        </span>
      </div>

      {/* Service list */}
      <div>
        {services.map((service, i) => (
          <ServiceCard key={service.id} service={service} index={i} />
        ))}
      </div>
    </div>
  );
}
