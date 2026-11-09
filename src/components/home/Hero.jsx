import Link from "next/link";

const stats = [
  {
    value: "1,248",
    label: "Coach Profiles",
  },
  {
    value: "86",
    label: "New Applications",
  },
  {
    value: "312",
    label: "Shortlisted",
  },
  {
    value: "74",
    label: "Interviews",
  },
];

const applications = [
  {
    name: "Rahul Sharma",
    sport: "Football",
    location: "Delhi",
    experience: "5 yrs",
    status: "Shortlisted",
  },
  {
    name: "Aman Singh",
    sport: "Basketball",
    location: "Jaipur",
    experience: "8 yrs",
    status: "Review",
  },
  {
    name: "Priya Verma",
    sport: "Swimming",
    location: "Mumbai",
    experience: "6 yrs",
    status: "Interview",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">

      {/* ==================== BACKGROUND ==================== */}

      <div className="pointer-events-none absolute inset-0">
        {/* Top right glow */}
        <div className="absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-[#2E8B8B]/10 blur-3xl" />

        {/* Bottom left glow */}
        <div className="absolute -bottom-40 -left-40 h-[350px] w-[350px] rounded-full bg-[#1F4E5F]/5 blur-3xl" />

        {/* Subtle grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:48px_48px] opacity-30 [mask-image:linear-gradient(to_bottom,white,transparent_80%)]" />
      </div>

      {/* ==================== HERO CONTENT ==================== */}

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-10 py-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:py-16">

          {/* ==================== LEFT CONTENT ==================== */}

          <div className="max-w-2xl">

            {/* Badge */}

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#BFD9DD] bg-[#F0F8F8] px-3.5 py-1.5 text-[11px] font-bold tracking-wide text-[#1F4E5F]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2E8B8B] opacity-60" />

                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2E8B8B]" />
              </span>

              SPORTS RECRUITMENT DATA PLATFORM
            </div>

            {/* Heading */}

            <h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-6xl">
              Build your
              <span className="block text-[#1F4E5F]">
                sports talent
              </span>
              database automatically.
            </h1>

            {/* Description */}

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              Collect coach applications, extract structured information
              from resumes with AI, and build a searchable talent inventory
              for your organization.
            </p>

            {/* CTA */}

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">

              <Link
                href="/get-started"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#1F4E5F] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#1F4E5F]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#173B49] hover:shadow-xl"
              >
                Start Building Your Inventory

                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1F4E5F] hover:text-[#1F4E5F] hover:shadow-sm"
              >
                See How It Works
              </a>

            </div>

            {/* Trust Points */}

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">

              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F0F8F8] text-[#2E8B8B]">
                  ✓
                </span>
                AI-powered
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F0F8F8] text-[#2E8B8B]">
                  ✓
                </span>
                White-label
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F0F8F8] text-[#2E8B8B]">
                  ✓
                </span>
                Multi-tenant
              </div>

            </div>

          </div>

          {/* ==================== RIGHT PRODUCT PREVIEW ==================== */}

          <div className="relative">

            {/* Glow */}

            <div className="absolute -inset-6 rounded-[28px] bg-[#2E8B8B]/5 blur-3xl" />

            {/* Dashboard */}

            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_55px_-18px_rgba(15,23,42,0.25)]">

              {/* Browser Header */}

              <div className="flex h-9 items-center gap-2 border-b border-slate-100 bg-slate-50/80 px-3">

                <span className="h-2 w-2 rounded-full bg-slate-300" />
                <span className="h-2 w-2 rounded-full bg-slate-300" />
                <span className="h-2 w-2 rounded-full bg-slate-300" />

                <div className="ml-2 flex h-5 flex-1 items-center rounded-md border border-slate-200 bg-white px-2.5">
                  <span className="text-[8px] text-slate-400">
                    app.coachinventory.com/dashboard
                  </span>
                </div>

              </div>

              {/* Dashboard Content */}

              <div className="p-4 sm:p-5">

                {/* Dashboard Header */}

                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                      Organization
                    </p>

                    <h3 className="mt-0.5 text-base font-bold text-slate-900">
                      Sports Academy
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />

                    <span className="text-[9px] font-bold text-emerald-700">
                      Live
                    </span>
                  </div>

                </div>

                {/* Stats */}

                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">

                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-slate-100 bg-slate-50/80 p-2.5"
                    >
                      <p className="text-base font-bold tracking-tight text-[#1F4E5F]">
                        {stat.value}
                      </p>

                      <p className="mt-0.5 text-[8px] font-medium text-slate-500">
                        {stat.label}
                      </p>
                    </div>
                  ))}

                </div>

                {/* Applications */}

                <div className="mt-3 overflow-hidden rounded-lg border border-slate-200">

                  {/* Header */}

                  <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2.5">

                    <div>
                      <p className="text-[10px] font-bold text-slate-800">
                        Recent Applications
                      </p>

                      <p className="mt-0.5 text-[8px] text-slate-400">
                        Latest coach profiles
                      </p>
                    </div>

                    <span className="text-[8px] font-semibold text-[#1F4E5F]">
                      View all →
                    </span>

                  </div>

                  {/* Table Header */}

                  <div className="hidden grid-cols-4 border-b border-slate-100 bg-slate-50 px-3 py-1.5 sm:grid">

                    <span className="text-[7px] font-bold uppercase tracking-wider text-slate-400">
                      Candidate
                    </span>

                    <span className="text-[7px] font-bold uppercase tracking-wider text-slate-400">
                      Sport
                    </span>

                    <span className="text-[7px] font-bold uppercase tracking-wider text-slate-400">
                      Experience
                    </span>

                    <span className="text-[7px] font-bold uppercase tracking-wider text-slate-400">
                      Status
                    </span>

                  </div>

                  {/* Applications */}

                  {applications.map((application) => (
                    <div
                      key={application.name}
                      className="grid grid-cols-2 gap-2 border-b border-slate-50 px-3 py-2.5 last:border-0 sm:grid-cols-4 sm:items-center"
                    >

                      {/* Candidate */}

                      <div>
                        <p className="text-[9px] font-bold text-slate-800">
                          {application.name}
                        </p>

                        <p className="mt-0.5 text-[7px] text-slate-400 sm:hidden">
                          {application.location}
                        </p>
                      </div>

                      {/* Sport */}

                      <div className="text-[8px] text-slate-500">
                        {application.sport}
                      </div>

                      {/* Experience */}

                      <div className="hidden text-[8px] text-slate-500 sm:block">
                        {application.experience}
                      </div>

                      {/* Status */}

                      <div>
                        <span
                          className={`inline-flex rounded-full px-2 py-0.5 text-[7px] font-bold ${
                            application.status === "Shortlisted"
                              ? "bg-emerald-50 text-emerald-700"
                              : application.status === "Interview"
                                ? "bg-blue-50 text-blue-700"
                                : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {application.status}
                        </span>
                      </div>

                    </div>
                  ))}

                </div>

              </div>
            </div>

            {/* ==================== AI PARSING CARD ==================== */}

            <div className="absolute -bottom-5 -left-4 hidden w-52 rounded-xl border border-slate-200 bg-white p-3.5 shadow-xl sm:block">

              <div className="flex items-start justify-between">

                <div className="flex items-center gap-2">

                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F0F8F8] text-[10px] font-bold text-[#1F4E5F]">
                    AI
                  </div>

                  <div>
                    <p className="text-[9px] font-bold text-slate-800">
                      Resume Parsing
                    </p>

                    <p className="text-[8px] text-slate-400">
                      Profile extraction
                    </p>
                  </div>

                </div>

                <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[7px] font-bold text-emerald-700">
                  Complete
                </span>

              </div>

              {/* Progress */}

              <div className="mt-3">

                <div className="flex justify-between text-[8px]">

                  <span className="font-medium text-slate-500">
                    Extraction
                  </span>

                  <span className="font-bold text-[#1F4E5F]">
                    92%
                  </span>

                </div>

                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-[92%] rounded-full bg-[#2E8B8B]" />
                </div>

              </div>

              {/* Tags */}

              <div className="mt-2.5 flex flex-wrap gap-1">

                {[
                  "Experience",
                  "Sports",
                  "Certification",
                  "Skills",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-slate-50 px-1.5 py-0.5 text-[7px] font-medium text-slate-500"
                  >
                    ✓ {tag}
                  </span>
                ))}

              </div>

            </div>

            {/* ==================== SEARCH CARD ==================== */}

            <div className="absolute -right-4 -top-4 hidden rounded-xl border border-slate-200 bg-white px-3 py-2.5 shadow-lg lg:block">

              <div className="flex items-center gap-2.5">

                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F0F8F8] text-sm text-[#1F4E5F]">
                  ⌕
                </div>

                <div>
                  <p className="text-[8px] font-bold text-slate-800">
                    Smart Search
                  </p>

                  <p className="text-[7px] text-slate-400">
                    Football • Delhi • 5+ yrs
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>
      </div>

      {/* ==================== ORGANIZATION STRIP ==================== */}

    <div className="relative border-t border-slate-100 bg-slate-50/70">
  <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-7 gap-y-2 px-6 py-3 text-center text-[9px] font-semibold uppercase tracking-wider text-slate-400 sm:gap-x-9">
    
    <span className="text-slate-500">
      Built for
    </span>

    <span>Academies</span>
    <span>Schools</span>
    <span>Clubs</span>
    <span>Leagues</span>
    <span>Federations</span>
    <span>Sports Companies</span>

  </div>
</div>

    </section>
  );
}