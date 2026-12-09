import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Building2,
  CreditCard,
  UserCog,
  ExternalLink,
  Eye,
  PlusCircle,
  ShieldCheck,
} from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }

  const businesses = await prisma.business.findMany({
    where: { ownerId: user.id },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="rounded-2xl bg-[#122048] p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="flex items-center gap-4">
          {user.profilePhoto ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.profilePhoto}
              alt={user.profileName}
              className="h-16 w-16 rounded-2xl object-cover border-2 border-white/25"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-xl font-bold">
              {user.profileName.slice(0, 2).toUpperCase()}
            </div>
          )}
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold">
                Welcome, {user.profileName}
              </h1>
              {user.role === "SUPER_ADMIN" && (
                <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-xs font-bold text-[#122048]">
                  Super Admin
                </span>
              )}
            </div>
            <p className="text-sm text-slate-300">
              @{user.username} &bull; {user.email}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {user.role === "SUPER_ADMIN" && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-bold text-[#122048] hover:bg-amber-300 transition"
            >
              <ShieldCheck className="h-4 w-4" />
              Super Admin Console
            </Link>
          )}
          <Link
            href="/dashboard/business"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#122048] hover:bg-slate-100 transition"
          >
            <PlusCircle className="h-4 w-4" />
            Portfolio Builder
          </Link>
        </div>
      </div>

      {/* Quick Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Active Plan
            </span>
            <CreditCard className="h-5 w-5 text-[#122048]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#122048]">
            {user.plan?.name || "Basic"}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            {user.plan?.tagline || "Starter directory listing"}
          </p>
          <Link
            href="/dashboard/billing"
            className="mt-4 inline-block text-xs font-semibold text-[#122048] hover:underline"
          >
            Manage Plan &amp; Upgrade &rarr;
          </Link>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Your Portfolios
            </span>
            <Building2 className="h-5 w-5 text-[#122048]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#122048]">
            {businesses.length} / {user.plan?.maxListings ?? 1}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            {businesses.filter((b) => b.status === "PUBLISHED").length} published
            live
          </p>
          <Link
            href="/dashboard/business"
            className="mt-4 inline-block text-xs font-semibold text-[#122048] hover:underline"
          >
            Open Portfolio Builder &rarr;
          </Link>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Account Profile
            </span>
            <UserCog className="h-5 w-5 text-[#122048]" />
          </div>
          <p className="mt-2 text-lg font-bold text-[#122048]">
            {user.phone}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            {user.city || "No city set"} &bull; Two-Step OTP Active
          </p>
          <Link
            href="/dashboard/profile"
            className="mt-4 inline-block text-xs font-semibold text-[#122048] hover:underline"
          >
            Edit Profile &amp; Photo &rarr;
          </Link>
        </div>
      </div>

      {/* Business Portfolios List */}
      <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-[#122048]">
            Your Business Website Portfolios
          </h2>
          <Link
            href="/dashboard/business"
            className="rounded-xl bg-[#122048] px-4 py-2 text-xs font-semibold text-white hover:bg-[#192B5B]"
          >
            + Create / Edit Portfolio
          </Link>
        </div>

        {businesses.length === 0 ? (
          <div className="rounded-xl bg-slate-50 border border-dashed border-slate-300 p-8 text-center text-sm text-slate-600">
            You haven&apos;t created a business portfolio yet. Launch your
            SEO-ready business website in minutes!
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {businesses.map((biz) => (
              <div
                key={biz.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3 className="font-bold text-slate-900">
                      {biz.businessName}
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        biz.status === "PUBLISHED"
                          ? "bg-emerald-50 text-emerald-700"
                          : biz.status === "SUSPENDED"
                          ? "bg-red-50 text-red-700"
                          : "bg-amber-50 text-amber-800"
                      }`}
                    >
                      {biz.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {biz.category} &bull; {biz.city} &bull; Template:{" "}
                    <span className="font-medium text-[#122048]">
                      {biz.templateId}
                    </span>{" "}
                    &bull; {biz.viewCount} views
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/b/${biz.slug}?preview=true`}
                    target="_blank"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </Link>
                  {biz.status === "PUBLISHED" && (
                    <Link
                      href={`/b/${biz.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#EEF2FA] px-3 py-1.5 text-xs font-semibold text-[#122048] hover:bg-[#D5DFF2]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Site
                    </Link>
                  )}
                  <Link
                    href={`/dashboard/business?id=${biz.id}`}
                    className="rounded-lg bg-[#122048] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#192B5B]"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
