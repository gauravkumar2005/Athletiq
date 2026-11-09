"use client";

import { useEffect, useState } from "react";

const STATUS_STYLES = {
  APPLIED: "bg-slate-100 text-slate-700",
  SHORTLISTED: "bg-blue-50 text-blue-700",
  INTERVIEW: "bg-amber-50 text-amber-700",
  JOINED: "bg-emerald-50 text-emerald-700",
  REJECTED: "bg-red-50 text-red-700",
};

function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || "bg-slate-100 text-slate-700";
  return (
    <span className={"inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium " + style}>
      {status ? status.charAt(0) + status.slice(1).toLowerCase() : "-"}
    </span>
  );
}

const STAT_CARDS = [
  { key: "total", label: "Total Applicants", accent: "border-l-slate-400" },
  { key: "applied", label: "Applied", accent: "border-l-slate-400" },
  { key: "shortlisted", label: "Shortlisted", accent: "border-l-blue-400" },
  { key: "interview", label: "Interview", accent: "border-l-amber-400" },
  { key: "joined", label: "Joined", accent: "border-l-emerald-500" },
];

export default function OrgDashboardPage() {
  const [stats, setStats] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [requirements, setRequirements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("applicants");
  const [search, setSearch] = useState("");

  const [newReq, setNewReq] = useState({
    title: "",
    sport: "",
    location: "",
    experienceRequired: "",
    description: "",
  });

  function loadApplicants(searchTerm) {
    const params = searchTerm ? "?search=" + encodeURIComponent(searchTerm) : "";
    fetch("/api/org/applicants" + params)
      .then(function (res) { return res.json(); })
      .then(function (data) { setApplicants(Array.isArray(data) ? data : []); });
  }

  function loadRequirements() {
    fetch("/api/org/requirements")
      .then(function (res) { return res.json(); })
      .then(function (data) { setRequirements(Array.isArray(data) ? data : []); });
  }

  function loadStats() {
    fetch("/api/org/stats")
      .then(function (res) { return res.json(); })
      .then(function (data) { setStats(data); });
  }

  // Pehli baar sab kuch load karo, phir har 10 second mein dobara —
  // isse naye applicants aur unke status changes apne aap dikhte hain
  useEffect(function () {
    function loadAll() {
      loadStats();
      loadApplicants(search);
      loadRequirements();
      setLoading(false);
    }

    loadAll();
    const intervalId = setInterval(loadAll, 10000);

    return function () {
      clearInterval(intervalId);
    };
  }, []);

  function handleSearchChange(e) {
    setSearch(e.target.value);
    loadApplicants(e.target.value);
  }

  async function handleAddRequirement(e) {
    e.preventDefault();

    const res = await fetch("/api/org/requirements", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newReq),
    });

    if (res.ok) {
      setNewReq({ title: "", sport: "", location: "", experienceRequired: "", description: "" });
      loadRequirements();
    }
  }

  if (loading || !stats) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex items-center gap-3 text-slate-500">
          <div className="w-5 h-5 border-2 border-slate-300 border-t-emerald-600 rounded-full animate-spin" />
          <span className="text-sm">Loading dashboard...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-6 py-3.5 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-semibold">
            OA
          </div>
          <div>
            <p className="font-semibold text-slate-900 text-sm leading-tight">Pro Sports Academy</p>
            <p className="text-xs text-slate-500 leading-tight mt-0.5">Live dashboard</p>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-8">
          {STAT_CARDS.map(function (card) {
            return (
              <div
                key={card.key}
                className={"bg-white p-4 rounded-xl border border-slate-200 border-l-4 " + card.accent}
              >
                <p className="text-2xl font-bold text-slate-900 tabular-nums">{stats[card.key]}</p>
                <p className="text-xs text-slate-500 mt-1">{card.label}</p>
              </div>
            );
          })}
        </div>

        <div className="inline-flex p-1 bg-slate-100 rounded-lg mb-6">
          <button
            onClick={function () { setActiveTab("applicants"); }}
            className={
              "px-4 py-1.5 text-sm font-medium rounded-md transition-colors " +
              (activeTab === "applicants" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700")
            }
          >
            Applicants
          </button>
          <button
            onClick={function () { setActiveTab("requirements"); }}
            className={
              "px-4 py-1.5 text-sm font-medium rounded-md transition-colors " +
              (activeTab === "requirements" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700")
            }
          >
            Requirements
          </button>
        </div>

        {activeTab === "applicants" && (
          <div>
            <input
              value={search}
              onChange={handleSearchChange}
              placeholder="Search by name or email"
              className="w-full max-w-sm mb-4 px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />

            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-left text-[11px] text-slate-500 uppercase tracking-wide">
                  <tr>
                    <th className="px-4 py-3 font-medium">Name</th>
                    <th className="px-4 py-3 font-medium">Sport</th>
                    <th className="px-4 py-3 font-medium">City</th>
                    <th className="px-4 py-3 font-medium">Experience</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {applicants.map(function (a) {
                    return (
                      <tr key={a.id} className="border-t border-slate-100 hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-3 font-medium text-slate-900">{a.fullName}</td>
                        <td className="px-4 py-3 text-slate-600">{a.primarySport || "-"}</td>
                        <td className="px-4 py-3 text-slate-600">{a.city || "-"}</td>
                        <td className="px-4 py-3 text-slate-600">
                          {a.coachingExperience ? a.coachingExperience + " yrs" : "-"}
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge status={a.status} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {applicants.length === 0 && (
                <p className="text-sm text-slate-500 px-4 py-10 text-center">
                  Abhi tak koi applicant nahi aaya. Career page se koi apply karega to yahan apne aap dikhega.
                </p>
              )}
            </div>
          </div>
        )}

        {activeTab === "requirements" && (
          <div>
            <form onSubmit={handleAddRequirement} className="bg-white p-5 rounded-xl border border-slate-200 mb-6">
              <p className="font-semibold text-slate-900 mb-4">Post a new requirement</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  value={newReq.title}
                  onChange={(e) => setNewReq({ ...newReq, title: e.target.value })}
                  placeholder="Title (e.g. Basketball Coach)"
                  required
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <input
                  value={newReq.sport}
                  onChange={(e) => setNewReq({ ...newReq, sport: e.target.value })}
                  placeholder="Sport"
                  required
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <input
                  value={newReq.location}
                  onChange={(e) => setNewReq({ ...newReq, location: e.target.value })}
                  placeholder="Location"
                  required
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <input
                  value={newReq.experienceRequired}
                  onChange={(e) => setNewReq({ ...newReq, experienceRequired: e.target.value })}
                  placeholder="Experience required (e.g. 3+)"
                  required
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <textarea
                value={newReq.description}
                onChange={(e) => setNewReq({ ...newReq, description: e.target.value })}
                placeholder="Description (optional)"
                className="w-full mt-4 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                rows={2}
              />
              <button
                type="submit"
                className="mt-4 bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700"
              >
                Post Requirement
              </button>
            </form>

            <div className="space-y-3">
              {requirements.map(function (r) {
                return (
                  <div key={r.id} className="bg-white p-4 rounded-xl border border-slate-200">
                    <p className="font-semibold text-slate-900">{r.title}</p>
                    <p className="text-sm text-slate-500 mt-1">
                      {r.sport} · {r.location} · {r.experienceRequired} yrs exp
                    </p>
                    {r.description && <p className="text-sm text-slate-500 mt-2">{r.description}</p>}
                  </div>
                );
              })}

              {requirements.length === 0 && (
                <p className="text-sm text-slate-500">No requirements posted yet.</p>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}