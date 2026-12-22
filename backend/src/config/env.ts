import { fileURLToPath } from "node:url";

import { config } from "dotenv";
import { z } from "zod";

config({
  path: fileURLToPath(
    new URL("../../.env", import.meta.url),
  ),
  override: false,
  quiet: true,
});

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),

  API_HOST: z
    .enum([
      "127.0.0.1",
      "localhost",
      "0.0.0.0",
      "::1",
      "::",
    ])
    .default("127.0.0.1"),

  API_PORT: z
    .string()
    .regex(/^\d+$/)
    .transform(Number)
    .pipe(z.number().int().min(1).max(65535)),

  DATABASE_URL: z.string().min(1).refine((value) => {
    try {
      const url = new URL(value);

      return (
        ["postgresql:", "postgres:"].includes(
          url.protocol,
        ) &&
        url.hostname.length > 0 &&
        url.username.length > 0 &&
        url.pathname.length > 1
      );
    } catch {
      return false;
    }
  }),
});

export type BackendEnv = z.infer<typeof envSchema>;

export class EnvironmentError extends Error {
  constructor(fields: string[]) {
    super(
      `Invalid environment configuration: ${fields.join(", ")}`,
    );

    this.name = "EnvironmentError";
  }
}

export function readEnv(): BackendEnv {
  const result = envSchema.safeParse({
    NODE_ENV: process.env.NODE_ENV,
    API_HOST: process.env.API_HOST,
    API_PORT: process.env.API_PORT ?? "3333",
    DATABASE_URL: process.env.DATABASE_URL,
  });

  if (!result.success) {
    const fields = [
      ...new Set(
        result.error.issues.map((issue) =>
          issue.path.join("."),
        ),
      ),
    ];

    throw new EnvironmentError(fields);
  }

  return result.data;
}
