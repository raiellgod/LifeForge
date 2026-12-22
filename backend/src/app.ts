import Fastify, { LogController } from "fastify";

import { createPrismaClient } from "./lib/prisma.js";
import { healthRoutes } from "./routes/health.routes.js";

import {
  readEnv,
  type BackendEnv,
} from "./config/env.js";

export function buildApp(
  env: BackendEnv = readEnv(),
) {
  const app = Fastify({
    logger: {
      level: "info",
      redact: [
        "req.headers.authorization",
        "req.headers.cookie",
        "res.headers.set-cookie",
      ],
    },
    logController: new LogController({
  disableRequestLogging: true,
}),
  });

  const prisma = createPrismaClient(env.DATABASE_URL);

app.addHook("onClose", async () => {
  await prisma.$disconnect();

  app.log.info("Database connection closed");
});

app.register(healthRoutes, { prisma });

  app.setNotFoundHandler((_request, reply) => {
    return reply.code(404).send({
      error: {
        code: "NOT_FOUND",
        message: "Recurso não encontrado.",
      },
    });
  });

  app.setErrorHandler((error, _request, reply) => {
    const statusCode =
      typeof error === "object" &&
      error !== null &&
      "statusCode" in error &&
      typeof error.statusCode === "number" &&
      Number.isInteger(error.statusCode)
        ? error.statusCode
        : 500;

    if (statusCode && statusCode >= 400 && statusCode < 500) {
      return reply.code(statusCode).send({
        error: {
          code: "REQUEST_ERROR",
          message: "Não foi possível processar a requisição.",
        },
      });
    }

    app.log.error("Internal request processing error");

    return reply.code(500).send({
      error: {
        code: "INTERNAL_SERVER_ERROR",
        message: "Erro interno do servidor.",
      },
    });
  });

  return app;
}
