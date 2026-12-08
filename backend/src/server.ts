import { buildApp } from "./app.js";

const app = buildApp();

const HOST = "127.0.0.1";
const PORT = 3333;

let isShuttingDown = false;

async function shutdown(signal: string): Promise<void> {
  if (isShuttingDown) {
    return;
  }

  isShuttingDown = true;

  app.log.info({ signal }, "Shutting down LifeForge API");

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

async function start(): Promise<void> {
  try {
    await app.listen({
      host: HOST,
      port: PORT,
    });

    app.log.info("LifeForge API started");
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

void start();
