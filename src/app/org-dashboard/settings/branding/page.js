"use client";

import { useEffect, useState } from "react";

export default function BrandingSettingsPage() {
  const [logoUrl, setLogoUrl] = useState("");
  const [primaryColor, setPrimaryColor] = useState("#1F4E5F");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(function () {
    fetch("/api/org/settings/branding")
      .then(function (res) { return res.json(); })
      .then(function (data) {
        setLogoUrl(data.logoUrl || "");
        setPrimaryColor(data.primaryColor || "#1F4E5F");
        setLoading(false);
      });
  }, []);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);

    const res = await fetch("/api/org/settings/branding", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ logoUrl, primaryColor }),
    });

    if (res.ok) setSaved(true);
    setSaving(false);
  }

  if (loading) {
    return <div className="p-8 text-sm text-slate-500">Loading...</div>;
  }

  return (
    <div>
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <p className="text-xl font-bold text-slate-900">Branding</p>
      </header>

      <main className="px-6 py-8 max-w-lg">
        <form onSubmit={handleSave} className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700">Logo URL</label>
            <input
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
              placeholder="https://..."
              className="mt-2 w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">Primary Color</label>
            <div className="mt-2 flex items-center gap-3">
              <input
                type="color"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                className="w-12 h-10 rounded border border-slate-200 cursor-pointer"
              />
              <input
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>

          {saved && <p className="text-sm text-emerald-600">Saved successfully!</p>}
        </form>
      </main>
    </div>
  );
}