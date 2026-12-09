import Link from "next/link";
import {
  Search,
  Globe,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  PhoneCall,
  MessageCircle,
  LayoutTemplate,
  TrendingUp,
  Building2,
  CheckCircle2,
  Star,
  MapPin,
  Layers,
  Zap,
  Award,
} from "lucide-react";

const HERO_BG_IMAGE =
  "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQEH3D-BGuEy6sst_3Tlxzzka9sEJ8LohHUCEGtqYbYcTwzCK1gM-ibV4q4R6TVKryQ6IkykLHQihXlTHU";

const FEATURE_PREVIEW_IMAGE =
  "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRZIw7qMAbT0LQQGbBFIehOljL6pjckPw1NCzpUSbm-hxcEhniogj4WuC_4ojC0U6UWBwsSa-3-cDmNlRA";

const CATEGORIES = [
  { name: "IT & Software Agencies", count: "240+ Listings", slug: "IT & Software" },
  { name: "Clinics & Healthcare", count: "185+ Listings", slug: "Healthcare" },
  { name: "Real Estate & Builders", count: "310+ Listings", slug: "Real Estate" },
  { name: "Restaurants & Cafes", count: "420+ Listings", slug: "Hospitality" },
  { name: "Legal & Financial Firms", count: "150+ Listings", slug: "Consulting" },
  { name: "Retail & Showrooms", count: "290+ Listings", slug: "Retail" },
];

const TEMPLATES = [
  {
    name: "Starter Directory Profile",
    tier: "Basic (Free)",
    badgeColor: "bg-slate-100 text-slate-700 border-slate-200",
    description:
      "Clean, SEO-indexed business profile with logo, service overview, operating hours, and location visibility.",
    highlights: ["Search-indexed business URL", "Core business overview", "Service catalog list"],
  },
  {
    name: "Executive Corporate Suite",
    tier: "Growth Pro",
    badgeColor: "bg-blue-50 text-[#122048] border-blue-200",
    description:
      "Full-width multi-section portfolio website with custom hero banner, gallery showcase, and direct contact details.",
    highlights: ["Published phone & email details", "Photo gallery & portfolio grid", "Priority directory badge"],
  },
  {
    name: "Flagship Conversion Pro",
    tier: "Enterprise Elite",
    badgeColor: "bg-amber-50 text-amber-800 border-amber-200",
    description:
      "High-converting luxury web portfolio equipped with floating Call & WhatsApp buttons, lead capture, and top search rank.",
    highlights: ["Floating Call & WhatsApp bar", "Luxury dark/navy bespoke UI", "Featured homepage spotlight"],
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* HERO SECTION WITH GOOGLE BACKGROUND IMAGE & BRAND OVERLAY */}
      <section className="relative isolate overflow-hidden bg-[#122048] text-white">
        {/* Background Image */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat scale-105 transition-transform duration-1000"
          style={{ backgroundImage: `url("${HERO_BG_IMAGE}")` }}
        />

        {/* Deep Brand Gradient & Vignette Overlays for High Contrast Readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0a132c]/95 via-[#122048]/88 to-[#122048]/72"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0a132c] via-transparent to-[#0a132c]/50"
        />

        {/* Subtle Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 -z-10 h-96 w-96 rounded-full bg-sky-400/15 blur-3xl"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-sky-200 ring-1 ring-white/20 backdrop-blur-md">
                <Sparkles className="h-4 w-4 text-amber-300 shrink-0" />
                <span>Directory Listing + Full Business Website Portfolio in One Platform</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.12] text-white">
                Turn Your Business Listing Into a{" "}
                <span className="bg-gradient-to-r from-sky-300 via-white to-amber-200 bg-clip-text text-transparent">
                  Search-Ranking Website
                </span>
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
                Go beyond static local directories. Choose a professionally engineered template,
                publish an SEO-structured business portfolio in minutes, and convert searchers with
                direct Call &amp; WhatsApp engagement—without hiring an agency.
              </p>

              {/* Hero Search & Discovery Bar */}
              <form
                action="/directory"
                method="GET"
                className="glass-panel rounded-2xl p-2 sm:p-2.5 shadow-2xl max-w-2xl"
              >
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input
                      type="text"
                      name="q"
                      placeholder="Search businesses, services, or categories..."
                      className="w-full rounded-xl bg-white py-3.5 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-400"
                    />
                  </div>
                  <div className="relative sm:w-44">
                    <MapPin className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      name="city"
                      placeholder="City / Location"
                      className="w-full rounded-xl bg-white py-3.5 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-400"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-[#122048] shadow-lg hover:bg-amber-300 transition-all cursor-pointer shrink-0"
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>

              {/* Primary CTA Row */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#122048] shadow-lg hover:bg-slate-100 transition-all"
                >
                  <span>Create Free Business Portfolio</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-6 py-3.5 text-sm font-semibold text-white ring-1 ring-white/25 hover:bg-white/20 backdrop-blur-md transition-all"
                >
                  <span>Compare Plans &amp; Templates</span>
                </Link>
              </div>

              {/* Trust Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/15 max-w-xl">
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-white">100% SEO</div>
                  <div className="text-xs text-slate-300">JSON-LD &amp; Meta Structured</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-sky-300">2-Step OTP</div>
                  <div className="text-xs text-slate-300">Verified Business Owners</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-amber-300">Instant Live</div>
                  <div className="text-xs text-slate-300">Zero Coding Required</div>
                </div>
              </div>
            </div>

            {/* Right Hero Interactive Portfolio Preview Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="glass-panel rounded-3xl p-4 sm:p-5 shadow-2xl">
                  {/* Mock Browser Top Bar */}
                  <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/15">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <div className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-mono text-sky-200 truncate max-w-[210px]">
                      4biz.in/b/apex-architects
                    </div>
                    <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300 border border-emerald-400/30">
                      LIVE SEO
                    </span>
                  </div>

                  {/* Preview Portfolio Card */}
                  <div className="rounded-2xl bg-white text-slate-900 overflow-hidden shadow-xl">
                    <div
                      className="h-36 bg-cover bg-center relative"
                      style={{ backgroundImage: `url("${FEATURE_PREVIEW_IMAGE}")` }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-[#122048]/90 via-[#122048]/35 to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                        <div>
                          <span className="inline-block rounded bg-amber-400 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#122048] mb-1">
                            Enterprise Portfolio
                          </span>
                          <h3 className="text-base font-bold leading-tight">
                            Apex Design &amp; Engineering Studio
                          </h3>
                        </div>
                        <div className="flex items-center gap-1 rounded-lg bg-white/20 backdrop-blur-md px-2 py-1 text-xs font-semibold">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          <span>4.9</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 space-y-3.5">
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Commercial architecture, turnkey interior execution, and sustainable urban
                        workspaces across South India.
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700">
                          Commercial Architecture
                        </span>
                        <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700">
                          Turnkey Interiors
                        </span>
                        <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700">
                          3D BIM Modeling
                        </span>
                      </div>

                      {/* Simulated Floating Action Bar */}
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-700">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          <span>Verified Direct Contact</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-lg bg-[#122048] px-3 py-1.5 text-[11px] font-semibold text-white">
                            <PhoneCall className="h-3 w-3" />
                            Call
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-[11px] font-semibold text-white">
                            <MessageCircle className="h-3 w-3" />
                            WhatsApp
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Badge */}
                <div className="hidden sm:flex animate-float-slow items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-xl border border-slate-100 absolute -bottom-5 -left-5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#122048] text-white">
                    <TrendingUp className="h-5 w-5 text-amber-300" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">Google Search Ready</div>
                    <div className="text-[11px] text-slate-500">Auto Sitemap &amp; Schema Markup</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BROWSE POPULAR CATEGORIES */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#122048]/70">
                Verified Business Directory
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#122048] tracking-tight">
                Explore Businesses by Industry
              </h2>
            </div>
            <Link
              href="/directory"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#122048] hover:text-blue-700 transition-colors"
            >
              <span>Browse All Listed Portfolios</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                href={`/directory?category=${encodeURIComponent(cat.slug)}`}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5 hover:bg-white hover:border-[#122048]/30 hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#122048]/8 text-[#122048] group-hover:bg-[#122048] group-hover:text-white transition-colors">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 group-hover:text-[#122048] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">{cat.count}</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#122048] group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE THIS PLATFORM OVER PLAIN DIRECTORIES */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#122048]/10 px-3.5 py-1 text-xs font-bold text-[#122048]">
              <Layers className="h-3.5 w-3.5" />
              <span>BUILT FOR GROWTH &amp; DISCOVERABILITY</span>
            </span>
            <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold text-[#122048] tracking-tight">
              More Than a Directory Row—Your Complete Digital Presence
            </h2>
            <p className="mt-3 text-slate-600 text-base sm:text-lg">
              Traditional directories bury your brand in plain text. Publish a dedicated,
              template-driven portfolio website that builds immediate customer trust.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200/80 hover:shadow-md transition-shadow">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#122048] text-white mb-5">
                <LayoutTemplate className="h-6 w-6 text-sky-300" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Designer Web Templates</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Switch between clean directory profiles and luxury multi-section website themes with
                live preview before publishing.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200/80 hover:shadow-md transition-shadow">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#122048] text-white mb-5">
                <Globe className="h-6 w-6 text-emerald-300" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Search Engine Engineered</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Dynamic metadata, semantic headings, LocalBusiness structured schema, and automatic
                XML sitemaps help your business rank fast.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200/80 hover:shadow-md transition-shadow">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#122048] text-white mb-5">
                <PhoneCall className="h-6 w-6 text-amber-300" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Floating Call &amp; WhatsApp</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Convert mobile and desktop visitors immediately with persistent floating Call and
                WhatsApp action buttons on paid tiers.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200/80 hover:shadow-md transition-shadow">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#122048] text-white mb-5">
                <ShieldCheck className="h-6 w-6 text-sky-300" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">OTP-Verified Security</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Every business account is protected with email OTP registration verification and
                two-step login authentication.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TEMPLATE TIERS PREVIEW SECTION */}
      <section className="py-16 sm:py-24 bg-white border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#122048]">
                <Award className="h-4 w-4 text-amber-500" />
                <span>Preview Any Template Free</span>
              </span>
              <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-[#122048] tracking-tight">
                Templates Built for Every Business Stage
              </h2>
            </div>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#122048] px-5 py-3 text-sm font-bold text-white hover:bg-[#1e3575] transition-colors shrink-0"
            >
              <span>View Full Plan Comparison</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {TEMPLATES.map((tpl) => (
              <div
                key={tpl.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-7 hover:bg-white hover:border-[#122048]/30 hover:shadow-xl transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold ${tpl.badgeColor}`}
                    >
                      {tpl.tier}
                    </span>
                    <Zap className="h-4 w-4 text-[#122048]/50" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{tpl.name}</h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{tpl.description}</p>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-200/80 pt-5">
                    {tpl.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4">
                  <Link
                    href="/dashboard"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#122048] bg-white px-4 py-2.5 text-sm font-bold text-[#122048] hover:bg-[#122048] hover:text-white transition-colors"
                  >
                    <span>Preview in Studio</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CONVERSION CTA BANNER */}
      <section className="py-16 bg-[#122048] text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.18),transparent_55%)]"
        />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Launch Your Business Portfolio Website?
          </h2>
          <p className="mx-auto max-w-2xl text-slate-200 text-base sm:text-lg">
            Start on the Basic Free plan today, preview premium templates live in your dashboard,
            and upgrade whenever you are ready to publish direct contact &amp; floating action
            buttons.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-7 py-3.5 text-sm font-bold text-[#122048] shadow-lg hover:bg-amber-300 transition-colors"
            >
              <span>Register Business Free</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/directory"
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-7 py-3.5 text-sm font-semibold text-white ring-1 ring-white/25 hover:bg-white/20 transition-colors"
            >
              <span>Explore Live Directory</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
