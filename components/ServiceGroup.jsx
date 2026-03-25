"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ServiceCard } from "./ServiceCard";

export function ServiceGroup({ name, services }) {
  const upCount = services.filter((s) => s.status === "up").length;

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">{name}</CardTitle>
          <span className="text-xs text-muted-foreground">
            {upCount}/{services.length} up
          </span>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </CardContent>
    </Card>
  );
}
