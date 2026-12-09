import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { evaluatePublishGate, parseJsonArray } from "@/lib/feature-gate";
import type {
  BusinessGalleryItem,
  BusinessServiceItem,
  BusinessTestimonialItem,
} from "@/types";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const mine = searchParams.get("mine") === "true";
    const q = searchParams.get("q")?.trim() || "";
    const category = searchParams.get("category")?.trim() || "";
    const city = searchParams.get("city")?.trim() || "";

    if (mine) {
      const user = await getSessionUser();
      if (!user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      const list = await prisma.business.findMany({
        where: { ownerId: user.id },
        orderBy: { updatedAt: "desc" },
      });
      return NextResponse.json({ businesses: list });
    }

    const whereClause: Record<string, unknown> = {
      status: "PUBLISHED",
    };

    if (category) {
      whereClause.category = category;
    }
    if (city) {
      whereClause.city = { contains: city, mode: "insensitive" };
    }
    if (q) {
      whereClause.OR = [
        { businessName: { contains: q, mode: "insensitive" } },
        { tagline: { contains: q, mode: "insensitive" } },
        { description: { contains: q, mode: "insensitive" } },
        { category: { contains: q, mode: "insensitive" } },
        { city: { contains: q, mode: "insensitive" } },
      ];
    }

    const businesses = await prisma.business.findMany({
      where: whereClause,
      orderBy: [{ isFeatured: "desc" }, { viewCount: "desc" }, { updatedAt: "desc" }],
      take: 60,
    });

    return NextResponse.json({ businesses });
  } catch (error) {
    console.error("GET businesses error:", error);
    return NextResponse.json(
      { error: "Failed to fetch businesses." },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const businessName = String(body.businessName || "").trim();
    const category = String(body.category || "").trim();
    const description = String(body.description || "").trim();
    const city = String(body.city || "").trim();

    if (!businessName || !category || !description || !city) {
      return NextResponse.json(
        {
          error:
            "Business name, category, description, and city are required.",
        },
        { status: 400 }
      );
    }

    const existingCount = await prisma.business.count({
      where: { ownerId: user.id },
    });
    const maxListings = user.plan?.maxListings ?? 1;

    if (user.role !== "SUPER_ADMIN" && existingCount >= maxListings) {
      return NextResponse.json(
        {
          error: `Your current ${user.plan?.name || "Basic"} plan allows up to ${maxListings} business listing(s). Upgrade your plan to add more.`,
        },
        { status: 403 }
      );
    }

    const desiredStatus =
      body.status === "PUBLISHED" ? "PUBLISHED" : "DRAFT";

    const services: BusinessServiceItem[] = Array.isArray(body.services)
      ? body.services
      : parseJsonArray<BusinessServiceItem>(body.servicesJson);
    const gallery: BusinessGalleryItem[] = Array.isArray(body.gallery)
      ? body.gallery
      : parseJsonArray<BusinessGalleryItem>(body.galleryJson);
    const testimonials: BusinessTestimonialItem[] = Array.isArray(
      body.testimonials
    )
      ? body.testimonials
      : parseJsonArray<BusinessTestimonialItem>(body.testimonialsJson);

    const templateId = String(body.templateId || "classic-directory");
    const showContactDetails = Boolean(body.showContactDetails);
    const enableFloatingCall = Boolean(body.enableFloatingCall);
    const enableFloatingWhatsapp = Boolean(body.enableFloatingWhatsapp);

    // Feature-gate check ONLY when attempting to PUBLISH.
    // Users are explicitly allowed to save as DRAFT and PREVIEW premium features!
    if (desiredStatus === "PUBLISHED") {
      const gate = evaluatePublishGate(
        user.plan,
        {
          templateId,
          showContactDetails,
          enableFloatingCall,
          enableFloatingWhatsapp,
          galleryCount: gallery.length,
          testimonialsCount: testimonials.length,
        },
        user.role === "SUPER_ADMIN"
      );

      if (!gate.canPublish) {
        return NextResponse.json(
          {
            error:
              "Cannot publish with premium features not included in your active plan. Save as Draft to preview, or upgrade your plan to publish.",
            blockedReasons: gate.blockedReasons,
            requiredTierLevel: gate.requiredTierLevel,
          },
          { status: 403 }
        );
      }
    }

    const baseSlug = slugify(body.slug ? String(body.slug) : businessName) || "business";
    let finalSlug = baseSlug;
    const collision = await prisma.business.findUnique({
      where: { slug: finalSlug },
    });
    if (collision) {
      finalSlug = `${baseSlug}-${Math.random().toString(36).slice(2, 6)}`;
    }

    const created = await prisma.business.create({
      data: {
        ownerId: user.id,
        slug: finalSlug,
        businessName,
        tagline: body.tagline ? String(body.tagline).trim() : null,
        category,
        description,
        logoUrl: body.logoUrl ? String(body.logoUrl).trim() : null,
        coverImageUrl: body.coverImageUrl
          ? String(body.coverImageUrl).trim()
          : null,
        city,
        state: body.state ? String(body.state).trim() : null,
        country: body.country ? String(body.country).trim() : "India",
        address: body.address ? String(body.address).trim() : null,
        postalCode: body.postalCode ? String(body.postalCode).trim() : null,
        businessHours: body.businessHours
          ? String(body.businessHours).trim()
          : null,
        contactEmail: body.contactEmail
          ? String(body.contactEmail).trim()
          : null,
        contactPhone: body.contactPhone
          ? String(body.contactPhone).trim()
          : null,
        whatsappNumber: body.whatsappNumber
          ? String(body.whatsappNumber).trim()
          : null,
        websiteUrl: body.websiteUrl ? String(body.websiteUrl).trim() : null,
        templateId,
        accentColor: body.accentColor ? String(body.accentColor) : "#122048",
        showContactDetails,
        enableFloatingCall,
        enableFloatingWhatsapp,
        servicesJson: JSON.stringify(services),
        galleryJson: JSON.stringify(gallery),
        testimonialsJson: JSON.stringify(testimonials),
        seoTitle: body.seoTitle
          ? String(body.seoTitle).trim()
          : `${businessName} | ${category} in ${city}`,
        seoDescription: body.seoDescription
          ? String(body.seoDescription).trim()
          : description.slice(0, 155),
        seoKeywords: body.seoKeywords
          ? String(body.seoKeywords).trim()
          : `${businessName}, ${category}, ${city}`,
        status: desiredStatus,
      },
    });

    return NextResponse.json(
      {
        message:
          desiredStatus === "PUBLISHED"
            ? "Business portfolio published!"
            : "Saved as Draft. You can preview all selected features anytime.",
        business: created,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST business error:", error);
    return NextResponse.json(
      { error: "Failed to save business portfolio." },
      { status: 500 }
    );
  }
}
