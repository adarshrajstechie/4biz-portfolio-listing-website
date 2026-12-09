"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Eye,
  Globe,
  Loader2,
  Lock,
  Plus,
  Save,
  Trash2,
  Sparkles,
  AlertTriangle,
} from "lucide-react";
import { BUSINESS_CATEGORIES, PORTFOLIO_TEMPLATES } from "@/lib/templates";
import { parseJsonArray } from "@/lib/feature-gate";
import type {
  BusinessGalleryItem,
  BusinessServiceItem,
  BusinessTestimonialItem,
  SessionUser,
  TemplateId,
} from "@/types";

function BusinessBuilderContent() {
  const searchParams = useSearchParams();
  const editId = searchParams.get("id");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [businessId, setBusinessId] = useState<string | null>(editId);
  const [slug, setSlug] = useState<string>("");

  const [error, setError] = useState("");
  const [blockedReasons, setBlockedReasons] = useState<string[]>([]);
  const [message, setMessage] = useState("");

  // Form fields
  const [businessName, setBusinessName] = useState("");
  const [tagline, setTagline] = useState("");
  const [category, setCategory] = useState<string>(BUSINESS_CATEGORIES[0]);
  const [description, setDescription] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [country, setCountry] = useState("India");
  const [address, setAddress] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [businessHours, setBusinessHours] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");

  const [templateId, setTemplateId] = useState<TemplateId>("classic-directory");
  const [showContactDetails, setShowContactDetails] = useState(false);
  const [enableFloatingCall, setEnableFloatingCall] = useState(false);
  const [enableFloatingWhatsapp, setEnableFloatingWhatsapp] = useState(false);

  const [services, setServices] = useState<BusinessServiceItem[]>([]);
  const [gallery, setGallery] = useState<BusinessGalleryItem[]>([]);
  const [testimonials, setTestimonials] = useState<BusinessTestimonialItem[]>([]);

  const [seoTitle, setSeoTitle] = useState("");
  const [seoDescription, setSeoDescription] = useState("");
  const [seoKeywords, setSeoKeywords] = useState("");

  useEffect(() => {
    async function init() {
      try {
        const meRes = await fetch("/api/auth/me");
        const meData = await meRes.json();
        setUser(meData.user || null);

        if (editId) {
          const bRes = await fetch(`/api/businesses/${editId}`);
          if (bRes.ok) {
            const { business } = await bRes.json();
            populateForm(business);
          }
        } else {
          const listRes = await fetch("/api/businesses?mine=true");
          if (listRes.ok) {
            const { businesses } = await listRes.json();
            if (businesses && businesses.length > 0 && !editId) {
              // Keep blank for new creation unless ?id= is passed
            }
          }
        }
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [editId]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function populateForm(b: any) {
    setBusinessId(b.id);
    setSlug(b.slug);
    setBusinessName(b.businessName || "");
    setTagline(b.tagline || "");
    setCategory(b.category || BUSINESS_CATEGORIES[0]);
    setDescription(b.description || "");
    setLogoUrl(b.logoUrl || "");
    setCoverImageUrl(b.coverImageUrl || "");
    setCity(b.city || "");
    setStateName(b.state || "");
    setCountry(b.country || "India");
    setAddress(b.address || "");
    setPostalCode(b.postalCode || "");
    setBusinessHours(b.businessHours || "");
    setContactEmail(b.contactEmail || "");
    setContactPhone(b.contactPhone || "");
    setWhatsappNumber(b.whatsappNumber || "");
    setWebsiteUrl(b.websiteUrl || "");
    setTemplateId((b.templateId || "classic-directory") as TemplateId);
    setShowContactDetails(Boolean(b.showContactDetails));
    setEnableFloatingCall(Boolean(b.enableFloatingCall));
    setEnableFloatingWhatsapp(Boolean(b.enableFloatingWhatsapp));
    setServices(parseJsonArray<BusinessServiceItem>(b.servicesJson));
    setGallery(parseJsonArray<BusinessGalleryItem>(b.galleryJson));
    setTestimonials(
      parseJsonArray<BusinessTestimonialItem>(b.testimonialsJson)
    );
    setSeoTitle(b.seoTitle || "");
    setSeoDescription(b.seoDescription || "");
    setSeoKeywords(b.seoKeywords || "");
  }

  async function savePortfolio(targetStatus: "DRAFT" | "PUBLISHED", openPreview = false) {
    setSaving(true);
    setError("");
    setBlockedReasons([]);
    setMessage("");

    const payload = {
      businessName,
      tagline,
      category,
      description,
      logoUrl,
      coverImageUrl,
      city,
      state: stateName,
      country,
      address,
      postalCode,
      businessHours,
      contactEmail,
      contactPhone,
      whatsappNumber,
      websiteUrl,
      templateId,
      showContactDetails,
      enableFloatingCall,
      enableFloatingWhatsapp,
      services,
      gallery,
      testimonials,
      seoTitle,
      seoDescription,
      seoKeywords,
      status: targetStatus,
    };

    try {
      const url = businessId
        ? `/api/businesses/${businessId}`
        : "/api/businesses";
      const method = businessId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Could not save portfolio.");
        if (Array.isArray(data.blockedReasons)) {
          setBlockedReasons(data.blockedReasons);
        }
        return;
      }

      if (data.business) {
        setBusinessId(data.business.id);
        setSlug(data.business.slug);
      }
      setMessage(data.message);

      if (openPreview && data.business?.slug) {
        window.open(`/b/${data.business.slug}?preview=true`, "_blank");
      }
    } catch {
      setError("Network error while saving portfolio.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-[#122048]" />
      </div>
    );
  }

  const userTier = user?.role === "SUPER_ADMIN" ? 99 : user?.plan?.tierLevel ?? 0;
  const allowContact =
    user?.role === "SUPER_ADMIN" || Boolean(user?.plan?.allowContactDisplay);
  const allowFloating =
    user?.role === "SUPER_ADMIN" || Boolean(user?.plan?.allowFloatingButtons);
  const allowGallery =
    user?.role === "SUPER_ADMIN" || Boolean(user?.plan?.allowGallery);
  const allowTestimonials =
    user?.role === "SUPER_ADMIN" || Boolean(user?.plan?.allowTestimonials);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#122048] hover:underline mb-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#122048]">
            Business Portfolio Website Builder
          </h1>
          <p className="text-sm text-slate-600">
            Active Plan:{" "}
            <span className="font-semibold text-[#122048]">
              {user?.plan?.name || "Basic (Free)"}
            </span>{" "}
            &bull; Preview any premium feature freely; upgrade to publish.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => savePortfolio("DRAFT", true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#122048] bg-white px-4 py-2.5 text-xs font-semibold text-[#122048] hover:bg-[#EEF2FA] disabled:opacity-60"
          >
            <Eye className="h-4 w-4" />
            Save Draft &amp; Preview
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => savePortfolio("PUBLISHED", false)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#122048] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#192B5B] disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Globe className="h-4 w-4" />
            )}
            Publish Live Portfolio
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-4 text-sm text-red-800 space-y-2">
          <div className="flex items-center gap-2 font-bold">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            {error}
          </div>
          {blockedReasons.length > 0 && (
            <ul className="list-disc pl-5 space-y-1 text-xs">
              {blockedReasons.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          )}
          {blockedReasons.length > 0 && (
            <div className="pt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => savePortfolio("DRAFT", true)}
                className="rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-800 hover:bg-red-100"
              >
                Save as Draft &amp; Preview Instead
              </button>
              <Link
                href="/dashboard/billing"
                className="rounded-lg bg-[#122048] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#192B5B]"
              >
                Upgrade Plan to Publish &rarr;
              </Link>
            </div>
          )}
        </div>
      )}

      {message && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <span>{message}</span>
          {slug && (
            <div className="flex gap-3">
              <Link
                href={`/b/${slug}?preview=true`}
                target="_blank"
                className="font-semibold underline"
              >
                Open Preview
              </Link>
              <Link
                href={`/b/${slug}`}
                target="_blank"
                className="font-semibold underline"
              >
                View Live URL (/b/{slug})
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Section 1: Core Business Info */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4 shadow-sm">
        <h2 className="text-lg font-bold text-[#122048]">
          1. Business Identity &amp; Location
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Business Name *
            </label>
            <input
              type="text"
              required
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="e.g. Malabar Bespoke Interiors"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#122048] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Category *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#122048] focus:outline-none"
            >
              {BUSINESS_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Tagline
          </label>
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            placeholder="Short value proposition shown in the hero banner"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#122048] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Business Description *
          </label>
          <textarea
            rows={4}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your company, expertise, and what sets you apart..."
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#122048] focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              City *
            </label>
            <input
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Kochi"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#122048] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              State
            </label>
            <input
              type="text"
              value={stateName}
              onChange={(e) => setStateName(e.target.value)}
              placeholder="e.g. Kerala"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#122048] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Country
            </label>
            <input
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#122048] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Logo Image URL
            </label>
            <input
              type="text"
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
              placeholder="https://..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#122048] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Cover Banner Image URL
            </label>
            <input
              type="text"
              value={coverImageUrl}
              onChange={(e) => setCoverImageUrl(e.target.value)}
              placeholder="https://..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#122048] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Section 2: Website Portfolio Template Selection */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#122048]">
            2. Choose Portfolio Website Template
          </h2>
          <span className="text-xs text-slate-500">
            Select any theme to preview; paid themes require upgrade to publish
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PORTFOLIO_TEMPLATES.map((tpl) => {
            const isSelected = templateId === tpl.id;
            const isUnlocked = userTier >= tpl.minTierLevel;

            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setTemplateId(tpl.id)}
                className={`text-left rounded-2xl p-5 border transition ${
                  isSelected
                    ? "border-[#122048] bg-[#EEF2FA]/50 ring-2 ring-[#122048]/20"
                    : "border-slate-200 hover:border-slate-300 bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[#122048]">{tpl.name}</span>
                  {isUnlocked ? (
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      Included
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                      <Lock className="h-3 w-3" />
                      Preview Only ({tpl.tierLabel})
                    </span>
                  )}
                </div>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  {tpl.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 3: Contact Details & Floating Call/WhatsApp Gating */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 space-y-5 shadow-sm">
        <h2 className="text-lg font-bold text-[#122048]">
          3. Contact Visibility &amp; Floating Action Buttons
        </h2>

        <div className="space-y-3">
          <label className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 cursor-pointer hover:bg-slate-50">
            <input
              type="checkbox"
              checked={showContactDetails}
              onChange={(e) => setShowContactDetails(e.target.checked)}
              className="mt-1 h-4 w-4 accent-[#122048]"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-slate-900">
                  Display Public Contact Details on Portfolio
                </span>
                {allowContact ? (
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    Unlocked
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                    <Sparkles className="h-3 w-3" />
                    Preview Only (Growth Pro+)
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                Shows phone, email, street address, business hours, and website link.
              </p>
            </div>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 cursor-pointer hover:bg-slate-50">
              <input
                type="checkbox"
                checked={enableFloatingCall}
                onChange={(e) => setEnableFloatingCall(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#122048]"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">
                    Floating Call Button
                  </span>
                  {!allowFloating && (
                    <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                      Enterprise Elite
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  Fixed one-tap phone call button on your website.
                </p>
              </div>
            </label>

            <label className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 cursor-pointer hover:bg-slate-50">
              <input
                type="checkbox"
                checked={enableFloatingWhatsapp}
                onChange={(e) => setEnableFloatingWhatsapp(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#122048]"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">
                    Floating WhatsApp Button
                  </span>
                  {!allowFloating && (
                    <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                      Enterprise Elite
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  Fixed WhatsApp chat button with prefilled inquiry.
                </p>
              </div>
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Contact Phone
            </label>
            <input
              type="tel"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              placeholder="+91 9847011223"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#122048] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              WhatsApp Number (with country code)
            </label>
            <input
              type="tel"
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              placeholder="+919847011223"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#122048] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Contact Email
            </label>
            <input
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="hello@yourbusiness.com"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#122048] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Business Hours
            </label>
            <input
              type="text"
              value={businessHours}
              onChange={(e) => setBusinessHours(e.target.value)}
              placeholder="Mon - Sat: 9:30 AM - 6:30 PM"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#122048] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Street Address
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="42 Marine Drive Avenue"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#122048] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              External Website URL (optional)
            </label>
            <input
              type="url"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
              placeholder="https://..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#122048] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Section 4: Services, Gallery & Testimonials */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 space-y-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#122048]">
            4. Services, Gallery &amp; Testimonials
          </h2>
        </div>

        {/* Services */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-800">Services</h3>
            <button
              type="button"
              onClick={() =>
                setServices([
                  ...services,
                  { title: "", description: "", price: "" },
                ])
              }
              className="inline-flex items-center gap-1 rounded-lg bg-[#EEF2FA] px-3 py-1.5 text-xs font-semibold text-[#122048]"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Service
            </button>
          </div>
          {services.map((srv, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-start rounded-xl border border-slate-200 p-3"
            >
              <input
                type="text"
                placeholder="Service title"
                value={srv.title}
                onChange={(e) => {
                  const next = [...services];
                  next[idx].title = e.target.value;
                  setServices(next);
                }}
                className="sm:col-span-4 rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Price (optional)"
                value={srv.price || ""}
                onChange={(e) => {
                  const next = [...services];
                  next[idx].price = e.target.value;
                  setServices(next);
                }}
                className="sm:col-span-3 rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Short description"
                value={srv.description}
                onChange={(e) => {
                  const next = [...services];
                  next[idx].description = e.target.value;
                  setServices(next);
                }}
                className="sm:col-span-4 rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
              <button
                type="button"
                onClick={() =>
                  setServices(services.filter((_, i) => i !== idx))
                }
                className="sm:col-span-1 p-2 text-red-600 hover:bg-red-50 rounded-lg"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Gallery */}
        <div className="space-y-3 pt-4 border-t border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-slate-800">
                Portfolio Gallery
              </h3>
              {!allowGallery && (
                <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                  Preview Only (Growth Pro+)
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() =>
                setGallery([...gallery, { url: "", caption: "" }])
              }
              className="inline-flex items-center gap-1 rounded-lg bg-[#EEF2FA] px-3 py-1.5 text-xs font-semibold text-[#122048]"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Photo
            </button>
          </div>
          {gallery.map((g, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center rounded-xl border border-slate-200 p-3"
            >
              <input
                type="text"
                placeholder="Image URL (https://...)"
                value={g.url}
                onChange={(e) => {
                  const next = [...gallery];
                  next[idx].url = e.target.value;
                  setGallery(next);
                }}
                className="sm:col-span-6 rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Caption"
                value={g.caption || ""}
                onChange={(e) => {
                  const next = [...gallery];
                  next[idx].caption = e.target.value;
                  setGallery(next);
                }}
                className="sm:col-span-5 rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
              <button
                type="button"
                onClick={() => setGallery(gallery.filter((_, i) => i !== idx))}
                className="sm:col-span-1 p-2 text-red-600 hover:bg-red-50 rounded-lg"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="space-y-3 pt-4 border-t border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-slate-800">
                Client Testimonials
              </h3>
              {!allowTestimonials && (
                <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                  Preview Only (Growth Pro+)
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() =>
                setTestimonials([
                  ...testimonials,
                  { author: "", role: "", quote: "", rating: 5 },
                ])
              }
              className="inline-flex items-center gap-1 rounded-lg bg-[#EEF2FA] px-3 py-1.5 text-xs font-semibold text-[#122048]"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Testimonial
            </button>
          </div>
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center rounded-xl border border-slate-200 p-3"
            >
              <input
                type="text"
                placeholder="Client Name"
                value={t.author}
                onChange={(e) => {
                  const next = [...testimonials];
                  next[idx].author = e.target.value;
                  setTestimonials(next);
                }}
                className="sm:col-span-3 rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Role / Company"
                value={t.role || ""}
                onChange={(e) => {
                  const next = [...testimonials];
                  next[idx].role = e.target.value;
                  setTestimonials(next);
                }}
                className="sm:col-span-3 rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Quote"
                value={t.quote}
                onChange={(e) => {
                  const next = [...testimonials];
                  next[idx].quote = e.target.value;
                  setTestimonials(next);
                }}
                className="sm:col-span-5 rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
              <button
                type="button"
                onClick={() =>
                  setTestimonials(testimonials.filter((_, i) => i !== idx))
                }
                className="sm:col-span-1 p-2 text-red-600 hover:bg-red-50 rounded-lg"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: SEO Optimization */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4 shadow-sm">
        <h2 className="text-lg font-bold text-[#122048]">
          5. Search Engine Optimization (SEO)
        </h2>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            SEO Meta Title
          </label>
          <input
            type="text"
            value={seoTitle}
            onChange={(e) => setSeoTitle(e.target.value)}
            placeholder="e.g. Malabar Bespoke Interiors | Interior Designers in Kochi"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#122048] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            SEO Meta Description
          </label>
          <textarea
            rows={2}
            value={seoDescription}
            onChange={(e) => setSeoDescription(e.target.value)}
            placeholder="150-character summary for Google search snippets..."
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#122048] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            SEO Keywords (comma-separated)
          </label>
          <input
            type="text"
            value={seoKeywords}
            onChange={(e) => setSeoKeywords(e.target.value)}
            placeholder="interior design Kochi, villa architecture Kerala"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#122048] focus:outline-none"
          />
        </div>
      </section>

      <div className="flex flex-wrap justify-end gap-3">
        <button
          type="button"
          disabled={saving}
          onClick={() => savePortfolio("DRAFT", true)}
          className="inline-flex items-center gap-2 rounded-xl border border-[#122048] bg-white px-5 py-3 text-sm font-semibold text-[#122048] hover:bg-[#EEF2FA]"
        >
          <Save className="h-4 w-4" />
          Save Draft &amp; Live Preview
        </button>
        <button
          type="button"
          disabled={saving}
          onClick={() => savePortfolio("PUBLISHED", false)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#122048] px-6 py-3 text-sm font-semibold text-white hover:bg-[#192B5B]"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Globe className="h-4 w-4" />
          )}
          Publish Live Portfolio
        </button>
      </div>
    </div>
  );
}

export default function BusinessBuilderPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-[#122048]" />
        </div>
      }
    >
      <BusinessBuilderContent />
    </Suspense>
  );
}
