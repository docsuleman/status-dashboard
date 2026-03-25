import { getAllServices } from "@/lib/services";

export const dynamic = "force-dynamic";

async function checkService(service) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  const start = Date.now();

  try {
    const response = await fetch(service.url, {
      method: "HEAD",
      signal: controller.signal,
      redirect: "follow",
    });
    const responseTime = Date.now() - start;

    return {
      ...service,
      status: response.status < 500 ? "up" : "down",
      statusCode: response.status,
      responseTime,
    };
  } catch (error) {
    const responseTime = Date.now() - start;
    return {
      ...service,
      status: "down",
      statusCode: null,
      responseTime,
      error: error.name === "AbortError" ? "Timeout" : error.message,
    };
  } finally {
    clearTimeout(timeout);
  }
}

export async function GET() {
  const services = getAllServices();

  const results = await Promise.allSettled(
    services.map((service) => checkService(service))
  );

  const checked = results.map((result) =>
    result.status === "fulfilled"
      ? result.value
      : { ...result.reason, status: "down", error: "Check failed" }
  );

  const up = checked.filter((s) => s.status === "up").length;
  const down = checked.filter((s) => s.status === "down").length;

  return Response.json({
    services: checked,
    checkedAt: new Date().toISOString(),
    summary: { total: checked.length, up, down },
  });
}
