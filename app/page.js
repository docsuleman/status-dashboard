import { StatusDashboard } from "@/components/StatusDashboard";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Status Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Real-time health monitoring for all services
        </p>
      </div>
      <StatusDashboard />
    </main>
  );
}
