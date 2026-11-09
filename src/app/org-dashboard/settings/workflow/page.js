"use client";

import { useEffect, useState } from "react";

// Pipeline ka order — HR ko wahi flow dikhana hai jisme applicant aage badhta hai.
// Rejected ko alag rakha hai kyunki wo kisi bhi stage se ho sakta hai, "aage" wala step nahi.
const PIPELINE_STAGES = [
  { key: "applied", label: "Applied", color: "bg-slate-100 text-slate-700 border-slate-200" },
  { key: "shortlisted", label: "Shortlisted", color: "bg-blue-50 text-blue-700 border-blue-200" },
  { key: "interview", label: "Interview", color: "bg-amber-50 text-amber-700 border-amber-200" },
  { key: "joined", label: "Joined", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
];

const REJECTED_STAGE = { key: "rejected", label: "Rejected", color: "bg-red-50 text-red-700 border-red-200" };

export default function WorkflowSettingsPage() {
  const [counts, setCounts] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(function () {
    fetch("/api/org/workflow")
      .then(function (res) { return res.json(); })
      .then(function (data) {
        setCounts(data);
        setLoading(false);
      });
  }, []);

  if (loading || !counts) {
    return <div className="p-8 text-sm text-slate-500">Loading workflow...</div>;
  }

  return (
    <div>
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <p className="text-xl font-bold text-slate-900">Workflow</p>
        <p className="text-sm text-slate-500 mt-0.5">
         Applicant Pipeline Stages — How many coaches are currently at each stage of the recruitment process.
        </p>
      </header>

      <main className="px-6 py-8">
        {/* Main pipeline — ek dusre ke baad arrow ke saath, jaisa applicant aage badhta hai */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {PIPELINE_STAGES.map(function (stage, index) {
            return (
              <div key={stage.key} className="flex items-center gap-2 shrink-0">
                <div className={"rounded-xl border p-4 w-40 " + stage.color}>
                  <p className="text-2xl font-bold tabular-nums">{counts[stage.key]}</p>
                  <p className="text-xs font-medium mt-1">{stage.label}</p>
                </div>
                {index < PIPELINE_STAGES.length - 1 && (
                  <span className="text-slate-300 text-xl shrink-0">→</span>
                )}
              </div>
            );
          })}
        </div>

        {/* Rejected — alag se, kyunki ye "aage badhna" nahi, ek terminal state hai */}
        <div className="mt-6">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2">
            Terminal state
          </p>
          <div className={"rounded-xl border p-4 w-40 " + REJECTED_STAGE.color}>
            <p className="text-2xl font-bold tabular-nums">{counts[REJECTED_STAGE.key]}</p>
            <p className="text-xs font-medium mt-1">{REJECTED_STAGE.label}</p>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-sm font-medium text-slate-900 mb-2">Current Stages</p>
          <p className="text-sm text-slate-500">
            These stages are currently fixed. In the future, you can create custom stages or reorder them
            as needed — for now, they are kept simple.
          </p>
        </div>
      </main>
    </div>
  );
}