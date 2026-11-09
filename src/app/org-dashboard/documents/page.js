"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const linkClass = "text-emerald-700 hover:underline text-sm font-medium";
const mutedClass = "text-slate-400 text-sm";

export default function DocumentsPage() {
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(function () {
    fetch("/api/org/documents")
      .then(function (res) {
        return res.json();
      })
      .then(function (data) {
        setApplicants(Array.isArray(data) ? data : []);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-sm text-slate-500">Loading documents...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <p className="text-xl font-bold text-slate-900">Applicant Documents</p>
        <p className="text-sm text-slate-500 mt-0.5">
          Applicants who have uploaded a resume or photo
        </p>
      </header>

      <main className="px-6 py-8">
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-[11px] text-slate-500 uppercase tracking-wide">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Resume</th>
                <th className="px-4 py-3 font-medium">Photo</th>
                <th className="px-4 py-3 font-medium">Applied On</th>
              </tr>
            </thead>
            <tbody>
              {applicants.map(function (a) {
                return (
                  <tr key={a.id} className="border-t border-slate-100 hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium text-slate-900">{a.fullName}</td>
                    <td className="px-4 py-3 text-slate-600">{a.email}</td>
                    <td className="px-4 py-3">
                      {a.resumeUrl ? (
                        <Link href={a.resumeUrl} target="_blank" className={linkClass}>
                          View Resume
                        </Link>
                      ) : (
                        <span className={mutedClass}>-</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {a.photoUrl ? (
                        <Link href={a.photoUrl} target="_blank" className={linkClass}>
                          View Photo
                        </Link>
                      ) : (
                        <span className={mutedClass}>-</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-500">
                      {new Date(a.appliedAt).toLocaleDateString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {applicants.length === 0 && (
            <p className="text-sm text-slate-500 px-4 py-10 text-center">
              No documents uploaded yet.
            </p>
          )}
        </div>
      </main>
    </div>
  );
}