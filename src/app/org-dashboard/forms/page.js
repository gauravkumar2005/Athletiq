export default function FormsPage() {
  const FORM_SECTIONS = [
    {
      title: "Personal Details",
      fields: ["Full Name *", "Phone *", "Email *", "City", "Gender", "Date of Birth"],
    },
    {
      title: "Professional Details",
      fields: ["Primary Sport *", "Coaching Experience", "Highest Qualification", "Current Employer"],
    },
    {
      title: "Additional Questions",
      fields: ["Expected Salary", "Notice Period", "Availability", "Willing to Relocate?"],
    },
    {
      title: "Documents",
      fields: ["Resume Link", "Photo Link"],
    },
    {
      title: "Consent",
      fields: ["Consent Checkbox"],
    },
  ];

  return (
    <div>
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <p className="text-xl font-bold text-slate-900">Forms</p>
        <p className="text-xs text-slate-500 mt-0.5">
          This is the application form candidates fill when applying to your organization.
        </p>
      </header>

      <main className="px-6 py-8 max-w-2xl">
        <div className="space-y-6">
          {FORM_SECTIONS.map(function (section) {
            return (
              <div key={section.title} className="bg-white rounded-xl border border-slate-200 p-5">
                <p className="font-semibold text-slate-900 mb-3">{section.title}</p>
                <div className="space-y-2">
                  {section.fields.map(function (field) {
                    return (
                      <div
                        key={field}
                        className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 text-sm"
                      >
                        <span className="text-slate-700">{field}</span>
                        {field.includes("*") && (
                          <span className="text-[11px] text-red-500 font-medium">Required</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
          <p className="text-sm text-amber-800">
            Custom form editing (adding/removing fields) is not available yet — this shows the current
            fixed application form structure.
          </p>
        </div>
      </main>
    </div>
  );
}