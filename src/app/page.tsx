import { connection } from "next/server";

import { getHealthStatus } from "../lib/server/api-health";

export default async function HomePage() {
  await connection();

  const health = await getHealthStatus();

  const apiLabel =
    health.api === "online"
      ? "Online"
      : health.api === "offline"
        ? "Indisponível"
        : "Não verificado";

  const databaseLabel =
    health.database === "connected"
      ? "Conectado"
      : health.database === "unavailable"
        ? "Indisponível"
        : "Não verificado";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#101114] px-6 text-[#F4F4F5]">
      <section className="w-full max-w-2xl text-center">
        <p className="mb-4 text-sm font-semibold tracking-widest text-[#FFC857]">
          LIFEFORGE 1.0 CORE
        </p>

        <h1 className="text-5xl font-bold tracking-tight text-[#FF6B35] sm:text-7xl">
          LifeForge
        </h1>

        <p className="mt-4 text-xl font-medium">
          Forje sua evolução.
        </p>

        <p className="mt-6 text-[#A1A1AA]">
          Sua saúde vem antes de qualquer conquista.
        </p>

        <div className="mt-10 rounded-xl border border-[#3F3F46] bg-[#1C1E23] p-6">
          <h2 className="font-semibold text-[#FFC857]">
            Ambiente de desenvolvimento
          </h2>

          <p className="mt-2 text-sm text-[#A1A1AA]">
            Fase 00.08 — Integração dos serviços
          </p>

          <dl className="mt-6 space-y-4 text-sm">
            <div className="flex items-center justify-between gap-4">
              <dt>API Fastify</dt>

              <dd
                className={
                  health.api === "online"
                    ? "font-semibold text-[#FFC857]"
                    : health.api === "offline"
                      ? "font-semibold text-[#FF9100]"
                      : "text-[#A1A1AA]"
                }
              >
                {apiLabel}
              </dd>
            </div>

            <div className="border-t border-[#3F3F46]" />

            <div className="flex items-center justify-between gap-4">
              <dt>PostgreSQL</dt>

              <dd
                className={
                  health.database === "connected"
                    ? "font-semibold text-[#FFC857]"
                    : health.database === "unavailable"
                      ? "font-semibold text-[#FF9100]"
                      : "text-[#A1A1AA]"
                }
              >
                {databaseLabel}
              </dd>
            </div>
          </dl>

          {health.configuration === "invalid" && (
            <p className="mt-6 text-sm text-[#FF9100]">
              Configuração da API ausente ou inválida.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
