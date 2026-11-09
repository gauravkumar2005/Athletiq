const integrations = [
  {
    title: "Embedded Widget",
    description: "Add the application experience directly to your website.",
    icon: "↗",
  },
  {
    title: "iFrame",
    description: "Embed a complete branded application experience anywhere.",
    icon: "□",
  },
  {
    title: "REST API",
    description: "Connect your existing systems directly with our platform.",
    icon: "{}",
  },
  {
    title: "Hosted Career Page",
    description: "Launch a ready-to-use careers page without development work.",
    icon: "⌁",
  },
  {
    title: "Custom Domain",
    description: "Use your own branded careers domain or subdomain.",
    icon: "◉",
  },
];

export default function Integrations() {
  return (
    <section
      id="integrations"
      className="relative overflow-hidden border-t border-white/10 bg-[#102A33] py-16 sm:py-20 lg:py-24"
    >
      {/* ==================== BACKGROUND ==================== */}

      <div className="pointer-events-none absolute inset-0">

        {/* Top right glow */}
        <div className="absolute -right-48 -top-48 h-[450px] w-[450px] rounded-full bg-[#2E8B8B]/10 blur-3xl" />

        {/* Bottom left glow */}
        <div className="absolute -bottom-48 -left-48 h-[400px] w-[400px] rounded-full bg-[#1F4E5F]/20 blur-3xl" />

        {/* Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px] opacity-60" />

      </div>

      {/* ==================== CONTENT ==================== */}

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

          {/* ==================== LEFT CONTENT ==================== */}

          <div>

            {/* Label */}

            <div className="inline-flex items-center gap-2 rounded-full border border-[#2E8B8B]/30 bg-[#2E8B8B]/10 px-3 py-1.5">

              <span className="h-1.5 w-1.5 rounded-full bg-[#5CB8B8]" />

              <span className="text-[10px] font-bold tracking-[0.18em] text-[#8BC4C4]">
                FLEXIBLE INTEGRATION
              </span>

            </div>

            {/* Heading */}

            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Works with the{" "}
              <span className="text-[#8BC4C4]">
                website you already have.
              </span>
            </h2>

            {/* Description */}

            <p className="mt-5 max-w-xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
              Organizations don't need to replace their existing websites.
              Add the Coach Inventory application experience wherever their
              users already are.
            </p>

            {/* Integration Options */}

            <div className="mt-8 space-y-2.5">

              {integrations.map((integration) => (
                <div
                  key={integration.title}
                  className="group flex items-center gap-4 rounded-xl border border-white/8 bg-white/[0.035] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2E8B8B]/35 hover:bg-white/[0.06]"
                >

                  {/* Icon */}

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#2E8B8B]/20 bg-[#2E8B8B]/10 text-sm font-bold text-[#8BC4C4] transition-all duration-300 group-hover:bg-[#2E8B8B] group-hover:text-white">
                    {integration.icon}
                  </div>

                  {/* Text */}

                  <div className="min-w-0 flex-1">

                    <p className="text-sm font-bold text-white transition-colors duration-300 group-hover:text-[#8BC4C4]">
                      {integration.title}
                    </p>

                    <p className="mt-0.5 text-xs leading-5 text-slate-500">
                      {integration.description}
                    </p>

                  </div>

                  {/* Arrow */}

                  <span className="text-sm text-slate-600 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#8BC4C4]">
                    →
                  </span>

                </div>
              ))}

            </div>

          </div>

          {/* ==================== RIGHT CODE PREVIEW ==================== */}

          <div className="relative">

            {/* Glow */}

            <div className="absolute -inset-6 rounded-3xl bg-[#2E8B8B]/5 blur-3xl" />

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#071B21] shadow-2xl shadow-black/30">

              {/* Browser Header */}

              <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.025] px-4 py-3">

                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />

                <div className="ml-3 flex h-6 flex-1 items-center rounded-md border border-white/10 bg-white/[0.03] px-3">
                  <span className="text-[8px] text-slate-500">
                    yourwebsite.com/careers
                  </span>
                </div>

              </div>

              {/* Code Content */}

              <div className="p-5 sm:p-6">

                {/* Header */}

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#5CB8B8]">
                      QUICK INTEGRATION
                    </p>

                    <h3 className="mt-1 text-lg font-bold text-white">
                      Embed your application
                    </h3>

                  </div>

                  <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1">
                    <span className="text-[8px] font-bold text-emerald-300">
                      Ready
                    </span>
                  </div>

                </div>

                {/* Code Block */}

                <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#041318]">

                  {/* Code Header */}

                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">

                    <span className="text-[9px] font-semibold text-slate-500">
                      EMBED CODE
                    </span>

                    <span className="rounded-md bg-white/5 px-2 py-1 text-[8px] font-medium text-slate-500">
                      JavaScript
                    </span>

                  </div>

                  {/* Code */}

                  <pre className="overflow-x-auto p-4 text-[10px] leading-6 text-slate-300 sm:text-xs sm:leading-7">
                    <code>
                      <span className="text-[#8BC4C4]">
                        {"<script"}
                      </span>
                      {"\n  "}
                      <span className="text-slate-400">
                        src=
                      </span>
                      <span className="text-emerald-300">
                        "https://platform.example.com/widget.js"
                      </span>
                      {"\n  "}
                      <span className="text-slate-400">
                        data-organization=
                      </span>
                      <span className="text-emerald-300">
                        "your-org"
                      </span>
                      {"\n"}
                      <span className="text-[#8BC4C4]">
                        {">"}
                      </span>
                      {"\n\n"}
                      <span className="text-slate-500">
                        {"<!-- Your application widget -->"}
                      </span>
                      {"\n\n"}
                      <span className="text-[#8BC4C4]">
                        {"</script>"}
                      </span>
                    </code>
                  </pre>

                </div>

                {/* Website Preview */}

                <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#0C252D]">

                  {/* Preview Header */}

                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">

                    <div>

                      <p className="text-[8px] font-bold uppercase tracking-wider text-slate-500">
                        LIVE PREVIEW
                      </p>

                      <p className="mt-0.5 text-[10px] font-semibold text-white">
                        Your existing website
                      </p>

                    </div>

                    <span className="flex items-center gap-1.5 text-[8px] font-semibold text-emerald-300">

                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

                      Connected

                    </span>

                  </div>

                  {/* Website Content */}

                  <div className="p-4">

                    <div className="h-2 w-3/4 rounded bg-white/10" />

                    <div className="mt-2 h-2 w-1/2 rounded bg-white/5" />

                    <div className="mt-4 flex items-center justify-between rounded-lg border border-white/8 bg-white/[0.025] p-3">

                      <div>

                        <p className="text-[9px] font-bold text-white">
                          Become a Coach
                        </p>

                        <p className="mt-0.5 text-[7px] text-slate-500">
                          Join our coaching team
                        </p>

                      </div>

                      <div className="rounded-lg bg-[#1F4E5F] px-3 py-2 text-[8px] font-bold text-white">
                        Apply Now →
                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}