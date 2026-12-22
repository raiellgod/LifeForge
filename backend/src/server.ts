import { buildApp } from "./app.js";

import {
  EnvironmentError,
  readEnv,
} from "./config/env.js";

async function start(): Promise<void> {
  const env = readEnv();
  const app = buildApp(env);

  let isShuttingDown = false;

  async function shutdown(signal: string): Promise<void> {
    if (isShuttingDown) {
      return;
    }

    isShuttingDown = true;

    app.log.info(
      { signal },
      "Shutting down LifeForge API",
    );

    try {
      await app.close();

      app.log.info("LifeForge API stopped");

      process.exitCode = 0;
    } catch {
      app.log.error("Failed to shut down LifeForge API");

      process.exitCode = 1;
    }
  }

  process.once("SIGINT", () => {
    void shutdown("SIGINT");
  });

  process.once("SIGTERM", () => {
    void shutdown("SIGTERM");
  });

  try {
    await app.listen({
      host: env.API_HOST,
      port: env.API_PORT,
    });

    app.log.info(
      {
        environment: env.NODE_ENV,
        host: env.API_HOST,
        port: env.API_PORT,
      },
      "LifeForge API started",
    );
  } catch {
    app.log.error("Failed to start LifeForge API");

    try {
      await app.close();
    } catch {
      app.log.error("Failed to close LifeForge API");
    }

    process.exitCode = 1;
  }
}

void start().catch((error: unknown) => {
  if (error instanceof EnvironmentError) {
    console.error(error.message);
  } else {
    console.error("Failed to initialize LifeForge API");
  }

  process.exitCode = 1;
});
