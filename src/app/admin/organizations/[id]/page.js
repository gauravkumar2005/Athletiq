"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function OrganizationDetailsPage() {
  const { id } = useParams();
  const [org, setOrg] = useState(null);

  useEffect(function () {
    if (!id) return;
    fetch("/api/admin/organizations/" + id)
      .then(function (res) { return res.json(); })
      .then(setOrg);
  }, [id]);

  if (!org) return <div className="p-8 text-sm text-slate-500">Loading...</div>;
  if (org.error) return <div className="p-8 text-sm text-red-600">Organization not found.</div>;

  return (
    <div>
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <Link href="/admin/organizations" className="text-sm text-indigo-700 hover:underline">
          ← Back to Organizations
        </Link>
        <p className="text-xl font-bold text-slate-900 mt-1">{org.name}</p>
      </header>

      <main className="px-6 py-8 max-w-2xl">
        <div className="bg-white rounded-xl border border-slate-200 p-6 grid grid-cols-2 gap-6">
          <div>
            <p className="text-xs text-slate-500 uppercase">Slug</p>
            <p className="text-sm text-slate-900 mt-1">{org.slug}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase">Status</p>
            <p className="text-sm text-slate-900 mt-1">{org.isActive ? "Active" : "Inactive"}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase">Total Applicants</p>
            <p className="text-sm text-slate-900 mt-1">{org._count.applicants}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase">Total Requirements</p>
            <p className="text-sm text-slate-900 mt-1">{org._count.requirements}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase">Total Users</p>
            <p className="text-sm text-slate-900 mt-1">{org._count.users}</p>
          </div>
        </div>
      </main>
    </div>
  );
}