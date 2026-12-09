import React from "react";
import Link from "next/link";
import {
  Search,
  CheckCircle2,
  MapPin,
  ArrowRight,
  Globe,
  ShieldCheck,
  Sparkles,
  PhoneCall,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { BUSINESS_CATEGORIES } from "@/lib/templates";
import { serializePlan } from "@/lib/feature-gate";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let featuredBusinesses: Array<{
    id: string;
    slug: string;
    businessName: string;
    tagline: string | null;
    category: string;
    city: string;
    state: string | null;
    coverImageUrl: string | null;
    logoUrl: string | null;
    templateId: string;
    isVerified: boolean;
    isFeatured: boolean;
  }> = [];

  let plans: ReturnType<typeof serializePlan>[] = [];

  try {
    const [bizRows, planRows] = await Promise.all([
      prisma.business.findMany({
        where: { status: "PUBLISHED" },
        orderBy: [{ isFeatured: "desc" }, { viewCount: "desc" }],
        take: 6,
        select: {
          id: true,
          slug: true,
          businessName: true,
          tagline: true,
          category: true,
          city: true,
          state: true,
          coverImageUrl: true,
          logoUrl: true,
          templateId: true,
          isVerified: true,
          isFeatured: true,
        },
      }),
      prisma.plan.findMany({
        where: { isActive: true },
        orderBy: { tierLevel: "asc" },
      }),
    ]);
    featuredBusinesses = bizRows;
    plans = planRows.map(serializePlan);
  } catch {
    // Graceful fallback before initial DB push/seed
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="brand-gradient text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-24 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3.5 py-1 text-xs font-semibold text-amber-200">
              <Sparkles className="h-3.5 w-3.5" />
              Directory + Instant Website Portfolio Builder
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Launch Your SEO Business Portfolio Website Without Hiring an Agency
            </h1>
            <p className="mt-5 text-lg text-slate-200 leading-relaxed">
              Get discovered like Justdial and Google Business Profile—plus
              publish a full, mobile-ready portfolio website with curated
              templates, direct contact visibility, and floating Call &amp;
              WhatsApp buttons.
            </p>

            {/* Quick Search Bar */}
            <form
              action="/directory"
              method="GET"
              className="mt-8 flex flex-col sm:flex-row gap-3 rounded-2xl bg-white p-2.5 shadow-xl"
            >
              <div className="flex flex-1 items-center gap-2.5 px-3">
                <Search className="h-5 w-5 text-slate-400 shrink-0" />
                <input
                  type="text"
                  name="q"
                  placeholder="Search businesses, services, or categories..."
                  className="w-full py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-2 px-3 border-t sm:border-t-0 sm:border-l border-slate-200 pt-2 sm:pt-0">
                <MapPin className="h-4 w-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  name="city"
                  placeholder="City (e.g. Kochi)"
                  className="w-full sm:w-36 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-[#122048] px-6 py-3 text-sm font-semibold text-white hover:bg-[#192B5B] transition shrink-0"
              >
                Search Directory
              </button>
            </form>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 font-semibold text-[#122048] hover:bg-slate-100 transition"
              >
                Create Free Portfolio
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/directory"
                className="inline-flex items-center gap-2 text-slate-200 hover:text-white font-medium"
              >
                Browse All Listings
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF2FA] text-[#122048]">
              <Globe className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-[#122048]">
              SEO-Structured to Rank
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Every published portfolio includes dynamic OpenGraph metadata,
              Schema.org LocalBusiness JSON-LD, and automatic sitemap indexing.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF2FA] text-[#122048]">
              <Sparkles className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-[#122048]">
              Preview Any Theme Before Upgrading
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Test premium website templates, galleries, and contact widgets in
              live preview mode—upgrade only when you are ready to publish.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF2FA] text-[#122048]">
              <PhoneCall className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-[#122048]">
              Instant Call &amp; WhatsApp Leads
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Paid plans unlock full public contact details and floating fixed
              Call &amp; WhatsApp buttons so customers reach you in one tap.
            </p>
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <h2 className="text-xl font-bold text-[#122048] mb-4">
          Browse by Category
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {BUSINESS_CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/directory?category=${encodeURIComponent(cat)}`}
              className="rounded-full bg-white border border-slate-200 px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:border-[#122048] hover:text-[#122048] transition"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Portfolios */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-[#122048]">
              Featured Business Portfolios
            </h2>
            <p className="text-sm text-slate-600">
              Explore live websites built and published on BizFolio
            </p>
          </div>
          <Link
            href="/directory"
            className="text-sm font-semibold text-[#122048] hover:underline inline-flex items-center gap-1"
          >
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {featuredBusinesses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredBusinesses.map((biz) => (
              <Link
                key={biz.id}
                href={`/b/${biz.slug}`}
                className="group rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-md hover:border-[#122048]/40 transition flex flex-col"
              >
                <div className="h-40 bg-[#122048]/10 relative overflow-hidden">
                  {biz.coverImageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={biz.coverImageUrl}
                      alt={biz.businessName}
                      className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-[#122048] text-white/80 text-xl font-bold">
                      {biz.businessName.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  {biz.isFeatured && (
                    <span className="absolute top-3 left-3 rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-bold text-[#122048]">
                      Featured
                    </span>
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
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
                  <h3 className="mt-2 text-lg font-bold text-slate-900 group-hover:text-[#122048]">
                    {biz.businessName}
                  </h3>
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
                      Visit Website &rarr;
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center text-slate-600">
            No published businesses yet.{" "}
            <Link href="/register" className="font-semibold text-[#122048] underline">
              Be the first to publish!
            </Link>
          </div>
        )}
      </section>

      {/* Plans Preview Section */}
      {plans.length > 0 && (
        <section className="bg-white border-t border-slate-200 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-3xl font-bold text-[#122048]">
                Simple, Transparent Plans
              </h2>
              <p className="mt-2 text-slate-600">
                Start free, preview every premium template and contact widget,
                and upgrade when you&apos;re ready to publish.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  className={`rounded-2xl p-6 border flex flex-col ${
                    plan.tierLevel === 2
                      ? "border-[#122048] bg-[#122048] text-white shadow-xl"
                      : "border-slate-200 bg-slate-50 text-slate-900"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold">{plan.name}</h3>
                    {plan.tierLevel === 2 && (
                      <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-xs font-bold text-[#122048]">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-1 text-sm ${
                      plan.tierLevel === 2 ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {plan.tagline}
                  </p>
                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold">
                      {plan.priceMonthly === 0
                        ? "Free"
                        : `₹${plan.priceMonthly}`}
                    </span>
                    {plan.priceMonthly > 0 && (
                      <span
                        className={`text-sm ${
                          plan.tierLevel === 2
                            ? "text-slate-300"
                            : "text-slate-500"
                        }`}
                      >
                        /month
                      </span>
                    )}
                  </div>
                  <ul className="mt-6 space-y-2.5 text-sm flex-1">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <ShieldCheck
                          className={`h-4 w-4 mt-0.5 shrink-0 ${
                            plan.tierLevel === 2
                              ? "text-amber-300"
                              : "text-[#122048]"
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/register"
                    className={`mt-6 rounded-xl px-4 py-2.5 text-center text-sm font-semibold transition ${
                      plan.tierLevel === 2
                        ? "bg-white text-[#122048] hover:bg-slate-100"
                        : "bg-[#122048] text-white hover:bg-[#192B5B]"
                    }`}
                  >
                    Get Started
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
