const productLinks = [
  {
    name: "Platform",
    href: "#platform",
  },
  {
    name: "Features",
    href: "#features",
  },
  {
    name: "How It Works",
    href: "#how-it-works",
  },
  {
    name: "Integrations",
    href: "#integrations",
  },
];

const companyLinks = [
  {
    name: "Contact",
    href: "/contact",
  },
  {
    name: "Get Started",
    href: "/get-started",
  },
];

const legalLinks = [
  {
    name: "Privacy",
    href: "/privacy",
  },
  {
    name: "Terms",
    href: "/terms",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-950 text-slate-400">

      {/* ==================== BACKGROUND ==================== */}

      <div className="pointer-events-none absolute inset-0">

        <div className="absolute -right-40 -top-40 h-[350px] w-[350px] rounded-full bg-[#1F4E5F]/10 blur-3xl" />

        <div className="absolute -bottom-40 -left-40 h-[300px] w-[300px] rounded-full bg-[#2E8B8B]/5 blur-3xl" />

      </div>

      {/* ==================== CONTENT ==================== */}

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* ==================== MAIN FOOTER ==================== */}

        <div className="grid gap-12 border-b border-slate-800/80 py-12 sm:py-14 lg:grid-cols-[1.5fr_1fr_0.8fr_0.8fr] lg:gap-10 lg:py-16">

          {/* ==================== BRAND ==================== */}

          <div className="max-w-sm">

            {/* Logo */}

            <a
              href="/"
              className="group inline-flex items-center gap-2"
            >

              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1F4E5F] text-xs font-bold text-white shadow-lg shadow-black/20 transition-transform duration-200 group-hover:scale-105">
                CI
              </div>

              <div className="text-lg font-bold tracking-tight text-white">
                Coach
                <span className="text-[#8BC4C4]">
                  Inventory
                </span>
              </div>

            </a>

            {/* Description */}

            <p className="mt-4 text-sm leading-6 text-slate-500">
              A scalable recruitment data platform that helps sports
              organizations collect, structure, search, and manage coaching
              talent.
            </p>

            {/* Platform badge */}

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1.5">

              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

              <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                Sports Recruitment Platform
              </span>

            </div>

          </div>

          {/* ==================== PRODUCT ==================== */}

          <div>

            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-white">
              Product
            </h3>

            <nav className="mt-5 flex flex-col gap-3">

              {productLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="w-fit text-sm text-slate-500 transition-colors duration-200 hover:text-[#8BC4C4]"
                >
                  {link.name}
                </a>
              ))}

            </nav>

          </div>

          {/* ==================== COMPANY ==================== */}

          <div>

            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-white">
              Company
            </h3>

            <nav className="mt-5 flex flex-col gap-3">

              {companyLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="w-fit text-sm text-slate-500 transition-colors duration-200 hover:text-[#8BC4C4]"
                >
                  {link.name}
                </a>
              ))}

            </nav>

          </div>

          {/* ==================== LEGAL ==================== */}

          <div>

            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-white">
              Legal
            </h3>

            <nav className="mt-5 flex flex-col gap-3">

              {legalLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="w-fit text-sm text-slate-500 transition-colors duration-200 hover:text-[#8BC4C4]"
                >
                  {link.name}
                </a>
              ))}

            </nav>

          </div>

        </div>

        {/* ==================== BOTTOM BAR ==================== */}

        <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">

          {/* Copyright */}

          <p className="text-xs text-slate-600">
            © 2026 Coach Inventory. All rights reserved.
          </p>

          {/* Status */}

          <div className="flex items-center gap-4">

            <div className="flex items-center gap-2">

              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

              <span className="text-[10px] font-medium text-slate-600">
                Platform operational
              </span>

            </div>

            <span className="hidden h-3 w-px bg-slate-800 sm:block" />

            <span className="text-[10px] font-medium text-slate-600">
              Built for sports organizations
            </span>

          </div>

        </div>

      </div>
    </footer>
  );
}