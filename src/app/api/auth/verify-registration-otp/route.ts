import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyEmailOtp } from "@/lib/otp";
import { setSessionCookie, signSessionToken } from "@/lib/auth";
import type { UserRole } from "@/types";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const code = String(body.code || "").trim();

    if (!email || !code) {
      return NextResponse.json(
        { error: "Email and 6-digit OTP code are required." },
        { status: 400 }
      );
    }

    const verification = await verifyEmailOtp({
      email,
      purpose: "REGISTRATION",
      code,
    });

    if (!verification.valid) {
      return NextResponse.json(
        { error: verification.error || "Invalid OTP" },
        { status: 400 }
      );
    }

    const user = await prisma.user.update({
      where: { email },
      data: { emailVerified: true },
    });

    const token = await signSessionToken({
      userId: user.id,
      role: user.role as UserRole,
      email: user.email,
    });

    await setSessionCookie(token);

    return NextResponse.json({
      message: "Email verified successfully. Welcome to BizFolio!",
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        profileName: user.profileName,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Verify registration OTP error:", error);
    return NextResponse.json(
      { error: "Failed to verify registration OTP." },
      { status: 500 }
    );
  }
}
