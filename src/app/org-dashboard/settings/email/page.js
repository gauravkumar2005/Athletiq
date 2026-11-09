"use client";

import { useEffect, useState } from "react";

const TEMPLATES = [
  {
    title: "Application Received",
    description: "Candidate jab apply kare, tab bhejna",
    enabledKey: "sendOnApplied",
    subjectKey: "appliedSubject",
    bodyKey: "appliedBody",
  },
  {
    title: "Shortlisted",
    description: "Candidate ko shortlist karne par bhejna",
    enabledKey: "sendOnShortlisted",
    subjectKey: "shortlistedSubject",
    bodyKey: "shortlistedBody",
  },
  {
    title: "Rejected",
    description: "Candidate ko reject karne par bhejna",
    enabledKey: "sendOnRejected",
    subjectKey: "rejectedSubject",
    bodyKey: "rejectedBody",
  },
];

const inputClass =
  "mt-2 w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500";

export default function EmailSettingsPage() {
  const [settings, setSettings] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(function () {
    fetch("/api/org/settings/email")
      .then(function (res) { return res.json(); })
      .then(function (data) { setSettings(data); });
  }, []);

  function updateField(key, value) {
    setSettings(function (prev) {
      return { ...prev, [key]: value };
    });
    setSaved(false);
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    setError("");

    try {
      const res = await fetch("/api/org/settings/email", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });

      if (res.ok) {
        setSaved(true);
      } else {
        setError("Save nahi ho paya. Dobara try karo.");
      }
    } catch (err) {
      setError("Network error, please try again.");
    }

    setSaving(false);
  }

  if (!settings) {
    return <div className="p-8 text-sm text-slate-500">Loading...</div>;
  }

  return (
    <div>
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <p className="text-xl font-bold text-slate-900">Email</p>
        <p className="text-xs text-slate-500 mt-0.5">
          Candidates ko jaane wale emails ki settings aur templates
        </p>
      </header>

      <main className="px-6 py-8 max-w-3xl">
        <form onSubmit={handleSave} className="space-y-6">

          {/* ==================== SENDER ==================== */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <p className="font-semibold text-slate-900 mb-4">Sender details</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-700">Sender name</label>
                <input
                  value={settings.senderName || ""}
                  onChange={(e) => updateField("senderName", e.target.value)}
                  placeholder="e.g. ABC Sports Academy HR"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">Reply-to email</label>
                <input
                  type="email"
                  value={settings.replyToEmail || ""}
                  onChange={(e) => updateField("replyToEmail", e.target.value)}
                  placeholder="hr@example.com"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* ==================== TEMPLATES ==================== */}
          {TEMPLATES.map(function (t) {
            const isEnabled = settings[t.enabledKey];

            return (
              <div key={t.title} className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-slate-900">{t.title}</p>
                    <p className="text-sm text-slate-500 mt-0.5">{t.description}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => updateField(t.enabledKey, !isEnabled)}
                    className={
                      "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors " +
                      (isEnabled ? "bg-emerald-600" : "bg-slate-300")
                    }
                  >
                    <span
                      className={
                        "inline-block h-4 w-4 transform rounded-full bg-white transition-transform " +
                        (isEnabled ? "translate-x-6" : "translate-x-1")
                      }
                    />
                  </button>
                </div>

                <div className={"mt-4 space-y-4 " + (isEnabled ? "" : "opacity-50")}>
                  <div>
                    <label className="text-sm font-medium text-slate-700">Subject</label>
                    <input
                      value={settings[t.subjectKey] || ""}
                      onChange={(e) => updateField(t.subjectKey, e.target.value)}
                      disabled={!isEnabled}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-slate-700">Message</label>
                    <textarea
                      value={settings[t.bodyKey] || ""}
                      onChange={(e) => updateField(t.bodyKey, e.target.value)}
                      disabled={!isEnabled}
                      rows={4}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            );
          })}

          <p className="text-xs text-slate-500">
            Message mein <code className="bg-slate-100 px-1 rounded">{"{{name}}"}</code> candidate ka
            naam aur <code className="bg-slate-100 px-1 rounded">{"{{company}}"}</code> company ka naam
            dikhayega.
          </p>

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 text-red-700 px-4 py-3 text-sm">
              {error}
            </div>
          )}

          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={saving}
              className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>

            {saved && <p className="text-sm text-emerald-600">Saved successfully!</p>}
          </div>
        </form>

        <div className="mt-8 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
          <p className="text-sm text-amber-800">
            Abhi yeh sirf settings save karta hai. Asli email bhejne ke liye email service
            (jaise Resend ya SendGrid) connect karni padegi.
          </p>
        </div>
      </main>
    </div>
  );
}