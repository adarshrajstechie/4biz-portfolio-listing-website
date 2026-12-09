"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Menu,
  X,
  Building2,
  Sparkles,
  ArrowRight,
  LogOut,
  LayoutDashboard,
  ShieldCheck,
} from "lucide-react";
import type { SessionUser } from "@/types";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/directory", label: "Business Directory" },
  { href: "/pricing", label: "Plans & Pricing" },
  { href: "/dashboard", label: "Portfolio Studio" },
];

export interface NavbarProps {
  initialUser?: SessionUser | null;
}

export function Navbar({ initialUser = null }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#122048] text-white shadow-sm group-hover:bg-[#1e3575] transition-colors">
            <Building2 className="h-5 w-5 text-amber-300" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-extrabold tracking-tight text-[#122048] leading-none">
              4BIZ<span className="text-sky-600">.PORTFOLIO</span>
            </span>
            <span className="text-[10px] font-medium tracking-wider uppercase text-slate-500 mt-0.5">
              Directory &amp; Web Builder
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#122048]/10 text-[#122048]"
                    : "text-slate-600 hover:bg-slate-100 hover:text-[#122048]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          {initialUser?.role === "SUPER_ADMIN" && (
            <Link
              href="/admin"
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                pathname === "/admin"
                  ? "bg-amber-100 text-amber-900"
                  : "text-amber-700 hover:bg-amber-50"
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              Admin
            </Link>
          )}
        </nav>

        {/* Desktop Auth Actions */}
        <div className="hidden md:flex items-center gap-3">
          {initialUser ? (
            <>
              <Link
                href={initialUser.role === "SUPER_ADMIN" ? "/admin" : "/dashboard"}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-3.5 py-2 text-sm font-semibold text-[#122048] hover:bg-slate-200/80 transition-colors"
              >
                <LayoutDashboard className="h-4 w-4" />
                <span className="max-w-[140px] truncate">{initialUser.profileName}</span>
                {initialUser.plan && (
                  <span className="rounded-md bg-[#122048] px-2 py-0.5 text-[10px] font-bold text-amber-300">
                    {initialUser.plan.name}
                  </span>
                )}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-[#122048] transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#122048] px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#1e3575] transition-all"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                <span>List Your Business</span>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Navigation"
          className="inline-flex md:hidden items-center justify-center rounded-xl p-2 text-slate-700 hover:bg-slate-100"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-5 space-y-2 shadow-lg">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-xl px-4 py-2.5 text-sm font-semibold ${
                  active
                    ? "bg-[#122048] text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          {initialUser?.role === "SUPER_ADMIN" && (
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-amber-800 bg-amber-50"
            >
              Super Admin Console
            </Link>
          )}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            {initialUser ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="w-full rounded-xl bg-[#122048] py-2.5 text-center text-sm font-bold text-white"
                >
                  My Dashboard ({initialUser.profileName})
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    handleLogout();
                  }}
                  className="w-full rounded-xl border border-rose-200 py-2.5 text-center text-sm font-semibold text-rose-700"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="w-full rounded-xl border border-slate-200 py-2.5 text-center text-sm font-semibold text-slate-700"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#122048] py-2.5 text-sm font-bold text-white"
                >
                  <span>Create Free Portfolio</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
