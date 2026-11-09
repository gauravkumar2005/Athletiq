"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const inputClass = "w-full px-3 py-2 mt-1 border border-gray-300 rounded";
const labelClass = "block text-sm font-medium text-gray-700 mt-4";
const buttonClass = "w-full mt-6 bg-gray-900 text-white py-3 rounded font-semibold hover:opacity-90 disabled:opacity-50";
const backButtonClass = "w-full mt-3 border border-gray-300 text-gray-700 py-3 rounded font-semibold hover:bg-gray-50";

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [primarySport, setPrimarySport] = useState("");
  const [city, setCity] = useState("");
  const [coachingExperience, setCoachingExperience] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  function handleStep1Submit(e) {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setStep(2);
  }

  function handleBack() {
    setError("");
    setStep(1);
  }

  async function handleStep2Submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName,
          email: email,
          password: password,
          primarySport: primarySport,
          city: city,
          coachingExperience: coachingExperience,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        setSuccess(true);
        setTimeout(function () {
          router.push("/dashboard");
        }, 1500);
      } else {
        setError(data.error || "Registration failed");
      }
    } catch (err) {
      setError("Network error, please try again");
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="max-w-sm w-full bg-white p-8 rounded-lg shadow-md">
        <div className="flex items-center gap-2 mb-6">
          <span className={"h-2 flex-1 rounded " + (step >= 1 ? "bg-gray-900" : "bg-gray-200")}></span>
          <span className={"h-2 flex-1 rounded " + (step >= 2 ? "bg-gray-900" : "bg-gray-200")}></span>
        </div>

        {step === 1 && (
          <div>
            <h1 className="text-xl font-semibold text-gray-900 mb-1">Create your account</h1>
            <p className="text-sm text-gray-500 mb-6">Step 1 of 2 — Basic details</p>

            <form onSubmit={handleStep1Submit}>
              <label className={labelClass}>
                Full Name
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                Email
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                Password
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                Confirm Password
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={6}
                  className={inputClass}
                />
              </label>

              {error && (
                <p className="text-sm text-red-600 mt-3">{error}</p>
              )}

              <button type="submit" className={buttonClass}>
                Continue
              </button>
            </form>
          </div>
        )}

        {step === 2 && (
          <div>
            <h1 className="text-xl font-semibold text-gray-900 mb-1">Professional details</h1>
            <p className="text-sm text-gray-500 mb-6">Step 2 of 2 — Tell us about yourself</p>

            <form onSubmit={handleStep2Submit}>
              <label className={labelClass}>
                What are you applying for?
                <input
                  type="text"
                  value={primarySport}
                  onChange={(e) => setPrimarySport(e.target.value)}
                  required
                  className={inputClass}
                  placeholder="e.g. Basketball Coach"
                />
              </label>

              <label className={labelClass}>
                Preferred Location
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                  className={inputClass}
                  placeholder="e.g. Delhi"
                />
              </label>

              <label className={labelClass}>
                Years of Experience
                <input
                  type="text"
                  value={coachingExperience}
                  onChange={(e) => setCoachingExperience(e.target.value)}
                  required
                  className={inputClass}
                  placeholder="e.g. 5"
                />
              </label>

              {success && (
                <p className="text-sm text-green-600 mt-3 font-medium">
                  Account created! Redirecting to dashboard...
                </p>
              )}

              {error && (
                <p className="text-sm text-red-600 mt-3">{error}</p>
              )}

              <button type="submit" disabled={loading || success} className={buttonClass}>
                {loading ? "Creating account..." : success ? "Account created!" : "Register"}
              </button>

              <button type="button" onClick={handleBack} className={backButtonClass} disabled={loading || success}>
                Back
              </button>
            </form>
          </div>
        )}

        <p className="text-sm text-gray-500 mt-6 text-center">
          Already have an account?{" "}
          <Link href="/login" className="text-gray-900 font-medium underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}