
import { createPrismaClient } from "../src/lib/prisma.js";

async function main() {
  const prisma = createPrismaClient();

  try {
    await prisma.$connect();

    console.log("Database connection established.");

    const result = await prisma.$queryRaw<{ ok: number }[]>`
      SELECT 1 AS ok
    `;

    if (result[0]?.ok !== 1) {
      throw new Error("Unexpected database response.");
    }

    console.log("Query result:", result);
    console.log("Database check passed.");
  } finally {
    await prisma.$disconnect();

    console.log("Database connection closed.");
  }
}

main().catch((error: unknown) => {
  console.error("Database check failed.");

  if (error instanceof Error) {
    console.error("Error type:", error.name);
  }

  process.exitCode = 1;
});
