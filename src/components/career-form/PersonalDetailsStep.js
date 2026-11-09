import Field, { inputClass } from "./Field";

export default function PersonalDetailsStep({ formData, onChange }) {
  return (
    <div>
      <h2 className="text-lg font-bold text-slate-900 mb-1">Personal Information</h2>
      <p className="text-sm text-slate-500 mb-6">Tell us a little about yourself.</p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name *">
          <input name="fullName" value={formData.fullName} onChange={onChange} required className={inputClass} placeholder="Enter your full name" />
        </Field>
        <Field label="Phone *">
          <input name="phone" value={formData.phone} onChange={onChange} required className={inputClass} placeholder="Enter phone number" />
        </Field>
        <Field label="Email *">
          <input name="email" type="email" value={formData.email} onChange={onChange} required className={inputClass} placeholder="you@example.com" />
        </Field>
        <Field label="City">
          <input name="city" value={formData.city} onChange={onChange} className={inputClass} placeholder="e.g. Delhi" />
        </Field>
        <Field label="Gender">
          <select name="gender" value={formData.gender} onChange={onChange} className={inputClass}>
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </Field>
        <Field label="Date of Birth">
          <input name="dob" type="date" value={formData.dob} onChange={onChange} className={inputClass} />
        </Field>
      </div>
    </div>
  );
}