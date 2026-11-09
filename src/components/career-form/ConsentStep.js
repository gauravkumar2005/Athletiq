export default function ConsentStep({ formData, onChange }) {
  return (
    <div>
      <h2 className="text-lg font-bold text-slate-900 mb-1">Consent</h2>
      <p className="text-sm text-slate-500 mb-6">Please review and confirm before submitting.</p>

      <label className="flex items-start gap-3 p-4 rounded-lg border border-slate-200 cursor-pointer">
        <input
          type="checkbox"
          name="consentGiven"
          checked={formData.consentGiven}
          onChange={onChange}
          className="mt-1"
        />
        <span className="text-sm text-slate-700">
          I confirm that the information provided is accurate, and I consent to being contacted
          regarding this application.
        </span>
      </label>
    </div>
  );
}