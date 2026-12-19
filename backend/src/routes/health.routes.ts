
import type { FastifyInstance } from "fastify";
import type { PrismaClient } from "../generated/prisma/client.js";

interface HealthRoutesOptions {
  prisma: PrismaClient;
}

export async function healthRoutes(
  app: FastifyInstance,
  options: HealthRoutesOptions,
): Promise<void> {
  const { prisma } = options;

  app.get("/health", async (_request, reply) => {
    return reply.code(200).send({
      status: "ok",
      service: "lifeforge-api",
    });
  });

  app.get("/health/database", async (request, reply) => {
    try {
      const result = await prisma.$queryRaw<{ ok: number }[]>`
        SELECT 1 AS ok
      `;

      if (result[0]?.ok !== 1) {
        throw new Error("Unexpected database response.");
      }

      return reply.code(200).send({
        status: "ok",
        service: "lifeforge-api",
        database: "connected",
      });
    } catch {
      request.log.warn("Database health check failed");

      return reply.code(503).send({
        error: {
          code: "DATABASE_UNAVAILABLE",
          message: "Banco de dados temporariamente indisponível.",
        },
      });
    }
  });
}
