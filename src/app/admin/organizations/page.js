"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function OrganizationsPage() {
  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(function () {
    fetch("/api/admin/organizations")
      .then(function (res) { return res.json(); })
      .then(function (data) {
        setOrganizations(Array.isArray(data) ? data : []);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <p className="text-xl font-bold text-slate-900">Organizations</p>
      </header>

      <main className="px-6 py-8">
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
                    <td className="px-4 py-3 font-medium text-slate-900">
                      <Link href={"/admin/organizations/" + org.id} className="hover:underline">
                        {org.name}
                      </Link>
                    </td>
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

          {!loading && organizations.length === 0 && (
            <p className="text-sm text-slate-500 px-4 py-10 text-center">No organizations yet.</p>
          )}
        </div>
      </main>
    </div>
  );
}