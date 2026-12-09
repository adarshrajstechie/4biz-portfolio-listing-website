import React from "react";
import Link from "next/link";
import { Search, MapPin, CheckCircle2, Building2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { BUSINESS_CATEGORIES } from "@/lib/templates";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Business Directory",
  description:
    "Search verified local businesses and explore their full web portfolios across India and beyond.",
};

export default async function DirectoryPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; city?: string }>;
}) {
  const params = await searchParams;
  const q = params.q?.trim() || "";
  const category = params.category?.trim() || "";
  const city = params.city?.trim() || "";

  const whereClause: Record<string, unknown> = { status: "PUBLISHED" };
  if (category) whereClause.category = category;
  if (city) whereClause.city = { contains: city, mode: "insensitive" };
  if (q) {
    whereClause.OR = [
      { businessName: { contains: q, mode: "insensitive" } },
      { tagline: { contains: q, mode: "insensitive" } },
      { description: { contains: q, mode: "insensitive" } },
      { category: { contains: q, mode: "insensitive" } },
      { city: { contains: q, mode: "insensitive" } },
    ];
  }

  let businesses: Array<{
    id: string;
    slug: string;
    businessName: string;
    tagline: string | null;
    category: string;
    city: string;
    state: string | null;
    coverImageUrl: string | null;
    isVerified: boolean;
    isFeatured: boolean;
    templateId: string;
  }> = [];

  try {
    businesses = await prisma.business.findMany({
      where: whereClause,
      orderBy: [{ isFeatured: "desc" }, { viewCount: "desc" }, { updatedAt: "desc" }],
      select: {
        id: true,
        slug: true,
        businessName: true,
        tagline: true,
        category: true,
        city: true,
        state: true,
        coverImageUrl: true,
        isVerified: true,
        isFeatured: true,
        templateId: true,
      },
    });
  } catch {
    businesses = [];
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="rounded-2xl bg-[#122048] p-6 sm:p-8 text-white">
        <h1 className="text-2xl sm:text-3xl font-bold">
          Explore Business Portfolios
        </h1>
        <p className="mt-1 text-sm text-slate-200">
          Find trusted businesses and visit their dedicated portfolio websites.
        </p>

        <form
          action="/directory"
          method="GET"
          className="mt-6 grid grid-cols-1 sm:grid-cols-4 gap-3"
        >
          <div className="sm:col-span-2 flex items-center gap-2 rounded-xl bg-white px-3.5 py-2.5 text-slate-900">
            <Search className="h-4 w-4 text-slate-400 shrink-0" />
            <input
              type="text"
              name="q"
              defaultValue={q}
              placeholder="Keyword or business name..."
              className="w-full text-sm focus:outline-none"
            />
          </div>
          <select
            name="category"
            defaultValue={category}
            className="rounded-xl bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none"
          >
            <option value="">All Categories</option>
            {BUSINESS_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <div className="flex gap-2">
            <input
              type="text"
              name="city"
              defaultValue={city}
              placeholder="City"
              className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-bold text-[#122048] hover:bg-amber-300 transition shrink-0"
            >
              Filter
            </button>
          </div>
        </form>
      </div>

      <div className="flex items-center justify-between text-sm text-slate-600">
        <p>
          Showing <span className="font-semibold text-[#122048]">{businesses.length}</span>{" "}
          published business{businesses.length === 1 ? "" : "es"}
        </p>
        {(q || category || city) && (
          <Link href="/directory" className="text-[#122048] font-semibold hover:underline">
            Clear Filters
          </Link>
        )}
      </div>

      {businesses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {businesses.map((biz) => (
            <Link
              key={biz.id}
              href={`/b/${biz.slug}`}
              className="group rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-md hover:border-[#122048]/40 transition flex flex-col"
            >
              <div className="h-40 bg-slate-100 relative overflow-hidden">
                {biz.coverImageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={biz.coverImageUrl}
                    alt={biz.businessName}
                    className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-[#122048]/10 text-[#122048]">
                    <Building2 className="h-12 w-12 opacity-40" />
                  </div>
                )}
                {biz.isFeatured && (
                  <span className="absolute top-3 left-3 rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-bold text-[#122048]">
                    Featured
                  </span>
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#122048]">
                    {biz.category}
                  </span>
                  {biz.isVerified && (
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Verified
                    </span>
                  )}
                </div>
                <h2 className="mt-2 text-lg font-bold text-slate-900 group-hover:text-[#122048]">
                  {biz.businessName}
                </h2>
                {biz.tagline && (
                  <p className="mt-1 text-sm text-slate-600 line-clamp-2">
                    {biz.tagline}
                  </p>
                )}
                <div className="mt-auto pt-4 flex items-center justify-between text-xs text-slate-500 border-t border-slate-100">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#122048]" />
                    {biz.city}
                    {biz.state ? `, ${biz.state}` : ""}
                  </span>
                  <span className="font-semibold text-[#122048]">
                    Open Portfolio &rarr;
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center">
          <p className="text-slate-600">
            No matching businesses found. Try clearing your filters or{" "}
            <Link href="/register" className="font-semibold text-[#122048] underline">
              list your business
            </Link>
            .
          </p>
        </div>
      )}
    </div>
  );
}
