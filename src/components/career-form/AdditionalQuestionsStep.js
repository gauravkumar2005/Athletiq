import Field, { inputClass } from "./Field";

export default function AdditionalQuestionsStep({ formData, onChange }) {
  return (
    <div>
      <h2 className="text-lg font-bold text-slate-900 mb-1">Additional Questions</h2>
      <p className="text-sm text-slate-500 mb-6">A few more details to help us understand your fit.</p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Expected Salary">
          <input name="expectedSalary" value={formData.expectedSalary} onChange={onChange} className={inputClass} placeholder="e.g. 30,000/month" />
        </Field>
        <Field label="Notice Period">
          <input name="noticePeriod" value={formData.noticePeriod} onChange={onChange} className={inputClass} placeholder="e.g. Immediate, 15 days" />
        </Field>
        <Field label="Availability">
          <input name="availability" value={formData.availability} onChange={onChange} className={inputClass} placeholder="e.g. Full-time, Weekends" />
        </Field>
        <Field label="Willing to Relocate?">
          <select name="willingToRelocate" value={formData.willingToRelocate} onChange={onChange} className={inputClass}>
            <option value="false">No</option>
            <option value="true">Yes</option>
          </select>
        </Field>
      </div>
    </div>
  );
}