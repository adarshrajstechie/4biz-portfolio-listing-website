import Link from "next/link";
import { Building2, ShieldCheck, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0a132c] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-white/10">
          <div className="md:col-span-2 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#122048] border border-white/15 text-white">
                <Building2 className="h-5 w-5 text-amber-300" />
              </div>
              <span className="text-lg font-extrabold tracking-tight text-white">
                4BIZ<span className="text-sky-400">.PORTFOLIO</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              The all-in-one business profile directory and instant portfolio website publisher.
              Built for search visibility, verified business trust, and effortless lead conversion.
            </p>
            <div className="flex items-center gap-4 pt-1 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                OTP Verified Accounts
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-4 w-4 text-sky-400" />
                SEO Structured Pages
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Platform
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/directory" className="hover:text-white transition-colors">
                  Business Directory
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors">
                  Plans &amp; Pricing
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white transition-colors">
                  Portfolio Studio
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Account &amp; Admin
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/register" className="hover:text-white transition-colors">
                  Register Business
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white transition-colors">
                  Customer Login (OTP)
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white transition-colors">
                  Super Admin Console
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} 4BIZ Portfolio Listing Platform. All rights reserved.</p>
          <p>Powered by Next.js App Router &amp; Prisma ORM</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
