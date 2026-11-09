const features = [
  {
    number: "01",
    title: "AI Resume Parsing",
    description:
      "Automatically extract candidate profiles, experience, certifications, skills, and other important information from resumes.",
    icon: "✦",
  },
  {
    number: "02",
    title: "Smart Candidate Search",
    description:
      "Find coaches using sport, location, experience, certification, salary, availability, and other filters.",
    icon: "⌕",
  },
  {
    number: "03",
    title: "Custom Application Forms",
    description:
      "Create configurable application forms with custom fields, questions, documents, and requirements.",
    icon: "▤",
  },
  {
    number: "04",
    title: "White-Label Experience",
    description:
      "Give every organization its own branding, logo, colors, career page, and applicant experience.",
    icon: "◈",
  },
  {
    number: "05",
    title: "Secure Multi-Tenant Data",
    description:
      "Keep every organization's candidates and documents securely isolated within the platform.",
    icon: "◉",
  },
  {
    number: "06",
    title: "Easy Website Integration",
    description:
      "Connect with existing websites using an embedded widget, iframe, hosted page, or API.",
    icon: "↗",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-[#102A33] py-20 sm:py-24 lg:py-28"
    >

      {/* ==================== BACKGROUND ==================== */}

      <div className="pointer-events-none absolute inset-0">

        {/* Top right glow */}
        <div className="absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#2E8B8B]/10 blur-3xl" />

        {/* Bottom left glow */}
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-[#1F4E5F]/20 blur-3xl" />

        {/* Subtle grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] opacity-50" />
      </div>

      {/* ==================== CONTENT ==================== */}

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* ==================== SECTION HEADER ==================== */}

        <div className="max-w-3xl">

          <div className="inline-flex items-center gap-2 rounded-full border border-[#2E8B8B]/30 bg-[#2E8B8B]/10 px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5CB8B8]" />

            <span className="text-[10px] font-bold tracking-[0.18em] text-[#8BC4C4]">
              PLATFORM FEATURES
            </span>
          </div>

          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Everything you need to build a powerful
            <span className="text-[#8BC4C4]">
              {" "}
              coach inventory.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            A flexible foundation designed for academies, schools, clubs,
            leagues, federations, venues, and sports companies.
          </p>

        </div>

        {/* ==================== FEATURES GRID ==================== */}

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2E8B8B]/40 hover:bg-white/[0.07] hover:shadow-2xl hover:shadow-black/20"
            >

              {/* Hover glow */}

              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#2E8B8B]/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />

              {/* Top Row */}

              <div className="relative flex items-start justify-between">

                {/* Icon */}

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#2E8B8B]/20 bg-[#2E8B8B]/10 text-lg font-bold text-[#8BC4C4] transition-all duration-300 group-hover:border-[#2E8B8B]/40 group-hover:bg-[#2E8B8B]/20 group-hover:text-white">
                  {feature.icon}
                </div>

                {/* Number */}

                <span className="text-xs font-bold tracking-widest text-white/20 transition-colors duration-300 group-hover:text-[#8BC4C4]/60">
                  {feature.number}
                </span>

              </div>

              {/* Title */}

              <h3 className="relative mt-6 text-lg font-bold text-white transition-colors duration-300 group-hover:text-[#8BC4C4]">
                {feature.title}
              </h3>

              {/* Description */}

              <p className="relative mt-3 text-sm leading-6 text-slate-400">
                {feature.description}
              </p>

              {/* Bottom Accent */}

              <div className="relative mt-6 flex items-center gap-2">

                <span className="h-px w-8 bg-[#2E8B8B]/60 transition-all duration-300 group-hover:w-14 group-hover:bg-[#5CB8B8]" />

                <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-500 transition-colors duration-300 group-hover:text-[#8BC4C4]">
                  Explore
                </span>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}