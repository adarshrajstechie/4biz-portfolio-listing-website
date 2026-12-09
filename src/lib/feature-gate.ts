import type { Plan } from "@prisma/client";
import type { PlanDTO, TemplateId } from "@/types";
import { getTemplateMeta } from "@/lib/templates";

export function parseJsonArray<T>(raw: string | null | undefined, fallback: T[] = []): T[] {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
}

export function serializePlan(plan: Plan): PlanDTO {
  return {
    id: plan.id,
    slug: plan.slug,
    name: plan.name,
    tagline: plan.tagline,
    description: plan.description,
    tierLevel: plan.tierLevel,
    priceMonthly: plan.priceMonthly,
    priceYearly: plan.priceYearly,
    currency: plan.currency,
    maxListings: plan.maxListings,
    allowContactDisplay: plan.allowContactDisplay,
    allowFloatingButtons: plan.allowFloatingButtons,
    allowPremiumTemplates: plan.allowPremiumTemplates,
    allowGallery: plan.allowGallery,
    allowTestimonials: plan.allowTestimonials,
    allowedTemplates: parseJsonArray<TemplateId>(plan.allowedTemplates, ["classic-directory"]),
    features: parseJsonArray<string>(plan.featuresJson, []),
    isActive: plan.isActive,
  };
}

export interface FeatureGateInput {
  templateId: string;
  showContactDetails: boolean;
  enableFloatingCall: boolean;
  enableFloatingWhatsapp: boolean;
  galleryCount: number;
  testimonialsCount: number;
}

export interface FeatureGateResult {
  canPublish: boolean;
  blockedReasons: string[];
  requiredTierLevel: number;
}

export function evaluatePublishGate(
  plan: PlanDTO | null | undefined,
  input: FeatureGateInput,
  isSuperAdmin = false
): FeatureGateResult {
  if (isSuperAdmin) {
    return { canPublish: true, blockedReasons: [], requiredTierLevel: 0 };
  }

  const tierLevel = plan?.tierLevel ?? 0;
  const allowedTemplates = plan?.allowedTemplates ?? ["classic-directory"];
  const blockedReasons: string[] = [];
  let requiredTierLevel = tierLevel;

  const tplMeta = getTemplateMeta(input.templateId);
  if (!allowedTemplates.includes(input.templateId as TemplateId) && tierLevel < tplMeta.minTierLevel) {
    blockedReasons.push(
      `The "${tplMeta.name}" template requires the ${tplMeta.tierLabel} plan (you can preview it, but upgrading is required to publish).`
    );
    requiredTierLevel = Math.max(requiredTierLevel, tplMeta.minTierLevel);
  }

  if (input.showContactDetails && !(plan?.allowContactDisplay ?? false)) {
    blockedReasons.push(
      "Displaying public contact details (phone, email, address, hours) requires Growth Pro or Enterprise Elite."
    );
    requiredTierLevel = Math.max(requiredTierLevel, 1);
  }

  if (
    (input.enableFloatingCall || input.enableFloatingWhatsapp) &&
    !(plan?.allowFloatingButtons ?? false)
  ) {
    blockedReasons.push(
      "Floating fixed Call & WhatsApp buttons require the Enterprise Elite plan."
    );
    requiredTierLevel = Math.max(requiredTierLevel, 2);
  }

  if (input.galleryCount > 0 && !(plan?.allowGallery ?? false)) {
    blockedReasons.push(
      "Publishing a project photo gallery requires Growth Pro or Enterprise Elite."
    );
    requiredTierLevel = Math.max(requiredTierLevel, 1);
  }

  if (input.testimonialsCount > 0 && !(plan?.allowTestimonials ?? false)) {
    blockedReasons.push(
      "Publishing client testimonials requires Growth Pro or Enterprise Elite."
    );
    requiredTierLevel = Math.max(requiredTierLevel, 1);
  }

  return {
    canPublish: blockedReasons.length === 0,
    blockedReasons,
    requiredTierLevel,
  };
}
