"use client";

import { useEffect, useState } from "react";

export default function SuperAdminDashboard() {
  const [stats, setStats] = useState(null);
  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(function () {
    Promise.all([
      fetch("/api/admin/stats").then((res) => res.json()),
      fetch("/api/admin/organizations").then((res) => res.json()),
    ]).then(function ([statsData, orgsData]) {
      setStats(statsData);
      setOrganizations(Array.isArray(orgsData) ? orgsData : []);
      setLoading(false);
    });
  }, []);

  if (loading || !stats) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex items-center gap-3 text-slate-500">
          <div className="w-5 h-5 border-2 border-slate-300 border-t-indigo-600 rounded-full animate-spin" />
          <span className="text-sm">Loading admin dashboard...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <p className="font-semibold text-slate-900">Super Admin Dashboard</p>
        <p className="text-xs text-slate-500 mt-0.5">Platform-wide overview</p>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Overall stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          <div className="bg-white p-4 rounded-xl border border-slate-200 border-l-4 border-l-indigo-400">
            <p className="text-2xl font-bold text-slate-900">{stats.totalCompanies}</p>
            <p className="text-xs text-slate-500 mt-1">Total Organizations</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 border-l-4 border-l-emerald-400">
            <p className="text-2xl font-bold text-slate-900">{stats.totalApplicants}</p>
            <p className="text-xs text-slate-500 mt-1">Total Applicants</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 border-l-4 border-l-amber-400">
            <p className="text-2xl font-bold text-slate-900">{stats.totalRequirements}</p>
            <p className="text-xs text-slate-500 mt-1">Total Requirements</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 border-l-4 border-l-blue-400">
            <p className="text-2xl font-bold text-slate-900">{stats.activeRequirements}</p>
            <p className="text-xs text-slate-500 mt-1">Active Requirements</p>
          </div>
        </div>

        {/* Organizations list */}
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Organizations</h2>

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-[11px] text-slate-500 uppercase tracking-wide">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Slug</th>
                <th className="px-4 py-3 font-medium">Applicants</th>
                <th className="px-4 py-3 font-medium">Requirements</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {organizations.map(function (org) {
                return (
                  <tr key={org.id} className="border-t border-slate-100 hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium text-slate-900">{org.name}</td>
                    <td className="px-4 py-3 text-slate-600">{org.slug}</td>
                    <td className="px-4 py-3 text-slate-600">{org._count.applicants}</td>
                    <td className="px-4 py-3 text-slate-600">{org._count.requirements}</td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium " +
                          (org.isActive ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700")
                        }
                      >
                        {org.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {organizations.length === 0 && (
            <p className="text-sm text-slate-500 px-4 py-10 text-center">
              Abhi tak koi organization register nahi hui.
            </p>
          )}
        </div>
      </main>
    </div>
  );
}