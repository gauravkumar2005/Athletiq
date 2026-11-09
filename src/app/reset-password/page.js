"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

const inputClass = "w-full px-3 py-2 mt-1 border border-gray-300 rounded";
const labelClass = "block text-sm font-medium text-gray-700 mt-4";
const buttonClass = "w-full mt-6 bg-gray-900 text-white py-3 rounded font-semibold hover:opacity-90 disabled:opacity-50";

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: token, newPassword: newPassword }),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
        setTimeout(function () {
          router.push("/login");
        }, 1500);
      } else {
        setError(data.error || "Something went wrong");
      }
    } catch (err) {
      setError("Network error, please try again");
    }

    setLoading(false);
  }

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-sm w-full bg-white p-8 rounded-lg shadow-md text-center">
          <p className="text-red-600 mb-4">Invalid reset link. No token found.</p>
          <Link href="/forgot-password" className="text-gray-900 font-medium underline">
            Request a new link
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-sm w-full bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-xl font-semibold text-gray-900 mb-1">Reset Password</h1>
        <p className="text-sm text-gray-500 mb-6">Enter your new password below</p>

        <form onSubmit={handleSubmit}>
          <label className={labelClass}>
            New Password
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              minLength={6}
              className={inputClass}
            />
          </label>

          <label className={labelClass}>
            Confirm New Password
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={6}
              className={inputClass}
            />
          </label>

          {success && (
            <p className="text-sm text-green-600 mt-3 font-medium">
              Password reset successful! Redirecting to login...
            </p>
          )}

          {error && (
            <p className="text-sm text-red-600 mt-3">{error}</p>
          )}

          <button type="submit" disabled={loading || success} className={buttonClass}>
            {loading ? "Resetting..." : success ? "Done!" : "Reset Password"}
          </button>
        </form>
      </div>
    </div>
  );
}