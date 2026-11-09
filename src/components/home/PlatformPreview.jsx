const platformSteps = [
  {
    number: "01",
    title: "Collect",
    description:
      "Add a branded coach application form to your existing website and collect structured applicant information.",
    icon: "↓",
    tags: ["Application Forms", "Documents", "Website Widget"],
  },
  {
    number: "02",
    title: "Extract",
    description:
      "Use AI to read resumes and automatically convert unstructured information into structured candidate data.",
    icon: "✦",
    tags: ["AI Parsing", "Skills", "Experience"],
  },
  {
    number: "03",
    title: "Discover",
    description:
      "Search, filter, review, and manage your complete coach inventory from one centralized platform.",
    icon: "⌕",
    tags: ["Smart Search", "Filters", "Candidate Profiles"],
  },
];

export default function PlatformPreview() {
  return (
    <section
      id="platform"
      className="relative overflow-hidden border-t border-[#2E8B8B]/10 bg-[#0C252D] py-16 sm:py-20 lg:py-24"
    >
      {/* ==================== BACKGROUND ==================== */}

      <div className="pointer-events-none absolute inset-0">

        {/* Top right glow */}
        <div className="absolute -right-48 -top-48 h-[450px] w-[450px] rounded-full bg-[#2E8B8B]/8 blur-3xl" />

        {/* Bottom left glow */}
        <div className="absolute -bottom-48 -left-48 h-[400px] w-[400px] rounded-full bg-[#1F4E5F]/15 blur-3xl" />

        {/* Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:48px_48px]" />

      </div>

      {/* ==================== CONTENT ==================== */}

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* ==================== HEADER ==================== */}

        <div className="mx-auto max-w-3xl text-center">

          {/* Label */}

          <div className="inline-flex items-center gap-2 rounded-full border border-[#2E8B8B]/25 bg-[#2E8B8B]/8 px-3 py-1.5">

            <span className="h-1.5 w-1.5 rounded-full bg-[#5CB8B8]" />

            <span className="text-[10px] font-bold tracking-[0.18em] text-[#8BC4C4]">
              ONE PLATFORM
            </span>

          </div>

          {/* Heading */}

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            From applications to{" "}
            <span className="text-[#8BC4C4]">
              searchable talent.
            </span>
          </h2>

          {/* Description */}

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
            Replace spreadsheets, scattered resumes, and manual data entry
            with a structured recruitment data engine built for sports
            organizations.
          </p>

        </div>

        {/* ==================== PLATFORM FLOW ==================== */}

        <div className="relative mt-11">

          {/* Connecting line */}

          <div className="pointer-events-none absolute left-[16%] right-[16%] top-8 hidden h-px bg-gradient-to-r from-transparent via-[#2E8B8B]/50 to-transparent lg:block" />

          <div className="grid gap-4 lg:grid-cols-3">

            {platformSteps.map((step) => (
              <div
                key={step.number}
                className="group relative"
              >

                {/* ==================== CARD ==================== */}

                <div className="relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2E8B8B]/40 hover:bg-white/[0.06] hover:shadow-2xl hover:shadow-black/20">

                  {/* Hover glow */}

                  <div className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-[#2E8B8B]/10 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

                  {/* Top */}

                  <div className="relative flex items-center justify-between">

                    {/* Icon */}

                    <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#2E8B8B]/30 bg-[#2E8B8B]/10 text-lg font-bold text-[#8BC4C4] transition-all duration-300 group-hover:border-[#2E8B8B]/50 group-hover:bg-[#2E8B8B] group-hover:text-white">
                      {step.icon}
                    </div>

                    {/* Number */}

                    <span className="text-[10px] font-bold tracking-[0.2em] text-white/20 transition-colors duration-300 group-hover:text-[#8BC4C4]/60">
                      {step.number}
                    </span>

                  </div>

                  {/* Title */}

                  <h3 className="relative mt-6 text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#8BC4C4]">
                    {step.title}
                  </h3>

                  {/* Description */}

                  <p className="relative mt-3 text-sm leading-6 text-slate-400">
                    {step.description}
                  </p>

                  {/* Tags */}

                  <div className="relative mt-6 flex flex-wrap gap-2">

                    {step.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/8 bg-white/[0.035] px-2.5 py-1 text-[9px] font-medium text-slate-400 transition-colors duration-300 group-hover:border-[#2E8B8B]/20 group-hover:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}

                  </div>

                  {/* Bottom accent */}

                  <div className="relative mt-7 flex items-center gap-2">

                    <span className="h-px w-7 bg-[#2E8B8B]/50 transition-all duration-300 group-hover:w-12 group-hover:bg-[#5CB8B8]" />

                    <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                      {step.title}
                    </span>

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

{/* ==================== PLATFORM FLOW SUMMARY ==================== */}

<div className="mx-auto mt-7 max-w-4xl">
  <div className="flex flex-wrap items-center justify-center gap-2 text-center">

    <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-500">
      Website
    </span>

    <span className="text-xs text-[#2E8B8B]">→</span>

    <span className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1 text-[9px] font-medium text-slate-400">
      Coach Application
    </span>

    <span className="text-xs text-[#2E8B8B]">→</span>

    <span className="rounded-full border border-[#2E8B8B]/20 bg-[#2E8B8B]/10 px-3 py-1 text-[9px] font-medium text-[#8BC4C4]">
      AI Processing
    </span>

    <span className="text-xs text-[#2E8B8B]">→</span>

    <span className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1 text-[9px] font-medium text-slate-400">
      Structured Data
    </span>

    <span className="text-xs text-[#2E8B8B]">→</span>

    <span className="rounded-full border border-[#2E8B8B]/30 bg-[#2E8B8B]/10 px-3 py-1 text-[9px] font-semibold text-[#8BC4C4]">
      HR Search
    </span>

  </div>
</div>

      </div>
    </section>
  );
}