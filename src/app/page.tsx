export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#101114] px-6 text-[#F4F4F5]">
      <section className="w-full max-w-2xl text-center">
        <p className="mb-4 text-sm font-semibold tracking-widest text-[#FFC857]">
          LIFEFORGE 1.0 CORE
        </p>

        <h1 className="text-5xl font-bold tracking-tight text-[#FF6B35] sm:text-7xl">
          LifeForge
        </h1>

        <p className="mt-4 text-xl font-medium">Forje sua evolução.</p>

        <p className="mt-6 text-[#A1A1AA]">
          Sua saúde vem antes de qualquer conquista.
        </p>

        <div className="mt-10 rounded-xl border border-[#3F3F46] bg-[#1C1E23] p-6">
          <p className="font-semibold text-[#FFC857]">
            Ambiente de desenvolvimento
          </p>

          <p className="mt-2 text-sm text-[#A1A1AA]">
            Fase 00.04 — Fundação do frontend
          </p>
        </div>
      </section>
    </main>
  );
}
