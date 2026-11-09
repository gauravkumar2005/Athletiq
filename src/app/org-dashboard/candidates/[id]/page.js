"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function CandidateProfilePage() {
  const { id } = useParams();
  const [candidate, setCandidate] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(function () {
    if (!id) return;
    fetch("/api/org/applicants/" + id)
      .then(function (res) { return res.json(); })
      .then(function (data) {
        setCandidate(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="p-8 text-sm text-slate-500">Loading...</div>;
  }

  if (!candidate || candidate.error) {
    return <div className="p-8 text-sm text-red-600">Candidate not found.</div>;
  }

  return (
    <div>
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <Link href="/dashboard/candidates" className="text-sm text-emerald-700 hover:underline">
          ← Back to Candidates
        </Link>
        <p className="text-xl font-bold text-slate-900 mt-1">{candidate.fullName}</p>
      </header>

      <main className="px-6 py-8 max-w-3xl">
        <div className="bg-white rounded-xl border border-slate-200 p-6 grid grid-cols-2 gap-6">
          <div>
            <p className="text-xs text-slate-500 uppercase">Email</p>
            <p className="text-sm text-slate-900 mt-1">{candidate.email}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase">Phone</p>
            <p className="text-sm text-slate-900 mt-1">{candidate.phone}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase">City</p>
            <p className="text-sm text-slate-900 mt-1">{candidate.city || "-"}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase">Primary Sport</p>
            <p className="text-sm text-slate-900 mt-1">{candidate.primarySport || "-"}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase">Coaching Experience</p>
            <p className="text-sm text-slate-900 mt-1">{candidate.coachingExperience || "-"}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase">Highest Qualification</p>
            <p className="text-sm text-slate-900 mt-1">{candidate.highestQualification || "-"}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase">Willing to Relocate</p>
            <p className="text-sm text-slate-900 mt-1">{candidate.willingToRelocate ? "Yes" : "No"}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase">Status</p>
            <p className="text-sm text-slate-900 mt-1">{candidate.status}</p>
          </div>
        </div>
      </main>
    </div>
  );
}