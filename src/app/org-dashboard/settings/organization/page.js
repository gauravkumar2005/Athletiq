"use client";

import { useEffect, useState } from "react";

export default function OrganizationSettingsPage() {
  const [company, setCompany] = useState(null);
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(function () {
    fetch("/api/org/settings/organization")
      .then(function (res) { return res.json(); })
      .then(function (data) {
        setCompany(data);
        setName(data.name || "");
      });
  }, []);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);

    const res = await fetch("/api/org/settings/organization", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });

    if (res.ok) {
      setSaved(true);
    }
    setSaving(false);
  }

  if (!company) {
    return <div className="p-8 text-sm text-slate-500">Loading...</div>;
  }

  return (
    <div>
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <p className="text-xl font-bold text-slate-900">Organization Settings</p>
      </header>

      <main className="px-6 py-8 max-w-lg">
        <form onSubmit={handleSave} className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700">Organization Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">Slug (read-only)</label>
            <input
              value={company.slug}
              disabled
              className="mt-2 w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 text-slate-500"
            />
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