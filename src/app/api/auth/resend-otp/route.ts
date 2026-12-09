import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { issueEmailOtp } from "@/lib/otp";
import type { OtpPurpose } from "@/types";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const purpose: OtpPurpose =
      body.purpose === "REGISTRATION" ? "REGISTRATION" : "LOGIN";

    if (!email) {
      return NextResponse.json(
        { error: "Email is required." },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return NextResponse.json(
        { error: "No account found for this email." },
        { status: 404 }
      );
    }

    const otpResult = await issueEmailOtp({
      email: user.email,
      purpose,
      userId: user.id,
    });

    return NextResponse.json({
      message: "A new 6-digit OTP has been sent to your email.",
      deliveredVia: otpResult.deliveredVia,
      devOtpPreview: otpResult.devOtpPreview,
    });
  } catch (error) {
    console.error("Resend OTP error:", error);
    return NextResponse.json(
      { error: "Failed to resend OTP." },
      { status: 500 }
    );
  }
}
