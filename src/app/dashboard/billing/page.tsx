"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Loader2, ArrowLeft, Sparkles } from "lucide-react";
import type { PlanDTO, SessionUser } from "@/types";

export default function BillingPage() {
  const [plans, setPlans] = useState<PlanDTO[]>([]);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [billingCycle, setBillingCycle] = useState<"MONTHLY" | "YEARLY">(
    "MONTHLY"
  );
  const [loading, setLoading] = useState(true);
  const [upgradingSlug, setUpgradingSlug] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadData() {
    setLoading(true);
    try {
      const [pRes, uRes] = await Promise.all([
        fetch("/api/plans"),
        fetch("/api/auth/me"),
      ]);
      const pData = await pRes.json();
      const uData = await uRes.json();
      setPlans(pData.plans || []);
      setUser(uData.user || null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleSelectPlan(planSlug: string) {
    setUpgradingSlug(planSlug);
    setMessage("");
    setError("");
    try {
      const res = await fetch("/api/billing/upgrade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planSlug, billingCycle }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not update plan.");
        return;
      }
      setMessage(data.message);
      await loadData();
    } catch {
      setError("Network error while updating plan.");
    } finally {
      setUpgradingSlug(null);
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-[#122048]" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#122048] hover:underline mb-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#122048]">
            Manage Subscription &amp; Plans
          </h1>
          <p className="text-sm text-slate-600">
            Current Active Plan:{" "}
            <span className="font-bold text-[#122048]">
              {user?.plan?.name || "Basic (Free)"}
            </span>
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 self-start">
          <button
            type="button"
            onClick={() => setBillingCycle("MONTHLY")}
            className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition ${
              billingCycle === "MONTHLY"
                ? "bg-[#122048] text-white"
                : "text-slate-600"
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBillingCycle("YEARLY")}
            className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition ${
              billingCycle === "YEARLY"
                ? "bg-[#122048] text-white"
                : "text-slate-600"
            }`}
          >
            Yearly (Save ~17%)
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}
      {message && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700 flex items-center justify-between">
          <span>{message}</span>
          <Link
            href="/dashboard/business"
            className="font-semibold underline text-emerald-900"
          >
            Go Publish Your Portfolio &rarr;
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const isCurrent = user?.plan?.slug === plan.slug;
          const price =
            billingCycle === "YEARLY" ? plan.priceYearly : plan.priceMonthly;

          return (
            <div
              key={plan.id}
              className={`rounded-2xl p-6 border flex flex-col ${
                isCurrent
                  ? "border-[#122048] ring-2 ring-[#122048]/20 bg-white"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#122048]">
                  {plan.name}
                </h2>
                {isCurrent && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF2FA] px-2.5 py-0.5 text-xs font-bold text-[#122048]">
                    <Sparkles className="h-3 w-3" />
                    Active
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-slate-600">{plan.tagline}</p>

              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-slate-900">
                  {price === 0 ? "Free" : `₹${price}`}
                </span>
                {price > 0 && (
                  <span className="text-xs text-slate-500">
                    /{billingCycle === "YEARLY" ? "year" : "month"}
                  </span>
                )}
              </div>

              <ul className="mt-5 space-y-2.5 text-sm text-slate-700 flex-1">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="h-4 w-4 mt-0.5 text-emerald-600 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                disabled={isCurrent || upgradingSlug === plan.slug}
                onClick={() => handleSelectPlan(plan.slug)}
                className={`mt-6 w-full rounded-xl py-2.5 text-sm font-semibold transition flex items-center justify-center gap-2 ${
                  isCurrent
                    ? "bg-slate-100 text-slate-500 cursor-default"
                    : "bg-[#122048] text-white hover:bg-[#192B5B]"
                }`}
              >
                {upgradingSlug === plan.slug && (
                  <Loader2 className="h-4 w-4 animate-spin" />
                )}
                {isCurrent ? "Current Plan" : `Activate ${plan.name}`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
