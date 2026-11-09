const STEPS = ["Personal", "Professional", "Additional", "Documents", "Consent"];

export default function StepProgress({ currentStep }) {
  return (
    <div className="mb-8 flex items-center justify-between">
      {STEPS.map(function (label, index) {
        const isActive = index === currentStep;
        const isDone = index < currentStep;
        return (
          <div key={label} className="flex-1 flex items-center">
            <div className="flex flex-col items-center flex-1">
              <div
                className={
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold " +
                  (isDone
                    ? "bg-emerald-600 text-white"
                    : isActive
                    ? "bg-[#1F4E5F] text-white"
                    : "bg-slate-200 text-slate-500")
                }
              >
                {isDone ? "✓" : index + 1}
              </div>
              <span className="text-[11px] text-slate-500 mt-1">{label}</span>
            </div>
            {index < STEPS.length - 1 && (
              <div className={"h-0.5 flex-1 -mt-4 " + (isDone ? "bg-emerald-600" : "bg-slate-200")} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export { STEPS };