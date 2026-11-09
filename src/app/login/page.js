"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const inputClass = "w-full px-3 py-2 mt-1 border border-gray-300 rounded";
const labelClass = "block text-sm font-medium text-gray-700 mt-4";
const buttonClass = "w-full mt-6 bg-gray-900 text-white py-3 rounded font-semibold hover:opacity-90 disabled:opacity-50";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, password: password }),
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
        setError(data.error || "Login failed");
      }
    } catch (err) {
      setError("Network error, please try again");
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-sm w-full bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-xl font-semibold text-gray-900 mb-1">Coach Login</h1>
        <p className="text-sm text-gray-500 mb-6">Sign in to apply and track your application</p>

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

          <label className={labelClass}>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className={inputClass}
            />
          </label>

          <div className="text-right mt-2">
            <Link href="/forgot-password" className="text-sm text-gray-600 underline hover:text-gray-900">
              Forgot password?
            </Link>
          </div>

          {success && (
            <p className="text-sm text-green-600 mt-3 font-medium">
              Login successful! Redirecting...
            </p>
          )}

          {error && (
            <p className="text-sm text-red-600 mt-3">{error}</p>
          )}

          <button type="submit" disabled={loading || success} className={buttonClass}>
            {loading ? "Signing in..." : success ? "Signed in!" : "Sign In"}
          </button>
        </form>

        <p className="text-sm text-gray-500 mt-6 text-center">
          Don't have an account?{" "}
          <Link href="/register" className="text-gray-900 font-medium underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}