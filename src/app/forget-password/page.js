"use client";

import { useState } from "react";
import Link from "next/link";

const inputClass = "w-full px-3 py-2 mt-1 border border-gray-300 rounded";
const labelClass = "block text-sm font-medium text-gray-700 mt-4";
const buttonClass = "w-full mt-6 bg-gray-900 text-white py-3 rounded font-semibold hover:opacity-90 disabled:opacity-50";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetLink, setResetLink] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setResetLink("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email }),
      });

      const data = await res.json();

      if (res.ok) {
        setResetLink(data.resetLink);
      } else {
        setError(data.error || "Something went wrong");
      }
    } catch (err) {
      setError("Network error, please try again");
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-sm w-full bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-xl font-semibold text-gray-900 mb-1">Forgot Password</h1>
        <p className="text-sm text-gray-500 mb-6">Enter your email to reset your password</p>

        <form onSubmit={handleSubmit}>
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

          {error && (
            <p className="text-sm text-red-600 mt-3">{error}</p>
          )}

          {resetLink && (
            <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded text-sm">
              <p className="text-gray-700 mb-2">
                Email sending isn't set up yet, so here's your reset link directly:
              </p>
              <Link href={resetLink} className="text-blue-600 underline break-all">
                {resetLink}
              </Link>
            </div>
          )}

          <button type="submit" disabled={loading} className={buttonClass}>
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <p className="text-sm text-gray-500 mt-6 text-center">
          <Link href="/login" className="text-gray-900 font-medium underline">
            Back to login
          </Link>
        </p>
      </div>
    </div>
  );
}