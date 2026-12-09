import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ user });
}

export async function PATCH(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const profileName = String(body.profileName ?? user.profileName).trim();
    const phone = String(body.phone ?? user.phone).trim();
    const profilePhoto =
      body.profilePhoto !== undefined
        ? body.profilePhoto
          ? String(body.profilePhoto).trim()
          : null
        : user.profilePhoto;
    const bio =
      body.bio !== undefined
        ? body.bio
          ? String(body.bio).trim()
          : null
        : user.bio;
    const city =
      body.city !== undefined
        ? body.city
          ? String(body.city).trim()
          : null
        : user.city;
    const companyRole =
      body.companyRole !== undefined
        ? body.companyRole
          ? String(body.companyRole).trim()
          : null
        : user.companyRole;

    if (!profileName || !phone) {
      return NextResponse.json(
        { error: "Profile name and phone number are required." },
        { status: 400 }
      );
    }

    const updated = await prisma.user.update({
      where: { id: user.id },
      data: {
        profileName,
        phone,
        profilePhoto,
        bio,
        city,
        companyRole,
      },
    });

    return NextResponse.json({
      message: "Profile updated successfully.",
      user: {
        id: updated.id,
        profileName: updated.profileName,
        phone: updated.phone,
        profilePhoto: updated.profilePhoto,
        bio: updated.bio,
        city: updated.city,
        companyRole: updated.companyRole,
      },
    });
  } catch (error) {
    console.error("Update profile error:", error);
    return NextResponse.json(
      { error: "Failed to update profile." },
      { status: 500 }
    );
  }
}
