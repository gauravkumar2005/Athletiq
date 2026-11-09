import Field, { inputClass } from "./Field";

export default function ProfessionalDetailsStep({ formData, onChange }) {
  return (
    <div>
      <h2 className="text-lg font-bold text-slate-900 mb-1">Professional Information</h2>
      <p className="text-sm text-slate-500 mb-6">Share your coaching experience and qualifications.</p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Primary Sport *">
          <input name="primarySport" value={formData.primarySport} onChange={onChange} required className={inputClass} placeholder="e.g. Football" />
        </Field>
        <Field label="Coaching Experience">
          <input name="coachingExperience" value={formData.coachingExperience} onChange={onChange} className={inputClass} placeholder="e.g. 5 years" />
        </Field>
        <Field label="Highest Qualification">
          <input name="highestQualification" value={formData.highestQualification} onChange={onChange} className={inputClass} placeholder="e.g. NIS, B.P.Ed" />
        </Field>
        <Field label="Current Employer">
          <input name="currentEmployer" value={formData.currentEmployer} onChange={onChange} className={inputClass} placeholder="e.g. XYZ Academy" />
        </Field>
      </div>
    </div>
  );
}