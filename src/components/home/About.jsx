const platformPoints = [
  {
    number: "01",
    title: "For Coaches",
    description:
      "Create a structured coaching profile, showcase your experience and discover opportunities that match your skills.",
  },
  {
    number: "02",
    title: "For Organizations",
    description:
      "Build your own coach talent network and manage requirements, applications and candidate information in one place.",
  },
  {
    number: "03",
    title: "Better Recruitment",
    description:
      "Turn scattered coach information into structured, searchable and useful recruitment data.",
  },
];

const platformStats = [
  {
    value: "01",
    label: "Connected Platform",
  },
  {
    value: "02",
    label: "Coach & Organization",
  },
  {
    value: "03",
    label: "Structured Recruitment",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/10 bg-[#102A33] py-16 sm:py-20 lg:py-24"
    >
      {/* ==================== BACKGROUND ==================== */}

      <div className="pointer-events-none absolute inset-0">

        {/* Top left glow */}
        <div className="absolute -left-48 -top-48 h-[450px] w-[450px] rounded-full bg-[#2E8B8B]/10 blur-3xl" />

        {/* Bottom right glow */}
        <div className="absolute -bottom-48 -right-48 h-[400px] w-[400px] rounded-full bg-[#1F4E5F]/20 blur-3xl" />

        {/* Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px] opacity-60" />

      </div>

      {/* ==================== CONTENT ==================== */}

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* ==================== HERO ==================== */}

        <div className="max-w-3xl">

          {/* Label */}

          <div className="inline-flex items-center gap-2 rounded-full border border-[#2E8B8B]/30 bg-[#2E8B8B]/10 px-3 py-1.5">

            <span className="h-1.5 w-1.5 rounded-full bg-[#5CB8B8]" />

            <span className="text-[10px] font-bold tracking-[0.18em] text-[#8BC4C4]">
              ABOUT COACH INVENTORY
            </span>

          </div>

          {/* Heading */}

          <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Building a better way to{" "}
            <span className="text-[#8BC4C4]">
              discover coaching talent.
            </span>
          </h1>

          {/* Description */}

          <p className="mt-5 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
            Coach Inventory is a recruitment data platform designed to help
            sports organizations discover, manage and connect with coaching
            talent while giving coaches a better way to showcase their
            experience and opportunities.
          </p>

        </div>

        {/* ==================== PLATFORM PREVIEW ==================== */}

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">

          {/* Main Card */}

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#071B21] p-5 shadow-2xl shadow-black/20 sm:p-6">

            <div className="flex items-center justify-between border-b border-white/10 pb-4">

              <div>

                <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#5CB8B8]">
                  THE PLATFORM
                </p>

                <h2 className="mt-1 text-lg font-bold text-white">
                  One place for coaching talent
                </h2>

              </div>

              <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1">
                <span className="text-[8px] font-bold text-emerald-300">
                  Connected
                </span>
              </div>

            </div>

            {/* Platform Flow */}

            <div className="mt-6 grid gap-3 sm:grid-cols-3">

              {platformPoints.map((point) => (
                <div
                  key={point.number}
                  className="rounded-xl border border-white/8 bg-white/[0.035] p-4 transition-all duration-300 hover:border-[#2E8B8B]/35 hover:bg-white/[0.06]"
                >

                  <span className="text-[9px] font-bold tracking-wider text-[#5CB8B8]">
                    {point.number}
                  </span>

                  <h3 className="mt-3 text-sm font-bold text-white">
                    {point.title}
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    {point.description}
                  </p>

                </div>
              ))}

            </div>

          </div>

          {/* Stats Card */}

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-5 sm:p-6">

            <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#5CB8B8]">
              OUR APPROACH
            </p>

            <h2 className="mt-1 text-lg font-bold text-white">
              Simple. Structured. Connected.
            </h2>

            <p className="mt-3 text-xs leading-5 text-slate-500">
              We focus on making sports recruitment more organized and
              accessible for both coaches and organizations.
            </p>

            {/* Stats */}

            <div className="mt-6 space-y-3">

              {platformStats.map((stat) => (
                <div
                  key={stat.value}
                  className="flex items-center gap-4 rounded-xl border border-white/8 bg-white/[0.025] p-3"
                >

                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2E8B8B]/10 text-xs font-bold text-[#8BC4C4]">
                    {stat.value}
                  </div>

                  <p className="text-xs font-semibold text-slate-300">
                    {stat.label}
                  </p>

                </div>
              ))}

            </div>

          </div>

        </div>

        {/* ==================== MISSION ==================== */}

        <div className="mt-12 grid items-center gap-10 border-t border-white/10 pt-12 lg:grid-cols-2">

          <div>

            <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#5CB8B8]">
              OUR MISSION
            </p>

            <h2 className="mt-2 text-2xl font-bold leading-tight text-white sm:text-3xl">
              Make coaching talent easier to{" "}
              <span className="text-[#8BC4C4]">
                discover and manage.
              </span>
            </h2>

          </div>

          <div>

            <p className="text-sm leading-7 text-slate-400">
              Sports organizations often have to manage coach information
              across different systems, forms and spreadsheets. Coach
              Inventory brings this information together into a structured
              platform that helps organizations build their talent network
              and helps coaches present themselves more effectively.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}