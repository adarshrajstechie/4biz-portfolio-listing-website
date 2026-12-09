"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  Building2,
  Menu,
  X,
  ShieldCheck,
  LayoutDashboard,
  LogOut,
  User as UserIcon,
} from "lucide-react";
import type { SessionUser } from "@/types";

export function Navbar({ initialUser }: { initialUser: SessionUser | null }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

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

  const navLinks = [
    { href: "/directory", label: "Explore Directory" },
    { href: "/pricing", label: "Plans & Pricing" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#122048] text-white shadow-sm transition-transform group-hover:scale-105">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-[#122048]">
              BizFolio
            </span>
            <span className="hidden sm:block text-[11px] font-medium text-slate-500 -mt-1">
              Business Directory &amp; Web Portfolios
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
                pathname === item.href
                  ? "text-[#122048] font-semibold"
                  : "text-slate-600 hover:text-[#122048]"
              }`}
            >
              {item.label}
            </Link>
          ))}

          {initialUser ? (
            <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
              {initialUser.role === "SUPER_ADMIN" && (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 border border-amber-200 hover:bg-amber-100"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Super Admin
                </Link>
              )}
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#122048] px-3.5 py-2 text-sm font-semibold text-white hover:bg-[#192B5B] transition"
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>
              <Link
                href="/dashboard/profile"
                className="flex items-center gap-2 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                {initialUser.profilePhoto ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={initialUser.profilePhoto}
                    alt={initialUser.profileName}
                    className="h-6 w-6 rounded-full object-cover"
                  />
                ) : (
                  <UserIcon className="h-4 w-4 text-[#122048]" />
                )}
                <span className="max-w-[100px] truncate">
                  {initialUser.profileName}
                </span>
              </Link>
              <button
                onClick={handleLogout}
                disabled={loggingOut}
                title="Sign out"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-red-600 transition"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
              <Link
                href="/login"
                className="text-sm font-semibold text-[#122048] hover:underline"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-[#122048] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#192B5B] transition"
              >
                List Your Business
              </Link>
            </div>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden rounded-lg p-2 text-[#122048] hover:bg-slate-100"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              {item.label}
            </Link>
          ))}
          {initialUser ? (
            <div className="pt-2 border-t border-slate-200 space-y-2">
              {initialUser.role === "SUPER_ADMIN" && (
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-800"
                >
                  Super Admin Control Center
                </Link>
              )}
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg bg-[#122048] px-3 py-2 text-center text-sm font-semibold text-white"
              >
                Dashboard ({initialUser.profileName})
              </Link>
              <button
                onClick={handleLogout}
                className="w-full rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="pt-2 border-t border-slate-200 flex flex-col gap-2">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-[#122048] px-3 py-2 text-center text-sm font-semibold text-[#122048]"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-[#122048] px-3 py-2 text-center text-sm font-semibold text-white"
              >
                List Your Business Free
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
