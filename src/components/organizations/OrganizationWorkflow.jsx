const steps = [
  {
    number: "01",
    title: "Create a Position",
    description:
      "Define the coaching role, requirements, location, and application questions.",
  },
  {
    number: "02",
    title: "Collect Applications",
    description:
      "Let coaches apply through your organization's recruitment experience.",
  },
  {
    number: "03",
    title: "AI Processing",
    description:
      "Applications are converted into structured coach profiles automatically.",
  },
  {
    number: "04",
    title: "Search & Hire",
    description:
      "Search your coach inventory, review candidates, and shortlist the right talent.",
  },
];

export default function OrganizationWorkflow() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#0D242C] py-20 sm:py-24"
    >

      {/* Background */}

      <div className="pointer-events-none absolute inset-0">

        <div className="absolute left-1/2 top-1/2 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2E8B8B]/5 blur-3xl" />

      </div>


      {/* Content */}

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}

        <div className="mx-auto max-w-2xl text-center">

          <div className="inline-flex items-center gap-2 rounded-full border border-[#2E8B8B]/30 bg-[#2E8B8B]/10 px-3.5 py-1.5">

            <span className="h-1.5 w-1.5 rounded-full bg-[#5CB8B8]" />

            <span className="text-[10px] font-bold tracking-[0.18em] text-[#8BC4C4]">
              HOW IT WORKS
            </span>

          </div>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">

            From application to
            <span className="text-[#8BC4C4]">
              {" "}coach inventory.
            </span>

          </h2>

          <p className="mt-4 text-base leading-7 text-slate-400">
            A simple workflow designed to make coach recruitment easier
            and more organized.
          </p>

        </div>


        {/* Steps */}

        <div className="relative mt-14 grid gap-5 md:grid-cols-4">

          {/* Connecting Line */}

          <div className="pointer-events-none absolute left-[12%] right-[12%] top-6 hidden h-px bg-[#2E8B8B]/30 md:block" />


          {steps.map((step) => (

            <div
              key={step.number}
              className="group relative"
            >

              {/* Number */}

              <div className="relative mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#2E8B8B]/40 bg-[#102A33] text-xs font-bold text-[#8BC4C4] transition-all duration-300 group-hover:border-[#5CB8B8] group-hover:bg-[#2E8B8B]/20 group-hover:text-white">
                {step.number}
              </div>


              {/* Card */}

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.035] p-5 text-center transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#2E8B8B]/30 group-hover:bg-white/[0.06]">

                <h3 className="text-base font-bold text-white">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {step.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}