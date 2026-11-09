export default function OrganizationHero() {
  return (
    <section className="relative overflow-hidden bg-[#102A33]">

      {/* ==================== BACKGROUND ==================== */}

      <div className="pointer-events-none absolute inset-0">

        {/* Top Right Glow */}
        <div className="absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#2E8B8B]/15 blur-3xl" />

        {/* Bottom Left Glow */}
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-[#1F4E5F]/30 blur-3xl" />

        {/* Subtle Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px]" />

      </div>


      {/* ==================== CONTENT ==================== */}

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 sm:py-20 lg:grid-cols-2 lg:px-8 lg:py-24">


        {/* ==================== LEFT CONTENT ==================== */}

        <div>

          {/* Badge */}

          <div className="inline-flex items-center gap-2 rounded-full border border-[#2E8B8B]/30 bg-[#2E8B8B]/10 px-3.5 py-1.5">

            <span className="h-1.5 w-1.5 rounded-full bg-[#5CB8B8]" />

            <span className="text-[10px] font-bold tracking-[0.18em] text-[#8BC4C4]">
              FOR SPORTS ORGANIZATIONS
            </span>

          </div>


          {/* Heading */}

          <h1 className="mt-6 max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">

            Build your own

            <span className="text-[#8BC4C4]">
              {" "}coach talent network.
            </span>

          </h1>


          {/* Description */}

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">

            Create a dedicated recruitment experience for your sports
            organization. Collect coach applications, organize candidate
            profiles, and build a searchable talent inventory from one
            platform.

          </p>


          {/* Buttons */}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">

            <a
              href="/org-login"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-bold text-[#102A33] shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-slate-100"
            >
              Get Started
              <span>→</span>
            </a>

            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-200 transition duration-200 hover:border-[#2E8B8B]/50 hover:bg-white/[0.08]"
            >
              See How It Works
            </a>

          </div>


          {/* Trust Points */}

          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-xs text-slate-400">

            <span>✓ White-label ready</span>

            <span>✓ Multi-tenant</span>

            <span>✓ Easy website integration</span>

          </div>

        </div>


        {/* ==================== RIGHT PREVIEW ==================== */}

        <div className="relative">

          {/* Main Dashboard Card */}

          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3 shadow-2xl shadow-black/20 backdrop-blur-sm">

            {/* Browser Header */}

            <div className="flex items-center gap-2 border-b border-white/10 px-3 pb-3">

              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />

              <div className="ml-3 h-6 flex-1 rounded-md bg-white/[0.05]" />

            </div>


            {/* Dashboard */}

            <div className="p-4 sm:p-6">

              {/* Header */}

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                    Organization Dashboard
                  </p>

                  <h3 className="mt-1 text-lg font-bold text-white">
                    Sports Academy
                  </h3>

                </div>

                <span className="rounded-full bg-[#2E8B8B]/15 px-3 py-1.5 text-[9px] font-bold text-[#8BC4C4]">
                  ACTIVE
                </span>

              </div>


              {/* Stats */}

              <div className="mt-6 grid grid-cols-3 gap-3">

                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">

                  <p className="text-lg font-bold text-white">
                    1,248
                  </p>

                  <p className="mt-1 text-[9px] text-slate-500">
                    Coaches
                  </p>

                </div>


                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">

                  <p className="text-lg font-bold text-[#8BC4C4]">
                    86
                  </p>

                  <p className="mt-1 text-[9px] text-slate-500">
                    Applications
                  </p>

                </div>


                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">

                  <p className="text-lg font-bold text-white">
                    312
                  </p>

                  <p className="mt-1 text-[9px] text-slate-500">
                    Shortlisted
                  </p>

                </div>

              </div>


              {/* Candidate List */}

              <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03]">

                <div className="border-b border-white/10 px-4 py-3">

                  <p className="text-[10px] font-bold text-slate-300">
                    Recent Coach Applications
                  </p>

                </div>


                {[
                  ["Rahul Sharma", "Football", "5 yrs"],
                  ["Aman Singh", "Basketball", "8 yrs"],
                  ["Priya Verma", "Swimming", "6 yrs"],
                ].map(([name, sport, experience]) => (

                  <div
                    key={name}
                    className="flex items-center justify-between border-b border-white/5 px-4 py-3 last:border-0"
                  >

                    <div>

                      <p className="text-[10px] font-semibold text-slate-300">
                        {name}
                      </p>

                      <p className="mt-0.5 text-[9px] text-slate-500">
                        {sport}
                      </p>

                    </div>

                    <span className="text-[9px] text-slate-500">
                      {experience}
                    </span>

                  </div>

                ))}

              </div>

            </div>

          </div>


          {/* Floating AI Card */}

          <div className="absolute -bottom-5 -left-5 hidden w-52 rounded-xl border border-white/10 bg-[#173B44] p-4 shadow-xl sm:block">

            <div className="flex items-center justify-between">

              <span className="text-[10px] font-bold text-slate-300">
                AI Resume Parsing
              </span>

              <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-[8px] font-bold text-emerald-400">
                ACTIVE
              </span>

            </div>

            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">

              <div className="h-full w-[92%] rounded-full bg-[#2E8B8B]" />

            </div>

            <p className="mt-2 text-[9px] text-slate-500">
              Candidate data automatically extracted
            </p>

          </div>

        </div>

      </div>


      {/* ==================== ORGANIZATION STRIP ==================== */}

      <div className="relative border-t border-white/10 bg-white/[0.025]">

        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 py-4 text-center text-[9px] font-semibold uppercase tracking-wider text-slate-500 sm:gap-x-8">

          <span>Academies</span>

          <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:block" />

          <span>Schools</span>

          <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:block" />

          <span>Clubs</span>

          <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:block" />

          <span>Leagues</span>

          <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:block" />

          <span>Federations</span>

          <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:block" />

          <span>Sports Companies</span>

        </div>

      </div>

    </section>
  );
}