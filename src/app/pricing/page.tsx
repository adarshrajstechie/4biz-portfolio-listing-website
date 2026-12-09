import React from "react";
import Link from "next/link";
import { Check, X, Sparkles } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { serializePlan } from "@/lib/feature-gate";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Plans & Pricing",
  description:
    "Compare Basic (Free), Growth Pro, and Enterprise Elite plans on BizFolio. Preview premium templates anytime and upgrade to publish.",
};

export default async function PricingPage() {
  const planRows = await prisma.plan.findMany({
    where: { isActive: true },
    orderBy: { tierLevel: "asc" },
  });
  const plans = planRows.map(serializePlan);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
      <div className="text-center max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FA] px-3.5 py-1 text-xs font-semibold text-[#122048]">
          <Sparkles className="h-3.5 w-3.5" />
          Preview Everything Free, Pay Only to Publish Premium
        </span>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#122048]">
          Choose the Plan That Fits Your Business
        </h1>
        <p className="mt-3 text-slate-600">
          Every account starts with Basic (Free) and lets you preview Growth Pro
          and Enterprise Elite templates, contact displays, and floating
          Call/WhatsApp buttons before upgrading.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`rounded-2xl p-7 border flex flex-col ${
              plan.tierLevel === 2
                ? "border-[#122048] bg-[#122048] text-white shadow-2xl"
                : "border-slate-200 bg-white text-slate-900 shadow-sm"
            }`}
          >
            <h2 className="text-2xl font-bold">{plan.name}</h2>
            <p
              className={`mt-1 text-sm ${
                plan.tierLevel === 2 ? "text-slate-300" : "text-slate-600"
              }`}
            >
              {plan.description}
            </p>

            <div className="mt-6 flex items-baseline gap-1.5">
              <span className="text-4xl font-extrabold">
                {plan.priceMonthly === 0 ? "Free" : `₹${plan.priceMonthly}`}
              </span>
              {plan.priceMonthly > 0 && (
                <span
                  className={`text-sm ${
                    plan.tierLevel === 2 ? "text-slate-300" : "text-slate-500"
                  }`}
                >
                  /month
                </span>
              )}
            </div>

            <div className="mt-6 space-y-3 text-sm flex-1">
              <FeatureRow
                included
                dark={plan.tierLevel === 2}
                label={`Up to ${plan.maxListings} business portfolio${
                  plan.maxListings > 1 ? "s" : ""
                }`}
              />
              <FeatureRow
                included={plan.allowContactDisplay}
                dark={plan.tierLevel === 2}
                label="Public Contact Details (Phone, Email, Address)"
              />
              <FeatureRow
                included={plan.allowPremiumTemplates}
                dark={plan.tierLevel === 2}
                label={`Templates: ${plan.allowedTemplates.join(", ")}`}
              />
              <FeatureRow
                included={plan.allowGallery}
                dark={plan.tierLevel === 2}
                label="Portfolio Photo Gallery"
              />
              <FeatureRow
                included={plan.allowTestimonials}
                dark={plan.tierLevel === 2}
                label="Client Testimonials"
              />
              <FeatureRow
                included={plan.allowFloatingButtons}
                dark={plan.tierLevel === 2}
                label="Floating Fixed Call & WhatsApp Buttons"
              />
            </div>

            <Link
              href="/dashboard/billing"
              className={`mt-8 rounded-xl px-4 py-3 text-center text-sm font-semibold transition ${
                plan.tierLevel === 2
                  ? "bg-amber-400 text-[#122048] hover:bg-amber-300"
                  : "bg-[#122048] text-white hover:bg-[#192B5B]"
              }`}
            >
              {plan.priceMonthly === 0 ? "Start Free" : `Choose ${plan.name}`}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeatureRow({
  included,
  dark,
  label,
}: {
  included: boolean;
  dark: boolean;
  label: string;
}) {
  return (
    <div className="flex items-start gap-2.5">
      {included ? (
        <Check
          className={`h-4 w-4 mt-0.5 shrink-0 ${
            dark ? "text-amber-300" : "text-emerald-600"
          }`}
        />
      ) : (
        <X
          className={`h-4 w-4 mt-0.5 shrink-0 ${
            dark ? "text-slate-500" : "text-slate-300"
          }`}
        />
      )}
      <span
        className={
          included
            ? ""
            : dark
            ? "text-slate-400 line-through"
            : "text-slate-400"
        }
      >
        {label}
      </span>
    </div>
  );
}
