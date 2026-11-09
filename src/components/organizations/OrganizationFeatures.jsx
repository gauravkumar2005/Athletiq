const features = [
  {
    number: "01",
    title: "AI-Powered Profiles",
    description:
      "Turn coach applications and resumes into structured candidate profiles automatically.",
    icon: "✦",
  },
  {
    number: "02",
    title: "Searchable Coach Inventory",
    description:
      "Find the right coaches using sport, location, experience, certification, and other criteria.",
    icon: "⌕",
  },
  {
    number: "03",
    title: "Custom Application Forms",
    description:
      "Collect exactly the information your organization needs with flexible application forms.",
    icon: "▤",
  },
  {
    number: "04",
    title: "Easy Website Integration",
    description:
      "Connect your existing website with a hosted page, widget, iframe, or API.",
    icon: "↗",
  },
];

export default function OrganizationFeatures() {
  return (
    <section
      id="organization-features"
      className="relative overflow-hidden bg-[#102A33] py-20 sm:py-24"
    >
      {/* Background */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-20 h-[350px] w-[350px] rounded-full bg-[#2E8B8B]/10 blur-3xl" />

        <div className="absolute -bottom-40 -left-40 h-[350px] w-[350px] rounded-full bg-[#1F4E5F]/20 blur-3xl" />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:48px_48px]" />
      </div>

      {/* Content */}

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}

        <div className="max-w-2xl">

          <div className="inline-flex items-center gap-2 rounded-full border border-[#2E8B8B]/30 bg-[#2E8B8B]/10 px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5CB8B8]" />

            <span className="text-[10px] font-bold tracking-[0.18em] text-[#8BC4C4]">
              BUILT FOR ORGANIZATIONS
            </span>
          </div>

          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            Everything you need to manage your
            <span className="text-[#8BC4C4]">
              {" "}coach talent.
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-300">
            A simple recruitment infrastructure that helps sports
            organizations collect, organize, search, and manage coaching talent.
          </p>

        </div>

        {/* Features */}

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {features.map((feature) => (

            <div
              key={feature.number}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2E8B8B]/40 hover:bg-white/[0.07] hover:shadow-2xl hover:shadow-black/20"
            >

              {/* Glow */}

              <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#2E8B8B]/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />

              {/* Top */}

              <div className="relative flex items-start justify-between">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2E8B8B]/20 bg-[#2E8B8B]/10 text-base font-bold text-[#8BC4C4] transition-all duration-300 group-hover:border-[#2E8B8B]/40 group-hover:bg-[#2E8B8B]/20 group-hover:text-white">
                  {feature.icon}
                </div>

                <span className="text-xs font-bold tracking-widest text-white/20 transition-colors group-hover:text-[#8BC4C4]/60">
                  {feature.number}
                </span>

              </div>

              {/* Title */}

              <h3 className="relative mt-5 text-base font-bold text-white transition-colors group-hover:text-[#8BC4C4]">
                {feature.title}
              </h3>

              {/* Description */}

              <p className="relative mt-3 text-sm leading-6 text-slate-400">
                {feature.description}
              </p>

              {/* Accent */}

              <div className="relative mt-5 flex items-center gap-2">

                <span className="h-px w-7 bg-[#2E8B8B]/60 transition-all duration-300 group-hover:w-12 group-hover:bg-[#5CB8B8]" />

                <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                  Built for you
                </span>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}