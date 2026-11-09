const steps = [
  {
    number: "01",
    title: "Coach Applies",
    description:
      "The applicant completes a branded application form directly from the organization's website.",
    icon: "↗",
  },
  {
    number: "02",
    title: "Resume Upload",
    description:
      "The coach securely uploads their CV along with certificates and other supporting documents.",
    icon: "↑",
  },
  {
    number: "03",
    title: "AI Extracts",
    description:
      "AI converts unstructured resume information into structured candidate data automatically.",
    icon: "✦",
  },
  {
    number: "04",
    title: "HR Searches",
    description:
      "HR can search, filter, review, and manage the complete coach inventory from one place.",
    icon: "⌕",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-t border-[#2E8B8B]/10 bg-[#0C252D] py-14 sm:py-16 lg:py-20"
    >
      {/* ==================== BACKGROUND ==================== */}

      <div className="pointer-events-none absolute inset-0">

        {/* Top glow */}
        <div className="absolute -left-48 -top-48 h-[420px] w-[420px] rounded-full bg-[#2E8B8B]/8 blur-3xl" />

        {/* Bottom glow */}
        <div className="absolute -bottom-48 -right-48 h-[420px] w-[420px] rounded-full bg-[#1F4E5F]/15 blur-3xl" />

        {/* Subtle grid */}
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
              HOW IT WORKS
            </span>

          </div>

          {/* Heading */}

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            From application to{" "}
            <span className="text-[#8BC4C4]">
              searchable talent.
            </span>
          </h2>

          {/* Description */}

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
            A simple workflow that turns coach applications and resumes into
            structured, searchable talent data for your organization.
          </p>

        </div>

        {/* ==================== WORKFLOW ==================== */}

        <div className="relative mt-10 sm:mt-12">

          {/* Desktop connecting line */}

          <div className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-gradient-to-r from-transparent via-[#2E8B8B]/50 to-transparent md:block" />

          {/* Steps */}

          <div className="grid gap-4 md:grid-cols-4">

            {steps.map((step) => (
              <div
                key={step.number}
                className="group relative"
              >

                {/* Card */}

                <div className="relative h-full rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2E8B8B]/35 hover:bg-white/[0.06] hover:shadow-xl hover:shadow-black/20">

                  {/* Top */}

                  <div className="flex items-center justify-between">

                    {/* Icon */}

                    <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#2E8B8B]/35 bg-[#0C252D] shadow-lg shadow-black/20">

                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2E8B8B]/15 text-base font-bold text-[#8BC4C4] transition-all duration-300 group-hover:bg-[#2E8B8B] group-hover:text-white">
                        {step.icon}
                      </div>

                    </div>

                    {/* Number */}

                    <span className="text-[10px] font-bold tracking-[0.2em] text-white/20 transition-colors duration-300 group-hover:text-[#8BC4C4]/60">
                      {step.number}
                    </span>

                  </div>

                  {/* Title */}

                  <h3 className="mt-6 text-base font-bold text-white transition-colors duration-300 group-hover:text-[#8BC4C4] sm:text-lg">
                    {step.title}
                  </h3>

                  {/* Description */}

                  <p className="mt-2.5 text-xs leading-5 text-slate-400 sm:text-sm sm:leading-6">
                    {step.description}
                  </p>

                  {/* Bottom */}

                  <div className="mt-5 flex items-center gap-2">

                    <span className="h-px w-6 bg-[#2E8B8B]/50 transition-all duration-300 group-hover:w-10 group-hover:bg-[#5CB8B8]" />

                    <span className="text-[8px] font-semibold uppercase tracking-wider text-slate-500">
                      Step {step.number}
                    </span>

                  </div>

                </div>

              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}