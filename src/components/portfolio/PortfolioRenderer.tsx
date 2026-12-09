import React from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Clock,
  CheckCircle2,
  Star,
  Sparkles,
  Lock,
  ArrowUpRight,
  Building2,
} from "lucide-react";
import type { BusinessDTO } from "@/types";
import { FloatingContactButtons } from "@/components/FloatingContactButtons";

interface PortfolioRendererProps {
  business: BusinessDTO;
  isPreview?: boolean;
  blockedReasons?: string[];
}

export function PortfolioRenderer({
  business,
  isPreview = false,
  blockedReasons = [],
}: PortfolioRendererProps) {
  const tpl = business.templateId || "classic-directory";

  const showContact = business.showContactDetails;
  const showGallery = business.gallery.length > 0;
  const showTestimonials = business.testimonials.length > 0;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Preview Mode Banner */}
      {isPreview && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-3 text-amber-900">
          <div className="mx-auto max-w-6xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm">
            <div className="flex items-start gap-2">
              <Sparkles className="h-4 w-4 mt-0.5 text-amber-700 shrink-0" />
              <div>
                <span className="font-semibold">Portfolio Preview Mode:</span>{" "}
                You are previewing the{" "}
                <span className="font-semibold">{tpl}</span> template.
                {blockedReasons.length > 0 && (
                  <span className="ml-1 text-amber-800">
                    ({blockedReasons.length} feature
                    {blockedReasons.length > 1 ? "s" : ""} require a plan
                    upgrade before publishing.)
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/dashboard/business"
                className="rounded-md border border-amber-300 bg-white px-3 py-1 text-xs font-semibold text-amber-900 hover:bg-amber-100"
              >
                Back to Editor
              </Link>
              {blockedReasons.length > 0 && (
                <Link
                  href="/dashboard/billing"
                  className="rounded-md bg-[#122048] px-3 py-1 text-xs font-semibold text-white hover:bg-[#192B5B]"
                >
                  Upgrade to Publish
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TEMPLATE 4: EXECUTIVE LUXE */}
      {tpl === "executive-luxe" && (
        <article>
          {/* Hero */}
          <section className="relative bg-[#122048] text-white overflow-hidden">
            {business.coverImageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={business.coverImageUrl}
                alt={business.businessName}
                className="absolute inset-0 h-full w-full object-cover opacity-25"
              />
            )}
            <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-center gap-8">
                {business.logoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={business.logoUrl}
                    alt={business.businessName}
                    className="h-24 w-24 rounded-2xl border-2 border-amber-300/60 object-cover shadow-xl bg-white"
                  />
                ) : (
                  <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-2 border-amber-300/50 bg-white/10">
                    <Building2 className="h-10 w-10 text-amber-300" />
                  </div>
                )}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2.5 mb-3">
                    <span className="rounded-full bg-amber-400/20 border border-amber-300/40 px-3 py-1 text-xs font-semibold text-amber-200">
                      {business.category}
                    </span>
                    {business.isVerified && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3 py-1 text-xs font-semibold text-emerald-200">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Verified Business
                      </span>
                    )}
                  </div>
                  <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
                    {business.businessName}
                  </h1>
                  {business.tagline && (
                    <p className="mt-3 text-lg text-slate-200 max-w-2xl">
                      {business.tagline}
                    </p>
                  )}
                  <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-300">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-amber-300" />
                      {business.city}
                      {business.state ? `, ${business.state}` : ""},{" "}
                      {business.country}
                    </span>
                    {showContact && business.businessHours && (
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-amber-300" />
                        {business.businessHours}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Main Body */}
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-6">
                <h2 className="text-2xl font-bold text-[#122048]">
                  About {business.businessName}
                </h2>
                <p className="text-slate-700 leading-relaxed whitespace-pre-line text-base">
                  {business.description}
                </p>
              </div>
              <ContactSidebar business={business} showContact={showContact} />
            </section>

            {business.services.length > 0 && (
              <ServicesSection business={business} variant="luxe" />
            )}
            {showGallery && <GallerySection business={business} />}
            {showTestimonials && <TestimonialsSection business={business} />}
          </div>
        </article>
      )}

      {/* TEMPLATE 2: MODERN SHOWCASE */}
      {tpl === "modern-showcase" && (
        <article>
          <section className="bg-white border-b border-slate-200">
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="rounded-full bg-[#EEF2FA] px-3 py-1 text-xs font-semibold text-[#122048]">
                    {business.category}
                  </span>
                  {business.isVerified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Verified
                    </span>
                  )}
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#122048] tracking-tight">
                  {business.businessName}
                </h1>
                {business.tagline && (
                  <p className="mt-3 text-lg text-slate-600">
                    {business.tagline}
                  </p>
                )}
                <p className="mt-4 text-slate-700 leading-relaxed">
                  {business.description}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#122048]" />
                    {business.city}
                    {business.state ? `, ${business.state}` : ""}
                  </span>
                </div>
              </div>
              <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-slate-100 aspect-[16/10]">
                {business.coverImageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={business.coverImageUrl}
                    alt={business.businessName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#122048]/5 text-[#122048]">
                    <Building2 className="h-16 w-16 opacity-30" />
                  </div>
                )}
              </div>
            </div>
          </section>

          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
            {business.services.length > 0 && (
              <ServicesSection business={business} variant="modern" />
            )}
            {showGallery && <GallerySection business={business} />}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                {showTestimonials && (
                  <TestimonialsSection business={business} />
                )}
              </div>
              <ContactSidebar business={business} showContact={showContact} />
            </div>
          </div>
        </article>
      )}

      {/* TEMPLATE 3: STUDIO MINIMAL */}
      {tpl === "studio-minimal" && (
        <article className="bg-white">
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 space-y-14">
            <header className="border-b border-slate-200 pb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-[#122048]">
                {business.category} &bull; {business.city}
              </p>
              <h1 className="mt-3 text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">
                {business.businessName}
              </h1>
              {business.tagline && (
                <p className="mt-3 text-xl text-slate-500">
                  {business.tagline}
                </p>
              )}
            </header>

            {business.coverImageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={business.coverImageUrl}
                alt={business.businessName}
                className="w-full max-h-[420px] object-cover rounded-2xl border border-slate-200"
              />
            )}

            <section className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="md:col-span-2">
                <h2 className="text-xl font-bold text-[#122048] mb-3">
                  Overview
                </h2>
                <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                  {business.description}
                </p>
              </div>
              <ContactSidebar business={business} showContact={showContact} />
            </section>

            {business.services.length > 0 && (
              <ServicesSection business={business} variant="modern" />
            )}
            {showGallery && <GallerySection business={business} />}
            {showTestimonials && <TestimonialsSection business={business} />}
          </div>
        </article>
      )}

      {/* TEMPLATE 1: CLASSIC DIRECTORY (DEFAULT / FREE) */}
      {tpl === "classic-directory" && (
        <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
          <header className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              {business.logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={business.logoUrl}
                  alt={business.businessName}
                  className="h-20 w-20 rounded-xl object-cover border border-slate-200"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-[#122048] text-white shrink-0">
                  <Building2 className="h-9 w-9" />
                </div>
              )}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="rounded-md bg-[#EEF2FA] px-2.5 py-0.5 text-xs font-semibold text-[#122048]">
                    {business.category}
                  </span>
                  {business.isVerified && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Verified Listing
                    </span>
                  )}
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#122048]">
                  {business.businessName}
                </h1>
                {business.tagline && (
                  <p className="mt-1 text-sm sm:text-base text-slate-600">
                    {business.tagline}
                  </p>
                )}
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-slate-500">
                  <MapPin className="h-4 w-4 text-[#122048]" />
                  {business.city}
                  {business.state ? `, ${business.state}` : ""},{" "}
                  {business.country}
                </p>
              </div>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <section className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
                <h2 className="text-lg font-bold text-[#122048] mb-3">
                  About Business
                </h2>
                <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                  {business.description}
                </p>
              </section>

              {business.services.length > 0 && (
                <ServicesSection business={business} variant="classic" />
              )}
            </div>

            <div>
              <ContactSidebar business={business} showContact={showContact} />
            </div>
          </div>
        </article>
      )}

      {/* Floating Fixed Call & WhatsApp Buttons */}
      <FloatingContactButtons
        enableCall={business.enableFloatingCall}
        enableWhatsapp={business.enableFloatingWhatsapp}
        phone={business.contactPhone}
        whatsappNumber={business.whatsappNumber}
        businessName={business.businessName}
      />
    </div>
  );
}

function ContactSidebar({
  business,
  showContact,
}: {
  business: BusinessDTO;
  showContact: boolean;
}) {
  return (
    <aside className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm h-fit space-y-4">
      <h3 className="text-lg font-bold text-[#122048]">Contact &amp; Location</h3>
      {showContact ? (
        <ul className="space-y-3 text-sm text-slate-700">
          {business.contactPhone && (
            <li className="flex items-start gap-2.5">
              <Phone className="h-4 w-4 mt-0.5 text-[#122048] shrink-0" />
              <a
                href={`tel:${business.contactPhone}`}
                className="hover:text-[#122048] font-medium"
              >
                {business.contactPhone}
              </a>
            </li>
          )}
          {business.contactEmail && (
            <li className="flex items-start gap-2.5">
              <Mail className="h-4 w-4 mt-0.5 text-[#122048] shrink-0" />
              <a
                href={`mailto:${business.contactEmail}`}
                className="hover:text-[#122048] break-all"
              >
                {business.contactEmail}
              </a>
            </li>
          )}
          {(business.address || business.city) && (
            <li className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 mt-0.5 text-[#122048] shrink-0" />
              <span>
                {[
                  business.address,
                  business.city,
                  business.state,
                  business.postalCode,
                  business.country,
                ]
                  .filter(Boolean)
                  .join(", ")}
              </span>
            </li>
          )}
          {business.businessHours && (
            <li className="flex items-start gap-2.5">
              <Clock className="h-4 w-4 mt-0.5 text-[#122048] shrink-0" />
              <span>{business.businessHours}</span>
            </li>
          )}
          {business.websiteUrl && (
            <li className="flex items-start gap-2.5">
              <Globe className="h-4 w-4 mt-0.5 text-[#122048] shrink-0" />
              <a
                href={business.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#122048] font-medium hover:underline break-all"
              >
                Visit Website
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
          )}
        </ul>
      ) : (
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-600 space-y-2">
          <div className="flex items-center gap-2 font-semibold text-[#122048]">
            <Lock className="h-4 w-4" />
            Direct Contact Hidden on Basic Plan
          </div>
          <p>
            Location: {business.city}
            {business.state ? `, ${business.state}` : ""}
          </p>
          <p className="text-slate-500">
            Business owners on Growth Pro or Enterprise Elite unlock full phone,
            email, address, and WhatsApp visibility.
          </p>
        </div>
      )}
    </aside>
  );
}

function ServicesSection({
  business,
  variant,
}: {
  business: BusinessDTO;
  variant: "classic" | "modern" | "luxe";
}) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-[#122048]">
        Services &amp; Offerings
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {business.services.map((srv, idx) => (
          <div
            key={idx}
            className={`rounded-2xl p-5 border transition ${
              variant === "luxe"
                ? "bg-white border-slate-200 shadow-sm hover:border-[#122048]/40"
                : "bg-white border-slate-200 shadow-sm"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-bold text-[#122048]">{srv.title}</h3>
              {srv.price && (
                <span className="shrink-0 rounded-md bg-[#EEF2FA] px-2 py-0.5 text-xs font-semibold text-[#122048]">
                  {srv.price}
                </span>
              )}
            </div>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {srv.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function GallerySection({ business }: { business: BusinessDTO }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-[#122048]">Portfolio Gallery</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {business.gallery.map((item, idx) => (
          <figure
            key={idx}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.url}
              alt={item.caption || business.businessName}
              className="h-52 w-full object-cover"
            />
            {item.caption && (
              <figcaption className="px-4 py-2.5 text-xs font-medium text-slate-600">
                {item.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </section>
  );
}

function TestimonialsSection({ business }: { business: BusinessDTO }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-[#122048]">Client Testimonials</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {business.testimonials.map((t, idx) => (
          <blockquote
            key={idx}
            className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-3"
          >
            <div className="flex items-center gap-1 text-amber-500">
              {Array.from({ length: Math.max(1, Math.min(5, t.rating || 5)) }).map(
                (_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                )
              )}
            </div>
            <p className="text-sm text-slate-700 italic leading-relaxed">
              &ldquo;{t.quote}&rdquo;
            </p>
            <footer className="text-xs font-semibold text-[#122048]">
              {t.author}
              {t.role ? (
                <span className="font-normal text-slate-500"> — {t.role}</span>
              ) : null}
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
