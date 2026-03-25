import { StatusDashboard } from "@/components/StatusDashboard";

export default function Home() {
  return (
    <main className="relative mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8 grid-bg min-h-screen">
      {/* Top ambient glow */}
      <div
        className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-[0.07]"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.75 0.18 165), transparent 70%)",
        }}
      />

      <header className="mb-10 relative">
        <div className="flex items-center gap-3 mb-1">
          <div className="size-2 rounded-full bg-[oklch(0.75_0.18_165)] pulse-up" />
          <p
            className="text-xs tracking-[0.3em] uppercase text-[oklch(0.75_0.18_165)] font-medium"
            style={{ fontFamily: "var(--font-jetbrains)" }}
          >
            Uplink // System Monitor
          </p>
        </div>
        <h1
          className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground"
          style={{ fontFamily: "var(--font-jetbrains)" }}
        >
          Status Dashboard
        </h1>
        <p className="text-sm text-muted-foreground mt-2 max-w-md">
          Real-time health monitoring across all services and infrastructure
        </p>
        {/* Decorative line */}
        <div className="mt-6 h-px bg-gradient-to-r from-[oklch(0.75_0.18_165/0.5)] via-border to-transparent" />
      </header>

      <StatusDashboard />
    </main>
  );
}
