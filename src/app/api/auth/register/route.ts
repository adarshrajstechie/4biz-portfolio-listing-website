import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { issueEmailOtp } from "@/lib/otp";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const username = String(body.username || "").trim().toLowerCase();
    const profileName = String(body.profileName || "").trim();
    const phone = String(body.phone || "").trim();
    const password = String(body.password || "");
    const profilePhoto = body.profilePhoto ? String(body.profilePhoto).trim() : null;
    const bio = body.bio ? String(body.bio).trim() : null;
    const city = body.city ? String(body.city).trim() : null;
    const companyRole = body.companyRole ? String(body.companyRole).trim() : null;

    if (!email || !username || !profileName || !phone || password.length < 6) {
      return NextResponse.json(
        {
          error:
            "Please provide email, username, profile name, phone number, and a password of at least 6 characters.",
        },
        { status: 400 }
      );
    }

    if (!/^[a-z0-9_.-]{3,30}$/.test(username)) {
      return NextResponse.json(
        {
          error:
            "Username must be 3-30 characters using lowercase letters, numbers, dots, underscores, or hyphens.",
        },
        { status: 400 }
      );
    }

    const existingEmail = await prisma.user.findUnique({ where: { email } });
    if (existingEmail && existingEmail.emailVerified) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const existingUsername = await prisma.user.findUnique({ where: { username } });
    if (
      existingUsername &&
      (!existingEmail || existingUsername.id !== existingEmail.id)
    ) {
      return NextResponse.json(
        { error: "This username is already taken." },
        { status: 409 }
      );
    }

    const basicPlan = await prisma.plan.findFirst({
      where: { tierLevel: 0 },
      orderBy: { priceMonthly: "asc" },
    });

    const passwordHash = await bcrypt.hash(password, 10);

    const user = existingEmail
      ? await prisma.user.update({
          where: { id: existingEmail.id },
          data: {
            username,
            profileName,
            phone,
            profilePhoto,
            bio,
            city,
            companyRole,
            passwordHash,
            planId: existingEmail.planId ?? basicPlan?.id ?? null,
          },
        })
      : await prisma.user.create({
          data: {
            email,
            username,
            profileName,
            phone,
            profilePhoto,
            bio,
            city,
            companyRole,
            passwordHash,
            role: "CUSTOMER",
            emailVerified: false,
            isActive: true,
            planId: basicPlan?.id ?? null,
          },
        });

    const otpResult = await issueEmailOtp({
      email: user.email,
      purpose: "REGISTRATION",
      userId: user.id,
    });

    return NextResponse.json(
      {
        message: "Registration initiated. Enter the 6-digit OTP sent to your email.",
        email: user.email,
        deliveredVia: otpResult.deliveredVia,
        devOtpPreview: otpResult.devOtpPreview,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json(
      { error: "Failed to register account. Please try again." },
      { status: 500 }
    );
  }
}
