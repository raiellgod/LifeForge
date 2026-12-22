import "server-only";

import { getApiUrl } from "./env";

export interface HealthStatus {
  configuration: "valid" | "invalid";
  api: "online" | "offline" | "unknown";
  database: "connected" | "unavailable" | "unknown";
}

interface HealthResponse {
  status: number;
  body: unknown;
}

function isRecord(
  value: unknown,
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

async function requestHealth(
  baseUrl: URL,
  path: string,
): Promise<HealthResponse | null> {
  try {
    const response = await fetch(
      new URL(path, baseUrl),
      {
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(7000),
        headers: {
          Accept: "application/json",
        },
      },
    );

    const body: unknown = await response.json();

    return {
      status: response.status,
      body,
    };
  } catch {
    return null;
  }
}

export async function getHealthStatus(): Promise<HealthStatus> {
  const apiUrl = getApiUrl();

  if (!apiUrl) {
    return {
      configuration: "invalid",
      api: "unknown",
      database: "unknown",
    };
  }

  const api = await requestHealth(apiUrl, "/health");

  if (
    !api ||
    api.status !== 200 ||
    !isRecord(api.body) ||
    api.body.status !== "ok" ||
    api.body.service !== "lifeforge-api"
  ) {
    return {
      configuration: "valid",
      api: "offline",
      database: "unknown",
    };
  }

  const database = await requestHealth(
    apiUrl,
    "/health/database",
  );

  if (
    database?.status === 200 &&
    isRecord(database.body) &&
    database.body.status === "ok" &&
    database.body.service === "lifeforge-api" &&
    database.body.database === "connected"
  ) {
    return {
      configuration: "valid",
      api: "online",
      database: "connected",
    };
  }

  if (
    database?.status === 503 &&
    isRecord(database.body) &&
    isRecord(database.body.error) &&
    database.body.error.code === "DATABASE_UNAVAILABLE"
  ) {
    return {
      configuration: "valid",
      api: "online",
      database: "unavailable",
    };
  }

  return {
    configuration: "valid",
    api: "online",
    database: "unknown",
  };
}
