import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { serializePlan } from "@/lib/feature-gate";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await getSessionUser();
  if (!admin || admin.role !== "SUPER_ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await context.params;
  try {
    const body = await req.json();
    const data: Record<string, unknown> = {};

    if (body.name) data.name = String(body.name).trim();
    if (body.tagline !== undefined) data.tagline = String(body.tagline).trim();
    if (typeof body.priceMonthly === "number")
      data.priceMonthly = body.priceMonthly;
    if (typeof body.priceYearly === "number")
      data.priceYearly = body.priceYearly;
    if (typeof body.maxListings === "number")
      data.maxListings = body.maxListings;
    if (typeof body.allowContactDisplay === "boolean")
      data.allowContactDisplay = body.allowContactDisplay;
    if (typeof body.allowFloatingButtons === "boolean")
      data.allowFloatingButtons = body.allowFloatingButtons;
    if (typeof body.allowPremiumTemplates === "boolean")
      data.allowPremiumTemplates = body.allowPremiumTemplates;
    if (typeof body.allowGallery === "boolean")
      data.allowGallery = body.allowGallery;
    if (typeof body.allowTestimonials === "boolean")
      data.allowTestimonials = body.allowTestimonials;
    if (typeof body.isActive === "boolean") data.isActive = body.isActive;
    if (Array.isArray(body.allowedTemplates)) {
      data.allowedTemplates = JSON.stringify(body.allowedTemplates);
    }
    if (Array.isArray(body.features)) {
      data.featuresJson = JSON.stringify(body.features);
    }

    const updated = await prisma.plan.update({
      where: { id },
      data,
    });

    return NextResponse.json({
      message: "Plan updated by Super Admin.",
      plan: serializePlan(updated),
    });
  } catch (error) {
    console.error("Admin update plan error:", error);
    return NextResponse.json(
      { error: "Failed to update plan." },
      { status: 500 }
    );
  }
}
