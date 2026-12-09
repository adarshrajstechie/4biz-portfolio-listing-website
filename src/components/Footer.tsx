import React from "react";
import Link from "next/link";
import { Building2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#122048] text-slate-200 mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#122048]">
                <Building2 className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold text-white">BizFolio</span>
            </div>
            <p className="mt-3 max-w-md text-sm text-slate-300 leading-relaxed">
              The all-in-one business directory and instant web portfolio
              platform. Publish an SEO-structured business website in minutes
              without hiring an agency.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Platform
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <Link href="/directory" className="hover:text-white transition">
                  Business Directory
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition">
                  Plans &amp; Pricing
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-white transition">
                  Create Portfolio
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white transition">
                  Customer Login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Administration
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <Link href="/dashboard" className="hover:text-white transition">
                  Owner Dashboard
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white transition">
                  Super Admin Console
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="hover:text-white transition">
                  SEO Sitemap
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} BizFolio Platform. All rights reserved.</p>
          <p>Powered by Next.js App Router &amp; Prisma ORM</p>
        </div>
      </div>
    </footer>
  );
}
