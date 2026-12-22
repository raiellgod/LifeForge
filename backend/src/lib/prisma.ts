import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";

import { readEnv } from "../config/env.js";

export function createPrismaClient(
  connectionString = readEnv().DATABASE_URL,
) {
  const adapter = new PrismaPg({
    connectionString,
    connectionTimeoutMillis: 5000,
  });

  return new PrismaClient({ adapter });
}
