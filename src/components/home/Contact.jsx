const contactOptions = [
  {
    title: "General Enquiries",
    description: "Have a question about Coach Inventory or how the platform works?",
    icon: "?",
  },
  {
    title: "For Coaches",
    description: "Need help with your profile, applications, or onboarding?",
    icon: "C",
  },
  {
    title: "For Organizations",
    description: "Looking to build and manage your coach talent network?",
    icon: "O",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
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

        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

          {/* ==================== LEFT CONTENT ==================== */}

          <div>

            {/* Label */}

            <div className="inline-flex items-center gap-2 rounded-full border border-[#2E8B8B]/30 bg-[#2E8B8B]/10 px-3 py-1.5">

              <span className="h-1.5 w-1.5 rounded-full bg-[#5CB8B8]" />

              <span className="text-[10px] font-bold tracking-[0.18em] text-[#8BC4C4]">
                GET IN TOUCH
              </span>

            </div>

            {/* Heading */}

            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Let’s talk about{" "}
              <span className="text-[#8BC4C4]">
                coaching talent.
              </span>
            </h1>

            {/* Description */}

            <p className="mt-5 max-w-xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
              Whether you're a coach looking for your next opportunity or an
              organization building a stronger coaching team, we're here to
              help.
            </p>

            {/* Contact Options */}

            <div className="mt-8 space-y-2.5">

              {contactOptions.map((option) => (
                <div
                  key={option.title}
                  className="group flex items-center gap-4 rounded-xl border border-white/8 bg-white/[0.035] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2E8B8B]/35 hover:bg-white/[0.06]"
                >

                  {/* Icon */}

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#2E8B8B]/20 bg-[#2E8B8B]/10 text-sm font-bold text-[#8BC4C4] transition-all duration-300 group-hover:bg-[#2E8B8B] group-hover:text-white">
                    {option.icon}
                  </div>

                  {/* Text */}

                  <div className="min-w-0 flex-1">

                    <p className="text-sm font-bold text-white transition-colors duration-300 group-hover:text-[#8BC4C4]">
                      {option.title}
                    </p>

                    <p className="mt-0.5 text-xs leading-5 text-slate-500">
                      {option.description}
                    </p>

                  </div>

                  <span className="text-sm text-slate-600 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#8BC4C4]">
                    →
                  </span>

                </div>
              ))}

            </div>

          </div>

          {/* ==================== RIGHT CONTACT FORM ==================== */}

          <div className="relative">

            {/* Glow */}

            <div className="absolute -inset-6 rounded-3xl bg-[#2E8B8B]/5 blur-3xl" />

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#071B21] shadow-2xl shadow-black/30">

              {/* Form Header */}

              <div className="border-b border-white/10 bg-white/[0.025] px-5 py-4 sm:px-6">

                <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#5CB8B8]">
                  CONTACT US
                </p>

                <h2 className="mt-1 text-lg font-bold text-white">
                  Send us a message
                </h2>

              </div>

              {/* Form */}

              <div className="p-5 sm:p-6">

                <form className="space-y-5">

                  {/* Name */}

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-slate-300">
                      Full Name
                    </label>

                    <input
                      type="text"
                      placeholder="Enter your name"
                      className="w-full rounded-lg border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 transition focus:border-[#2E8B8B]/50 focus:bg-white/[0.05]"
                    />
                  </div>

                  {/* Email */}

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-slate-300">
                      Email Address
                    </label>

                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 transition focus:border-[#2E8B8B]/50 focus:bg-white/[0.05]"
                    />
                  </div>

                  {/* Subject */}

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-slate-300">
                      Subject
                    </label>

                    <input
                      type="text"
                      placeholder="What can we help you with?"
                      className="w-full rounded-lg border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 transition focus:border-[#2E8B8B]/50 focus:bg-white/[0.05]"
                    />
                  </div>

                  {/* Message */}

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-slate-300">
                      Message
                    </label>

                    <textarea
                      rows={5}
                      placeholder="Tell us how we can help..."
                      className="w-full resize-none rounded-lg border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 transition focus:border-[#2E8B8B]/50 focus:bg-white/[0.05]"
                    />
                  </div>

                  {/* Button */}

                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-2 rounded-lg bg-[#8BC4C4] px-5 py-3 text-sm font-bold text-[#102A33] transition-all duration-300 hover:bg-white"
                  >
                    Send Message

                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>

                  </button>

                </form>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}