import type { TemplateId } from "@/types";

export interface PortfolioTemplateMeta {
  id: TemplateId;
  name: string;
  badge: string;
  minTierLevel: number;
  tierLabel: string;
  description: string;
  highlights: string[];
  previewAccent: string;
}

export const PORTFOLIO_TEMPLATES: PortfolioTemplateMeta[] = [
  {
    id: "classic-directory",
    name: "Classic Directory",
    badge: "Free Starter",
    minTierLevel: 0,
    tierLabel: "Basic (Free)",
    description:
      "Clean Justdial & Google Business style profile layout with structured business overview, services, and local SEO indexing.",
    highlights: [
      "Fast-loading directory card header",
      "Services & pricing list",
      "SEO Schema.org LocalBusiness markup",
    ],
    previewAccent: "#122048",
  },
  {
    id: "modern-showcase",
    name: "Modern Showcase",
    badge: "Growth Pro",
    minTierLevel: 1,
    tierLabel: "Growth Pro (Tier 1)",
    description:
      "Full-width agency-grade website layout with split hero banner, service cards, project gallery, testimonials, and contact block.",
    highlights: [
      "Split hero with cover imagery",
      "Photo gallery & client testimonials",
      "Full public contact & hours section",
    ],
    previewAccent: "#192B5B",
  },
  {
    id: "studio-minimal",
    name: "Studio Minimal",
    badge: "Growth Pro",
    minTierLevel: 1,
    tierLabel: "Growth Pro (Tier 1)",
    description:
      "Editorial-inspired minimalist portfolio designed for studios, consultants, and boutique brands.",
    highlights: [
      "High-contrast editorial typography",
      "Curated portfolio grid",
      "Direct inquiry & business hours card",
    ],
    previewAccent: "#223A78",
  },
  {
    id: "executive-luxe",
    name: "Executive Luxe",
    badge: "Enterprise Elite",
    minTierLevel: 2,
    tierLabel: "Enterprise Elite (Tier 2)",
    description:
      "Flagship corporate website theme featuring #122048 navy & gold aesthetics, rich trust metrics, and floating Call & WhatsApp buttons.",
    highlights: [
      "Luxury #122048 & gold hero presentation",
      "Floating fixed Call & WhatsApp buttons",
      "Priority SEO & featured trust badges",
    ],
    previewAccent: "#122048",
  },
];

export const BUSINESS_CATEGORIES = [
  "Architecture & Interiors",
  "IT & Software Services",
  "Food & Agriculture",
  "Healthcare & Clinics",
  "Legal & Financial Consulting",
  "Real Estate & Construction",
  "Education & Training",
  "Retail & E-Commerce",
  "Hospitality & Travel",
  "Manufacturing & Industrial",
  "Marketing & Creative Agency",
  "Home & Local Services",
] as const;

export function getTemplateMeta(templateId: string): PortfolioTemplateMeta {
  return (
    PORTFOLIO_TEMPLATES.find((t) => t.id === templateId) ||
    PORTFOLIO_TEMPLATES[0]
  );
}
