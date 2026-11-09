const securityFeatures = [
  {
    number: "01",
    title: "Multi-Tenant Architecture",
    description:
      "Every organization operates in its own secure workspace with isolated candidates, users, settings, and documents.",
    icon: "◉",
  },
  {
    number: "02",
    title: "Configurable & White-Label",
    description:
      "Organizations can configure branding, forms, workflows, permissions, notifications, and future integrations.",
    icon: "◈",
  },
];

export default function Security() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#0C252D] py-14 sm:py-16 lg:py-20">
      {/* Background */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-40 h-[350px] w-[350px] rounded-full bg-[#2E8B8B]/8 blur-3xl" />

        <div className="absolute -bottom-40 -left-40 h-[350px] w-[350px] rounded-full bg-[#1F4E5F]/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">

          {/* ==================== LEFT ==================== */}

          <div className="max-w-md">

            <div className="inline-flex items-center gap-2 rounded-full border border-[#2E8B8B]/25 bg-[#2E8B8B]/10 px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#5CB8B8]" />

              <span className="text-[10px] font-bold tracking-[0.18em] text-[#8BC4C4]">
                BUILT FOR SCALE
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Secure by design.
            </h2>

            <p className="mt-4 text-sm leading-6 text-slate-400">
              A scalable foundation designed to keep organization data
              isolated while giving every customer control over their
              platform experience.
            </p>

          </div>

          {/* ==================== RIGHT ==================== */}

          <div className="grid gap-4 sm:grid-cols-2">

            {securityFeatures.map((feature) => (
              <div
                key={feature.number}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#2E8B8B]/35 hover:bg-white/[0.06] hover:shadow-xl hover:shadow-black/20"
              >

                {/* Glow */}

                <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#2E8B8B]/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />

                {/* Top */}

                <div className="relative flex items-center justify-between">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#2E8B8B]/25 bg-[#2E8B8B]/10 text-sm font-bold text-[#8BC4C4] transition-all duration-300 group-hover:bg-[#2E8B8B] group-hover:text-white">
                    {feature.icon}
                  </div>

                  <span className="text-[10px] font-bold tracking-[0.2em] text-white/20 group-hover:text-[#8BC4C4]/60">
                    {feature.number}
                  </span>

                </div>

                {/* Content */}

                <h3 className="relative mt-6 text-base font-bold text-white transition-colors duration-300 group-hover:text-[#8BC4C4]">
                  {feature.title}
                </h3>

                <p className="relative mt-3 text-sm leading-6 text-slate-400">
                  {feature.description}
                </p>

                {/* Accent */}

                <div className="relative mt-6 flex items-center gap-2">
                  <span className="h-px w-7 bg-[#2E8B8B]/50 transition-all duration-300 group-hover:w-12 group-hover:bg-[#5CB8B8]" />

                  <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                    Platform foundation
                  </span>
                </div>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}