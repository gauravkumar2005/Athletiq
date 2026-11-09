"use client";

import { useEffect, useState } from "react";

export default function AdminApplicationsPage() {
  const [applicants, setApplicants] = useState([]);

  useEffect(function () {
    fetch("/api/admin/applications")
      .then(function (res) { return res.json(); })
      .then(function (data) { setApplicants(Array.isArray(data) ? data : []); });
  }, []);

  return (
    <div>
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <p className="text-xl font-bold text-slate-900">Applications</p>
      </header>

      <main className="px-6 py-8">
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-[11px] text-slate-500 uppercase tracking-wide">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Company</th>
                <th className="px-4 py-3 font-medium">Sport</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {applicants.map(function (a) {
                return (
                  <tr key={a.id} className="border-t border-slate-100 hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium text-slate-900">{a.fullName}</td>
                    <td className="px-4 py-3 text-slate-600">{a.company?.name}</td>
                    <td className="px-4 py-3 text-slate-600">{a.primarySport || "-"}</td>
                    <td className="px-4 py-3 text-slate-600">{a.status}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {applicants.length === 0 && (
            <p className="text-sm text-slate-500 px-4 py-10 text-center">No applications yet.</p>
          )}
        </div>
      </main>
    </div>
  );
}