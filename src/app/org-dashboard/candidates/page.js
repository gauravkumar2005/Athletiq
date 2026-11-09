"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STATUS_STYLES = {
  APPLIED: "bg-slate-100 text-slate-700",
  RESUME_REVIEWED: "bg-slate-100 text-slate-700",
  SHORTLISTED: "bg-blue-50 text-blue-700",
  INTERVIEW: "bg-amber-50 text-amber-700",
  DEMO_CLASS: "bg-amber-50 text-amber-700",
  OFFER_SENT: "bg-purple-50 text-purple-700",
  JOINED: "bg-emerald-50 text-emerald-700",
  REJECTED: "bg-red-50 text-red-700",
  HOLD: "bg-slate-100 text-slate-700",
};

function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || "bg-slate-100 text-slate-700";
  return (
    <span className={"inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium " + style}>
      {status ? status.charAt(0) + status.slice(1).toLowerCase() : "-"}
    </span>
  );
}

function TickIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="w-3.5 h-3.5"
    >
      <path
        fillRule="evenodd"
        d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function CandidatesPage() {
  const [applicants, setApplicants] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  function loadApplicants(searchTerm) {
    const params = searchTerm ? "?search=" + encodeURIComponent(searchTerm) : "";
    fetch("/api/org/applicants" + params)
      .then(function (res) { return res.json(); })
      .then(function (data) {
        console.log("Applicants data from API:", data);
        setApplicants(Array.isArray(data) ? data : []);
        setLoading(false);
      });
  }

  useEffect(function () {
    loadApplicants(search);
    const intervalId = setInterval(function () { loadApplicants(search); }, 10000);
    return function () { clearInterval(intervalId); };
  }, [search]);

  function handleSearchChange(e) {
    setSearch(e.target.value);
    loadApplicants(e.target.value);
  }

  async function handleStatusChange(id, newStatus) {
    setUpdatingId(id);

    try {
      const res = await fetch("/api/org/applicants/" + id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      const updated = await res.json().catch(function () { return null; });
      console.log("PATCH response:", res.status, updated);

      if (res.ok) {
        setApplicants(function (prev) {
          return prev.map(function (a) {
            return a.id === id ? { ...a, status: newStatus } : a;
          });
        });
      } else {
        alert("Status update fail ho gaya. Console check karo.");
      }
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div>
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <p className="text-xl font-bold text-slate-900">Candidates</p>
      </header>

      <main className="px-6 py-8">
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
                <th className="px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {applicants.map(function (a) {
                const currentStatus = (a.status || "").toUpperCase().trim();
                const isFinal = currentStatus === "JOINED" || currentStatus === "REJECTED";
                const isUpdating = updatingId === a.id;
                const isAccepted = currentStatus === "SHORTLISTED";
                const isRejected = currentStatus === "REJECTED";

                return (
                  <tr key={a.id} className="border-t border-slate-100 hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium text-slate-900">
                      <Link href={"/org-dashboard/candidates/" + a.id} className="hover:underline">
                        {a.fullName}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{a.primarySport || "-"}</td>
                    <td className="px-4 py-3 text-slate-600">{a.city || "-"}</td>
                    <td className="px-4 py-3 text-slate-600">
                      {a.coachingExperience ? a.coachingExperience + " yrs" : "-"}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={a.status} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleStatusChange(a.id, "SHORTLISTED")}
                          disabled={isFinal || isUpdating}
                          className={
                            "inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium disabled:cursor-not-allowed " +
                            (isAccepted
                              ? "bg-emerald-100 text-emerald-700 opacity-100"
                              : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 disabled:opacity-40")
                          }
                        >
                          {isAccepted && <TickIcon />}
                          {isUpdating ? "..." : "Accept"}
                        </button>
                        <button
                          onClick={() => handleStatusChange(a.id, "REJECTED")}
                          disabled={isFinal || isUpdating}
                          className={
                            "inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium disabled:cursor-not-allowed " +
                            (isRejected
                              ? "bg-red-100 text-red-700 opacity-100"
                              : "bg-red-50 text-red-700 hover:bg-red-100 disabled:opacity-40")
                          }
                        >
                          {isRejected && <TickIcon />}
                          {isUpdating ? "..." : "Reject"}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {!loading && applicants.length === 0 && (
            <p className="text-sm text-slate-500 px-4 py-10 text-center">
              Abhi tak koi candidate nahi aaya.
            </p>
          )}
        </div>
      </main>
    </div>
  );
}