"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Users,
  Building2,
  CreditCard,
  Loader2,
  ExternalLink,
  CheckCircle2,
  Ban,
  Star,
} from "lucide-react";
import type { PlanDTO } from "@/types";

interface AdminStats {
  totalUsers: number;
  verifiedUsers: number;
  totalBusinesses: number;
  publishedBusinesses: number;
  activePaidSubscriptions: number;
  totalRevenue: number;
}

interface AdminUserRow {
  id: string;
  email: string;
  username: string;
  profileName: string;
  phone: string;
  city: string | null;
  role: string;
  emailVerified: boolean;
  isActive: boolean;
  planId: string | null;
  planName: string;
  businessCount: number;
}

interface AdminBusinessRow {
  id: string;
  slug: string;
  businessName: string;
  category: string;
  city: string;
  templateId: string;
  status: string;
  isFeatured: boolean;
  isVerified: boolean;
  viewCount: number;
  owner: {
    profileName: string;
    email: string;
    plan?: { name: string } | null;
  };
}

export default function SuperAdminPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"USERS" | "BUSINESSES" | "PLANS">("USERS");
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [plans, setPlans] = useState<PlanDTO[]>([]);
  const [businesses, setBusinesses] = useState<AdminBusinessRow[]>([]);
  const [toast, setToast] = useState("");

  async function loadOverview() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/overview");
      if (res.status === 403 || res.status === 401) {
        setError(
          "Super Admin access required. Please sign in with your .env Super Admin credentials."
        );
        return;
      }
      const data = await res.json();
      setStats(data.stats);
      setUsers(data.users || []);
      setPlans(data.plans || []);
      setBusinesses(data.businesses || []);
    } catch {
      setError("Failed to load Super Admin console.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOverview();
  }, []);

  async function updateUser(id: string, patch: Record<string, unknown>) {
    const res = await fetch(`/api/admin/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      setToast("User updated.");
      loadOverview();
    }
  }

  async function updateBusiness(id: string, patch: Record<string, unknown>) {
    const res = await fetch(`/api/admin/businesses/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      setToast("Business listing updated.");
      loadOverview();
    }
  }

  async function updatePlan(id: string, patch: Record<string, unknown>) {
    const res = await fetch(`/api/admin/plans/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      setToast("Plan configuration saved.");
      loadOverview();
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-[#122048]" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center space-y-4">
        <div className="rounded-2xl bg-red-50 border border-red-200 p-6 text-red-800">
          <ShieldCheck className="h-10 w-10 mx-auto mb-2" />
          <h1 className="text-lg font-bold">Restricted Access</h1>
          <p className="text-sm mt-1">{error}</p>
          <Link
            href="/login"
            className="mt-4 inline-block rounded-xl bg-[#122048] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Sign In as Super Admin
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="rounded-2xl bg-[#122048] p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/20 border border-amber-300/40 px-3 py-0.5 text-xs font-semibold text-amber-200 mb-2">
            <ShieldCheck className="h-3.5 w-3.5" />
            Super Admin Control Center
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold">
            Platform Operations &amp; Governance
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            Manage customer profiles, subscription plans, and business portfolio
            listings.
          </p>
        </div>
        {toast && (
          <span className="rounded-xl bg-emerald-500/20 border border-emerald-300/40 px-4 py-2 text-xs font-semibold text-emerald-200">
            {toast}
          </span>
        )}
      </div>

      {/* KPIs */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Total Users" value={stats.totalUsers} sub={`${stats.verifiedUsers} verified`} />
          <StatCard
            label="Business Portfolios"
            value={stats.totalBusinesses}
            sub={`${stats.publishedBusinesses} published`}
          />
          <StatCard
            label="Paid Subscriptions"
            value={stats.activePaidSubscriptions}
            sub="Active paid plans"
          />
          <StatCard
            label="Recorded Revenue"
            value={`₹${stats.totalRevenue}`}
            sub="From plan upgrades"
          />
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setTab("USERS")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
            tab === "USERS"
              ? "bg-[#122048] text-white"
              : "bg-white border border-slate-200 text-slate-700"
          }`}
        >
          <Users className="h-4 w-4" />
          Customer Users ({users.length})
        </button>
        <button
          onClick={() => setTab("BUSINESSES")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
            tab === "BUSINESSES"
              ? "bg-[#122048] text-white"
              : "bg-white border border-slate-200 text-slate-700"
          }`}
        >
          <Building2 className="h-4 w-4" />
          Business Listings ({businesses.length})
        </button>
        <button
          onClick={() => setTab("PLANS")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
            tab === "PLANS"
              ? "bg-[#122048] text-white"
              : "bg-white border border-slate-200 text-slate-700"
          }`}
        >
          <CreditCard className="h-4 w-4" />
          Monetization Plans ({plans.length})
        </button>
      </div>

      {/* USERS TAB */}
      {tab === "USERS" && (
        <div className="rounded-2xl bg-white border border-slate-200 overflow-x-auto shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Plan</th>
                <th className="px-4 py-3">Portfolios</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900">
                      {u.profileName}{" "}
                      {u.role === "SUPER_ADMIN" && (
                        <span className="ml-1 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                          ADMIN
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-500">@{u.username}</div>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600">
                    <div>{u.email}</div>
                    <div>{u.phone}</div>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={u.planId || ""}
                      onChange={(e) =>
                        updateUser(u.id, { planId: e.target.value })
                      }
                      className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white"
                    >
                      {plans.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-xs font-semibold text-[#122048]">
                    {u.businessCount}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        u.isActive
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-red-50 text-red-700"
                      }`}
                    >
                      {u.isActive ? "Active" : "Suspended"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {u.role !== "SUPER_ADMIN" && (
                      <button
                        onClick={() =>
                          updateUser(u.id, { isActive: !u.isActive })
                        }
                        className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold hover:bg-slate-100"
                      >
                        {u.isActive ? "Suspend" : "Activate"}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* BUSINESSES TAB */}
      {tab === "BUSINESSES" && (
        <div className="rounded-2xl bg-white border border-slate-200 overflow-x-auto shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Business</th>
                <th className="px-4 py-3">Owner</th>
                <th className="px-4 py-3">Template</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Badges</th>
                <th className="px-4 py-3">Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {businesses.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900">
                      {b.businessName}
                    </div>
                    <div className="text-xs text-slate-500">
                      {b.category} &bull; {b.city} &bull; {b.viewCount} views
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600">
                    <div>{b.owner.profileName}</div>
                    <div>{b.owner.plan?.name || "Basic"}</div>
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-[#122048]">
                    {b.templateId}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        b.status === "PUBLISHED"
                          ? "bg-emerald-50 text-emerald-700"
                          : b.status === "SUSPENDED"
                          ? "bg-red-50 text-red-700"
                          : "bg-amber-50 text-amber-800"
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 space-x-1.5">
                    <button
                      onClick={() =>
                        updateBusiness(b.id, { isVerified: !b.isVerified })
                      }
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold border ${
                        b.isVerified
                          ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                          : "bg-white border-slate-200 text-slate-500"
                      }`}
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      Verified
                    </button>
                    <button
                      onClick={() =>
                        updateBusiness(b.id, { isFeatured: !b.isFeatured })
                      }
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold border ${
                        b.isFeatured
                          ? "bg-amber-50 border-amber-200 text-amber-800"
                          : "bg-white border-slate-200 text-slate-500"
                      }`}
                    >
                      <Star className="h-3 w-3" />
                      Featured
                    </button>
                  </td>
                  <td className="px-4 py-3 space-x-2">
                    <Link
                      href={`/b/${b.slug}?preview=true`}
                      target="_blank"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#122048] hover:underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      View
                    </Link>
                    {b.status !== "SUSPENDED" ? (
                      <button
                        onClick={() =>
                          updateBusiness(b.id, { status: "SUSPENDED" })
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                      >
                        <Ban className="h-3 w-3" />
                        Suspend
                      </button>
                    ) : (
                      <button
                        onClick={() =>
                          updateBusiness(b.id, { status: "PUBLISHED" })
                        }
                        className="rounded-lg bg-[#122048] px-2.5 py-1 text-xs font-semibold text-white"
                      >
                        Restore
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* PLANS TAB */}
      {tab === "PLANS" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#122048]">{p.name}</h3>
                <span className="text-xs font-semibold text-slate-500">
                  Tier {p.tierLevel}
                </span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Monthly Price (₹)</span>
                  <input
                    type="number"
                    defaultValue={p.priceMonthly}
                    onBlur={(e) =>
                      updatePlan(p.id, { priceMonthly: Number(e.target.value) })
                    }
                    className="w-24 rounded-lg border border-slate-300 px-2 py-1 text-right font-semibold"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Max Listings</span>
                  <input
                    type="number"
                    defaultValue={p.maxListings}
                    onBlur={(e) =>
                      updatePlan(p.id, { maxListings: Number(e.target.value) })
                    }
                    className="w-24 rounded-lg border border-slate-300 px-2 py-1 text-right font-semibold"
                  />
                </div>
                <label className="flex items-center justify-between pt-2">
                  <span>Show Contact Details</span>
                  <input
                    type="checkbox"
                    checked={p.allowContactDisplay}
                    onChange={(e) =>
                      updatePlan(p.id, {
                        allowContactDisplay: e.target.checked,
                      })
                    }
                    className="h-4 w-4 accent-[#122048]"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span>Floating Call &amp; WhatsApp</span>
                  <input
                    type="checkbox"
                    checked={p.allowFloatingButtons}
                    onChange={(e) =>
                      updatePlan(p.id, {
                        allowFloatingButtons: e.target.checked,
                      })
                    }
                    className="h-4 w-4 accent-[#122048]"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span>Gallery &amp; Testimonials</span>
                  <input
                    type="checkbox"
                    checked={p.allowGallery}
                    onChange={(e) =>
                      updatePlan(p.id, {
                        allowGallery: e.target.checked,
                        allowTestimonials: e.target.checked,
                      })
                    }
                    className="h-4 w-4 accent-[#122048]"
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string | number;
  sub: string;
}) {
  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        {label}
      </p>
      <p className="mt-2 text-2xl font-extrabold text-[#122048]">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{sub}</p>
    </div>
  );
}
