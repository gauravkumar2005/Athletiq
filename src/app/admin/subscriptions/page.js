"use client";

import { useEffect, useState } from "react";

// Plans ki list. Price abhi sirf namune ke liye hai, apne hisaab se badal lena.
const PLANS = {
  FREE: { label: "Free", price: "₹0", applicantLimit: 50, requirementLimit: 3, color: "bg-slate-100 text-slate-700" },
  PRO: { label: "Pro", price: "₹2,999/mo", applicantLimit: 500, requirementLimit: 20, color: "bg-indigo-50 text-indigo-700" },
  ENTERPRISE: { label: "Enterprise", price: "Custom", applicantLimit: null, requirementLimit: null, color: "bg-emerald-50 text-emerald-700" },
};

function UsageBar({ used, limit }) {
  if (limit === null) {
    return <span className="text-sm text-slate-600">{used} (unlimited)</span>;
  }

  const percent = Math.min(100, Math.round((used / limit) * 100));
  const barColor = percent >= 100 ? "bg-red-500" : percent >= 80 ? "bg-amber-500" : "bg-emerald-500";

  return (
    <div className="w-32">
      <p className="text-xs text-slate-600 mb-1">{used} / {limit}</p>
      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className={"h-full rounded-full " + barColor} style={{ width: percent + "%" }} />
      </div>
    </div>
  );
}

export default function SubscriptionsPage() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(function () {
    fetch("/api/admin/subscriptions")
      .then(function (res) { return res.json(); })
      .then(function (data) {
        setCompanies(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(function () {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="p-8 text-sm text-slate-500">Loading subscriptions...</div>;
  }

  const paidCount = companies.filter(function (c) { return c.plan !== "FREE"; }).length;
  const totalApplicants = companies.reduce(function (sum, c) { return sum + c.applicants; }, 0);

  return (
    <div>
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <p className="text-xl font-bold text-slate-900">Subscriptions</p>
        <p className="text-sm text-slate-500 mt-0.5">Plans aur har organization ka usage</p>
      </header>

      <main className="px-6 py-8 space-y-8">
        {/* Upar ke 3 summary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <p className="text-2xl font-bold text-slate-900">{companies.length}</p>
            <p className="text-xs text-slate-500 mt-1">Total Organizations</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <p className="text-2xl font-bold text-slate-900">{paidCount}</p>
            <p className="text-xs text-slate-500 mt-1">Paid Plans</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <p className="text-2xl font-bold text-slate-900">{totalApplicants}</p>
            <p className="text-xs text-slate-500 mt-1">Total Applicants</p>
          </div>
        </div>

        {/* Plans ke cards */}
        <div>
          <p className="text-sm font-semibold text-slate-900 mb-3">Available Plans</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {Object.keys(PLANS).map(function (key) {
              const plan = PLANS[key];
              return (
                <div key={key} className="bg-white p-5 rounded-xl border border-slate-200">
                  <span className={"inline-flex px-2.5 py-1 rounded-full text-xs font-medium " + plan.color}>
                    {plan.label}
                  </span>
                  <p className="text-xl font-bold text-slate-900 mt-3">{plan.price}</p>
                  <p className="text-sm text-slate-500 mt-2">
                    {plan.applicantLimit === null ? "Unlimited" : plan.applicantLimit} applicants
                  </p>
                  <p className="text-sm text-slate-500">
                    {plan.requirementLimit === null ? "Unlimited" : plan.requirementLimit} job requirements
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Har company ka usage */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-[11px] text-slate-500 uppercase tracking-wide">
              <tr>
                <th className="px-4 py-3 font-medium">Organization</th>
                <th className="px-4 py-3 font-medium">Plan</th>
                <th className="px-4 py-3 font-medium">Applicants</th>
                <th className="px-4 py-3 font-medium">Requirements</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {companies.map(function (c) {
                const plan = PLANS[c.plan] || PLANS.FREE;
                const overLimit =
                  (plan.applicantLimit !== null && c.applicants >= plan.applicantLimit) ||
                  (plan.requirementLimit !== null && c.requirements >= plan.requirementLimit);

                return (
                  <tr key={c.id} className="border-t border-slate-100 hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <p className="font-medium text-slate-900">{c.name}</p>
                      <p className="text-xs text-slate-400">{c.slug}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className={"inline-flex px-2.5 py-1 rounded-full text-xs font-medium " + plan.color}>
                        {plan.label}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <UsageBar used={c.applicants} limit={plan.applicantLimit} />
                    </td>
                    <td className="px-4 py-3">
                      <UsageBar used={c.requirements} limit={plan.requirementLimit} />
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          "inline-flex px-2.5 py-1 rounded-full text-xs font-medium " +
                          (overLimit ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-700")
                        }
                      >
                        {overLimit ? "Limit reached" : "Within limit"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {companies.length === 0 && (
            <p className="text-sm text-slate-500 px-4 py-10 text-center">No organizations yet.</p>
          )}
        </div>
      </main>
    </div>
  );
}