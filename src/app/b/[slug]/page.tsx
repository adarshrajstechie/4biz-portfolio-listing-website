import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import {
  evaluatePublishGate,
  parseJsonArray,
  serializePlan,
} from "@/lib/feature-gate";
import { PortfolioRenderer } from "@/components/portfolio/PortfolioRenderer";
import type {
  BusinessDTO,
  BusinessGalleryItem,
  BusinessServiceItem,
  BusinessStatus,
  BusinessTestimonialItem,
  TemplateId,
} from "@/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const biz = await prisma.business.findUnique({ where: { slug } });
  if (!biz || biz.status === "SUSPENDED") {
    return { title: "Business Portfolio Not Found" };
  }

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const title =
    biz.seoTitle || `${biz.businessName} | ${biz.category} in ${biz.city}`;
  const description = biz.seoDescription || biz.description.slice(0, 155);

  return {
    title,
    description,
    keywords: biz.seoKeywords?.split(",").map((k) => k.trim()) || [
      biz.businessName,
      biz.category,
      biz.city,
    ],
    alternates: {
      canonical: `${baseUrl}/b/${biz.slug}`,
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: `${baseUrl}/b/${biz.slug}`,
      images: biz.coverImageUrl ? [{ url: biz.coverImageUrl }] : undefined,
    },
  };
}

export default async function BusinessPortfolioPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string }>;
}) {
  const { slug } = await params;
  const query = await searchParams;
  const wantPreview = query.preview === "true";

  const biz = await prisma.business.findUnique({
    where: { slug },
    include: { owner: { include: { plan: true } } },
  });

  if (!biz) {
    notFound();
  }

  const session = await getSessionUser();
  const isOwnerOrAdmin =
    session && (session.id === biz.ownerId || session.role === "SUPER_ADMIN");

  if (biz.status !== "PUBLISHED" && !(wantPreview && isOwnerOrAdmin)) {
    notFound();
  }

  if (biz.status === "PUBLISHED" && !wantPreview) {
    // Non-blocking view increment
    prisma.business
      .update({
        where: { id: biz.id },
        data: { viewCount: { increment: 1 } },
      })
      .catch(() => {});
  }

  const services = parseJsonArray<BusinessServiceItem>(biz.servicesJson);
  const gallery = parseJsonArray<BusinessGalleryItem>(biz.galleryJson);
  const testimonials = parseJsonArray<BusinessTestimonialItem>(
    biz.testimonialsJson
  );

  const ownerPlan = biz.owner.plan ? serializePlan(biz.owner.plan) : null;
  const gate = evaluatePublishGate(
    ownerPlan,
    {
      templateId: biz.templateId,
      showContactDetails: biz.showContactDetails,
      enableFloatingCall: biz.enableFloatingCall,
      enableFloatingWhatsapp: biz.enableFloatingWhatsapp,
      galleryCount: gallery.length,
      testimonialsCount: testimonials.length,
    },
    biz.owner.role === "SUPER_ADMIN"
  );

  const dto: BusinessDTO = {
    id: biz.id,
    ownerId: biz.ownerId,
    slug: biz.slug,
    businessName: biz.businessName,
    tagline: biz.tagline,
    category: biz.category,
    description: biz.description,
    logoUrl: biz.logoUrl,
    coverImageUrl: biz.coverImageUrl,
    city: biz.city,
    state: biz.state,
    country: biz.country,
    address: biz.address,
    postalCode: biz.postalCode,
    businessHours: biz.businessHours,
    contactEmail: biz.contactEmail,
    contactPhone: biz.contactPhone,
    whatsappNumber: biz.whatsappNumber,
    websiteUrl: biz.websiteUrl,
    templateId: biz.templateId as TemplateId,
    accentColor: biz.accentColor,
    showContactDetails: biz.showContactDetails,
    enableFloatingCall: biz.enableFloatingCall,
    enableFloatingWhatsapp: biz.enableFloatingWhatsapp,
    services,
    gallery,
    testimonials,
    seoTitle: biz.seoTitle,
    seoDescription: biz.seoDescription,
    seoKeywords: biz.seoKeywords,
    status: biz.status as BusinessStatus,
    isFeatured: biz.isFeatured,
    isVerified: biz.isVerified,
    viewCount: biz.viewCount,
    createdAt: biz.createdAt.toISOString(),
    updatedAt: biz.updatedAt.toISOString(),
  };

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: biz.businessName,
    description: biz.seoDescription || biz.description,
    url: `${baseUrl}/b/${biz.slug}`,
    image: biz.coverImageUrl || biz.logoUrl || undefined,
    ...(biz.showContactDetails && biz.contactPhone
      ? { telephone: biz.contactPhone }
      : {}),
    ...(biz.showContactDetails && biz.contactEmail
      ? { email: biz.contactEmail }
      : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: biz.showContactDetails ? biz.address || undefined : undefined,
      addressLocality: biz.city,
      addressRegion: biz.state || undefined,
      postalCode: biz.showContactDetails ? biz.postalCode || undefined : undefined,
      addressCountry: biz.country,
    },
    ...(biz.showContactDetails && biz.businessHours
      ? { openingHours: biz.businessHours }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PortfolioRenderer
        business={dto}
        isPreview={Boolean(wantPreview && isOwnerOrAdmin)}
        blockedReasons={gate.blockedReasons}
      />
    </>
  );
}
