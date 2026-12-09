import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { evaluatePublishGate, parseJsonArray } from "@/lib/feature-gate";
import type {
  BusinessGalleryItem,
  BusinessServiceItem,
  BusinessTestimonialItem,
} from "@/types";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const business = await prisma.business.findUnique({ where: { id } });

  if (!business) {
    return NextResponse.json({ error: "Business not found" }, { status: 404 });
  }

  if (business.ownerId !== user.id && user.role !== "SUPER_ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  return NextResponse.json({ business });
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const existing = await prisma.business.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Business not found" }, { status: 404 });
  }

  if (existing.ownerId !== user.id && user.role !== "SUPER_ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = await req.json();

    const services: BusinessServiceItem[] = Array.isArray(body.services)
      ? body.services
      : parseJsonArray<BusinessServiceItem>(existing.servicesJson);
    const gallery: BusinessGalleryItem[] = Array.isArray(body.gallery)
      ? body.gallery
      : parseJsonArray<BusinessGalleryItem>(existing.galleryJson);
    const testimonials: BusinessTestimonialItem[] = Array.isArray(
      body.testimonials
    )
      ? body.testimonials
      : parseJsonArray<BusinessTestimonialItem>(existing.testimonialsJson);

    const templateId = String(body.templateId ?? existing.templateId);
    const showContactDetails =
      body.showContactDetails !== undefined
        ? Boolean(body.showContactDetails)
        : existing.showContactDetails;
    const enableFloatingCall =
      body.enableFloatingCall !== undefined
        ? Boolean(body.enableFloatingCall)
        : existing.enableFloatingCall;
    const enableFloatingWhatsapp =
      body.enableFloatingWhatsapp !== undefined
        ? Boolean(body.enableFloatingWhatsapp)
        : existing.enableFloatingWhatsapp;

    const desiredStatus =
      body.status === "PUBLISHED"
        ? "PUBLISHED"
        : body.status === "DRAFT"
        ? "DRAFT"
        : existing.status;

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

    const updated = await prisma.business.update({
      where: { id },
      data: {
        businessName: body.businessName
          ? String(body.businessName).trim()
          : existing.businessName,
        tagline:
          body.tagline !== undefined
            ? body.tagline
              ? String(body.tagline).trim()
              : null
            : existing.tagline,
        category: body.category
          ? String(body.category).trim()
          : existing.category,
        description: body.description
          ? String(body.description).trim()
          : existing.description,
        logoUrl:
          body.logoUrl !== undefined
            ? body.logoUrl
              ? String(body.logoUrl).trim()
              : null
            : existing.logoUrl,
        coverImageUrl:
          body.coverImageUrl !== undefined
            ? body.coverImageUrl
              ? String(body.coverImageUrl).trim()
              : null
            : existing.coverImageUrl,
        city: body.city ? String(body.city).trim() : existing.city,
        state:
          body.state !== undefined
            ? body.state
              ? String(body.state).trim()
              : null
            : existing.state,
        country: body.country
          ? String(body.country).trim()
          : existing.country,
        address:
          body.address !== undefined
            ? body.address
              ? String(body.address).trim()
              : null
            : existing.address,
        postalCode:
          body.postalCode !== undefined
            ? body.postalCode
              ? String(body.postalCode).trim()
              : null
            : existing.postalCode,
        businessHours:
          body.businessHours !== undefined
            ? body.businessHours
              ? String(body.businessHours).trim()
              : null
            : existing.businessHours,
        contactEmail:
          body.contactEmail !== undefined
            ? body.contactEmail
              ? String(body.contactEmail).trim()
              : null
            : existing.contactEmail,
        contactPhone:
          body.contactPhone !== undefined
            ? body.contactPhone
              ? String(body.contactPhone).trim()
              : null
            : existing.contactPhone,
        whatsappNumber:
          body.whatsappNumber !== undefined
            ? body.whatsappNumber
              ? String(body.whatsappNumber).trim()
              : null
            : existing.whatsappNumber,
        websiteUrl:
          body.websiteUrl !== undefined
            ? body.websiteUrl
              ? String(body.websiteUrl).trim()
              : null
            : existing.websiteUrl,
        templateId,
        accentColor: body.accentColor
          ? String(body.accentColor)
          : existing.accentColor,
        showContactDetails,
        enableFloatingCall,
        enableFloatingWhatsapp,
        servicesJson: JSON.stringify(services),
        galleryJson: JSON.stringify(gallery),
        testimonialsJson: JSON.stringify(testimonials),
        seoTitle:
          body.seoTitle !== undefined
            ? body.seoTitle
              ? String(body.seoTitle).trim()
              : null
            : existing.seoTitle,
        seoDescription:
          body.seoDescription !== undefined
            ? body.seoDescription
              ? String(body.seoDescription).trim()
              : null
            : existing.seoDescription,
        seoKeywords:
          body.seoKeywords !== undefined
            ? body.seoKeywords
              ? String(body.seoKeywords).trim()
              : null
            : existing.seoKeywords,
        status: desiredStatus,
      },
    });

    return NextResponse.json({
      message:
        desiredStatus === "PUBLISHED"
          ? "Business portfolio updated & published!"
          : "Draft saved. Preview mode shows all selected features.",
      business: updated,
    });
  } catch (error) {
    console.error("PATCH business error:", error);
    return NextResponse.json(
      { error: "Failed to update business portfolio." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const existing = await prisma.business.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Business not found" }, { status: 404 });
  }

  if (existing.ownerId !== user.id && user.role !== "SUPER_ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  await prisma.business.delete({ where: { id } });
  return NextResponse.json({ message: "Business portfolio deleted." });
}
