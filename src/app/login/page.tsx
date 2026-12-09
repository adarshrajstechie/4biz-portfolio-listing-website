"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Lock,
  ShieldCheck,
  Loader2,
  RefreshCw,
  KeyRound,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<"CREDENTIALS" | "OTP">("CREDENTIALS");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [devOtpPreview, setDevOtpPreview] = useState<string | null>(null);

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [resolvedEmail, setResolvedEmail] = useState("");
  const [otpPurpose, setOtpPurpose] = useState<"LOGIN" | "REGISTRATION">("LOGIN");
  const [otpCode, setOtpCode] = useState("");

  async function handleCredentialsSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setInfo("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials.");
        return;
      }

      setResolvedEmail(data.email);
      setOtpPurpose(data.purpose === "REGISTRATION" ? "REGISTRATION" : "LOGIN");
      setDevOtpPreview(data.devOtpPreview || null);
      setInfo(data.message);
      setStep("OTP");
    } catch {
      setError("Network error during login.");
    } finally {
      setLoading(false);
    }
  }

  async function handleOtpSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const endpoint =
      otpPurpose === "REGISTRATION"
        ? "/api/auth/verify-registration-otp"
        : "/api/auth/verify-login-otp";

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: resolvedEmail, code: otpCode }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "OTP verification failed.");
        return;
      }

      if (data.user?.role === "SUPER_ADMIN") {
        router.push("/admin");
      } else {
        router.push("/dashboard");
      }
      router.refresh();
    } catch {
      setError("Network error while verifying OTP.");
    } finally {
      setLoading(false);
    }
  }

  async function handleResendOtp() {
    setError("");
    setInfo("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/resend-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: resolvedEmail, purpose: otpPurpose }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not resend OTP.");
        return;
      }
      setDevOtpPreview(data.devOtpPreview || null);
      setInfo(data.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#122048] text-white">
            {step === "CREDENTIALS" ? (
              <Lock className="h-5 w-5" />
            ) : (
              <KeyRound className="h-5 w-5" />
            )}
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#122048]">
              {step === "CREDENTIALS"
                ? "Sign In to BizFolio"
                : "Two-Step Login Verification"}
            </h1>
            <p className="text-xs text-slate-600">
              {step === "CREDENTIALS"
                ? "Step 1 of 2: Enter your email/username and password"
                : `Step 2 of 2: Enter the OTP sent to ${resolvedEmail}`}
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {info && (
          <div className="mb-4 rounded-xl bg-[#EEF2FA] border border-[#122048]/20 px-4 py-3 text-sm text-[#122048]">
            {info}
          </div>
        )}

        {devOtpPreview && (
          <div className="mb-4 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-900">
            <strong>Dev/Demo Mode OTP Preview:</strong> Your login code is{" "}
            <span className="font-mono text-base font-bold tracking-widest text-[#122048] ml-1">
              {devOtpPreview}
            </span>
          </div>
        )}

        {step === "CREDENTIALS" ? (
          <form onSubmit={handleCredentialsSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email or Username
              </label>
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="you@company.com or username"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#122048] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#122048] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#122048] py-3 text-sm font-semibold text-white hover:bg-[#192B5B] transition disabled:opacity-60"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              Continue to Email OTP
            </button>
          </form>
        ) : (
          <form onSubmit={handleOtpSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                6-Digit Login OTP
              </label>
              <input
                type="text"
                required
                maxLength={6}
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                placeholder="123456"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-center font-mono text-2xl tracking-[0.5em] text-[#122048] focus:border-[#122048] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading || otpCode.length !== 6}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#122048] py-3 text-sm font-semibold text-white hover:bg-[#192B5B] transition disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ShieldCheck className="h-4 w-4" />
              )}
              Verify OTP &amp; Sign In
            </button>

            <div className="flex items-center justify-between text-xs text-slate-600 pt-2">
              <button
                type="button"
                onClick={() => {
                  setStep("CREDENTIALS");
                  setOtpCode("");
                }}
                className="hover:underline"
              >
                &larr; Back to password
              </button>
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={loading}
                className="inline-flex items-center gap-1 font-semibold text-[#122048] hover:underline"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Resend OTP
              </button>
            </div>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-slate-600">
          New to BizFolio?{" "}
          <Link href="/register" className="font-semibold text-[#122048] hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
