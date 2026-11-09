"use client";

import { useEffect, useState } from "react";

export default function ApplicationsPage() {
  const [applicants, setApplicants] = useState([]);

  useEffect(function () {
    fetch("/api/org/applicants")
      .then(function (res) { return res.json(); })
      .then(function (data) { setApplicants(Array.isArray(data) ? data : []); });
  }, []);

  const grouped = applicants.reduce(function (acc, a) {
    const key = a.status || "APPLIED";
    if (!acc[key]) acc[key] = [];
    acc[key].push(a);
    return acc;
  }, {});

  return (
    <div>
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <p className="text-xl font-bold text-slate-900">Applications</p>
      </header>

      <main className="px-6 py-8 space-y-6">
        {Object.keys(grouped).map(function (status) {
          return (
            <div key={status}>
              <p className="text-sm font-semibold text-slate-700 mb-2">
                {status} ({grouped[status].length})
              </p>
              <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
                {grouped[status].map(function (a) {
                  return (
                    <div key={a.id} className="px-4 py-3 flex justify-between text-sm">
                      <span className="font-medium text-slate-900">{a.fullName}</span>
                      <span className="text-slate-500">{a.primarySport || "-"}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {applicants.length === 0 && (
          <p className="text-sm text-slate-500">No applications yet.</p>
        )}
      </main>
    </div>
  );
}