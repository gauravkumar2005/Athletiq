"use client";

import { useEffect, useState } from "react";

const inputClass =
  "mt-2 w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500";

function Toggle({ enabled, onChange }) {
  return (
    <button
      type="button"
      onClick={onChange}
      className={
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors " +
        (enabled ? "bg-indigo-600" : "bg-slate-300")
      }
    >
      <span
        className={
          "inline-block h-4 w-4 transform rounded-full bg-white transition-transform " +
          (enabled ? "translate-x-6" : "translate-x-1")
        }
      />
    </button>
  );
}

export default function SystemSettingsPage() {
  const [settings, setSettings] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(function () {
    fetch("/api/admin/system-settings")
      .then(function (res) {
        if (!res.ok) throw new Error("Failed to load");
        return res.json();
      })
      .then(function (data) {
        setSettings({ ...data, supportEmail: data.supportEmail || "" });
      })
      .catch(function () {
        setError("Settings load nahi ho payi. Page refresh karo.");
      });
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
      const res = await fetch("/api/admin/system-settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();

      if (res.ok) {
        setSaved(true);
      } else {
        setError(data.error || "Save nahi ho paya.");
      }
    } catch (err) {
      setError("Network error, please try again.");
    }

    setSaving(false);
  }

  if (error && !settings) {
    return <div className="p-8 text-sm text-red-600">{error}</div>;
  }

  if (!settings) {
    return <div className="p-8 text-sm text-slate-500">Loading...</div>;
  }

  return (
    <div>
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <p className="text-xl font-bold text-slate-900">System Settings</p>
        <p className="text-xs text-slate-500 mt-0.5">Poore platform ki global settings</p>
      </header>

      <main className="px-6 py-8 max-w-2xl">
        <form onSubmit={handleSave} className="space-y-6">

          {/* ==================== GENERAL ==================== */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <p className="font-semibold text-slate-900 mb-4">General</p>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700">Platform name</label>
                <input
                  value={settings.platformName}
                  onChange={(e) => updateField("platformName", e.target.value)}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">Support email</label>
                <input
                  type="email"
                  value={settings.supportEmail}
                  onChange={(e) => updateField("supportEmail", e.target.value)}
                  placeholder="support@example.com"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* ==================== ACCESS ==================== */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-5">
            <p className="font-semibold text-slate-900">Access</p>

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-900">Maintenance mode</p>
                <p className="text-sm text-slate-500 mt-0.5">
                  ON karne par platform maintenance ke liye band maana jayega.
                </p>
              </div>
              <Toggle
                enabled={settings.maintenanceMode}
                onChange={() => updateField("maintenanceMode", !settings.maintenanceMode)}
              />
            </div>

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-900">Allow new organizations</p>
                <p className="text-sm text-slate-500 mt-0.5">
                  OFF karne par nayi organizations register nahi kar payengi.
                </p>
              </div>
              <Toggle
                enabled={settings.allowNewOrganizations}
                onChange={() => updateField("allowNewOrganizations", !settings.allowNewOrganizations)}
              />
            </div>
          </div>

          {/* ==================== UPLOADS ==================== */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <p className="font-semibold text-slate-900 mb-4">Uploads</p>

            <label className="text-sm font-medium text-slate-700">Max file size (MB)</label>
            <input
              type="number"
              min={1}
              max={50}
              value={settings.maxUploadSizeMB}
              onChange={(e) => updateField("maxUploadSizeMB", e.target.value)}
              className={inputClass}
            />
            <p className="text-xs text-slate-500 mt-2">Resume aur photo upload ki limit, 1 se 50 MB tak.</p>
          </div>

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 text-red-700 px-4 py-3 text-sm">
              {error}
            </div>
          )}

          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={saving}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>

            {saved && <p className="text-sm text-emerald-600">Saved successfully!</p>}
          </div>
        </form>
      </main>
    </div>
  );
}