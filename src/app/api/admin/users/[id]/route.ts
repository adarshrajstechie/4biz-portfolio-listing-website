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

    if (typeof body.isActive === "boolean") data.isActive = body.isActive;
    if (typeof body.emailVerified === "boolean")
      data.emailVerified = body.emailVerified;
    if (body.planId !== undefined) data.planId = body.planId || null;
    if (body.profileName) data.profileName = String(body.profileName).trim();
    if (body.phone) data.phone = String(body.phone).trim();
    if (body.role === "CUSTOMER" || body.role === "SUPER_ADMIN") {
      data.role = body.role;
    }

    const updated = await prisma.user.update({
      where: { id },
      data,
    });

    return NextResponse.json({
      message: "User updated by Super Admin.",
      user: updated,
    });
  } catch (error) {
    console.error("Admin update user error:", error);
    return NextResponse.json(
      { error: "Failed to update user." },
      { status: 500 }
    );
  }
}
