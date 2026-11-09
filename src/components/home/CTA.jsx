export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-[#1F4E5F] py-16 sm:py-20 lg:py-24">
      
      {/* ==================== BACKGROUND DECORATION ==================== */}

      <div className="pointer-events-none absolute inset-0">

        {/* Top right glow */}
        <div className="absolute -right-40 -top-40 h-[400px] w-[400px] rounded-full bg-white/5 blur-3xl" />

        {/* Bottom left glow */}
        <div className="absolute -bottom-40 -left-40 h-[350px] w-[350px] rounded-full bg-black/10 blur-3xl" />

        {/* Subtle grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px] opacity-40" />

      </div>

      {/* ==================== CONTENT ==================== */}

      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">

        {/* Label */}

        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">

          <span className="h-1.5 w-1.5 rounded-full bg-[#BFD9DD]" />

          <span className="text-[10px] font-bold tracking-[0.18em] text-[#D8EBED]">
            START BUILDING YOUR TALENT INVENTORY
          </span>

        </div>

        {/* Heading */}

        <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
          Turn every coach application into a{" "}
          <span className="text-[#D8EBED]">
            searchable talent asset.
          </span>
        </h2>

        {/* Description */}

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-slate-200 sm:text-base sm:leading-7">
          Build your sports talent database today with a platform designed
          to grow into a complete sports recruitment ecosystem.
        </p>

        {/* CTA */}

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">

          <a
            href="/get-started"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#1F4E5F] shadow-lg shadow-black/10 transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-xl"
          >
            Get Started

            <span className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </a>

          <a
            href="#platform"
            className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10"
          >
            Explore Platform
          </a>

        </div>

      </div>
    </section>
  );
}