"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const cardClass = "bg-white p-6 rounded-lg shadow-sm border border-gray-200";
const labelClass = "text-xs text-gray-500 uppercase tracking-wide";
const valueClass = "text-base text-gray-900 mt-1";
const oppCardClass = "bg-white p-5 rounded-lg shadow-sm border border-gray-200 flex justify-between items-start gap-4";
const applyBtnClass = "bg-gray-900 text-white px-4 py-2 rounded text-sm font-medium hover:opacity-90 whitespace-nowrap";

export default function DashboardPage() {
  const router = useRouter();

  const [profile, setProfile] = useState(null);
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(function () {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    Promise.all([
      fetch("/api/auth/me", {
        headers: { Authorization: "Bearer " + token },
      }).then(function (res) {
        if (!res.ok) {
          throw new Error("Session expired");
        }
        return res.json();
      }),
      fetch("/api/opportunities").then(function (res) {
        return res.json();
      }),
    ])
      .then(function (results) {
        setProfile(results[0]);
        setOpportunities(Array.isArray(results[1]) ? results[1] : []);
        setLoading(false);
      })
      .catch(function () {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        router.push("/login");
      });
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  }

  if (loading || !profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-sm text-gray-500">Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
        <Link href="/" className="font-semibold text-gray-900">
          Coach Dashboard
        </Link>
        <button onClick={handleLogout} className="text-sm text-gray-600 hover:text-gray-900 underline">
          Log out
        </button>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">
          Welcome, {profile.fullName}
        </h1>
        <p className="text-gray-500 mb-8">Your profile and open opportunities</p>

        <div className={cardClass}>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className={labelClass}>Email</p>
              <p className={valueClass}>{profile.email}</p>
            </div>
            <div>
              <p className={labelClass}>Applying For</p>
              <p className={valueClass}>{profile.primarySport || "-"}</p>
            </div>
            <div>
              <p className={labelClass}>Location</p>
              <p className={valueClass}>{profile.city || "-"}</p>
            </div>
            <div>
              <p className={labelClass}>Experience</p>
              <p className={valueClass}>{profile.coachingExperience || "-"} years</p>
            </div>
          </div>
        </div>

        <h2 className="text-lg font-semibold text-gray-900 mt-10 mb-4">
          Open Opportunities
        </h2>

        {opportunities.length === 0 && (
          <p className="text-sm text-gray-500">No open opportunities right now. Check back later.</p>
        )}

        <div className="space-y-4">
          {opportunities.map(function (opp) {
            return (
              <div key={opp.id} className={oppCardClass}>
                <div>
                  <p className="font-semibold text-gray-900">{opp.title}</p>
                  <p className="text-sm text-gray-500 mt-0.5">{opp.company?.name}</p>
                  <div className="flex gap-3 mt-2 text-sm text-gray-600">
                    <span>{opp.sport}</span>
                    <span>·</span>
                    <span>{opp.location}</span>
                    <span>·</span>
                    <span>{opp.experienceRequired} yrs exp</span>
                  </div>
                  {opp.description && (
                    <p className="text-sm text-gray-500 mt-2">{opp.description}</p>
                  )}
                </div>
                <Link href={"/careers/" + opp.company?.slug} className={applyBtnClass}>
                  Apply
                </Link>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}