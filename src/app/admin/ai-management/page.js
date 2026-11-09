"use client";

import { useEffect, useState } from "react";

const FEATURES = [
  {
    key: "resumeScreening",
    title: "AI Resume Screening",
    description: "Automatically analyze uploaded resumes and flag relevant skills/experience for HR review.",
  },
  {
    key: "autoShortlisting",
    title: "AI Auto-Shortlisting",
    description: "Let AI suggest candidates to shortlist based on job requirements and applicant profile match.",
  },
  {
    key: "chatbotEnabled",
    title: "AI Chatbot Assistant",
    description: "Enable an AI chatbot on the career page to answer candidate FAQs about the application process.",
  },
];

export default function AIManagementPage() {
  const [settings, setSettings] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(function () {
    fetch("/api/admin/ai-settings")
      .then(function (res) { return res.json(); })
      .then(setSettings);
  }, []);

  function toggleFeature(key) {
    setSettings(function (prev) {
      return { ...prev, [key]: !prev[key] };
    });
    setSaved(false);
  }

  async function handleSave() {
    setSaving(true);
    setSaved(false);

    const res = await fetch("/api/admin/ai-settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });

    if (res.ok) {
      setSaved(true);
    }
    setSaving(false);
  }

  if (!settings) {
    return <div className="p-8 text-sm text-slate-500">Loading...</div>;
  }

  return (
    <div>
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <p className="text-xl font-bold text-slate-900">AI Management</p>
        <p className="text-xs text-slate-500 mt-0.5">
          Enable or disable AI-powered features across the platform
        </p>
      </header>

      <main className="px-6 py-8 max-w-2xl">
        <div className="space-y-4">
          {FEATURES.map(function (feature) {
            const isEnabled = settings[feature.key];

            return (
              <div
                key={feature.key}
                className="bg-white rounded-xl border border-slate-200 p-5 flex items-start justify-between gap-4"
              >
                <div>
                  <p className="font-semibold text-slate-900">{feature.title}</p>
                  <p className="text-sm text-slate-500 mt-1">{feature.description}</p>
                </div>

                <button
                  type="button"
                  onClick={() => toggleFeature(feature.key)}
                  className={
                    "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors " +
                    (isEnabled ? "bg-indigo-600" : "bg-slate-300")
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
            );
          })}
        </div>

        <div className="mt-6 flex items-center gap-3">
          <button
            onClick={handleSave}
            disabled={saving}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>

          {saved && <p className="text-sm text-emerald-600">Saved successfully!</p>}
        </div>
      </main>
    </div>
  );
}