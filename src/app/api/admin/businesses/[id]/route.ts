import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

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

    if (
      body.status === "PUBLISHED" ||
      body.status === "DRAFT" ||
      body.status === "SUSPENDED"
    ) {
      data.status = body.status;
    }
    if (typeof body.isFeatured === "boolean") data.isFeatured = body.isFeatured;
    if (typeof body.isVerified === "boolean") data.isVerified = body.isVerified;

    const updated = await prisma.business.update({
      where: { id },
      data,
    });

    return NextResponse.json({
      message: "Business listing updated by Super Admin.",
      business: updated,
    });
  } catch (error) {
    console.error("Admin update business error:", error);
    return NextResponse.json(
      { error: "Failed to update business listing." },
      { status: 500 }
    );
  }
}
