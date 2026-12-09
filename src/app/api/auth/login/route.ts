import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { checkAndSyncEnvSuperAdmin } from "@/lib/auth";
import { issueEmailOtp } from "@/lib/otp";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const identifier = String(body.identifier || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!identifier || !password) {
      return NextResponse.json(
        { error: "Email/username and password are required." },
        { status: 400 }
      );
    }

    // Check .env Super Admin credentials first so .env updates always take effect
    let user = await checkAndSyncEnvSuperAdmin(identifier, password);

    if (!user) {
      const found = await prisma.user.findFirst({
        where: {
          OR: [{ email: identifier }, { username: identifier }],
        },
      });

      if (!found) {
        return NextResponse.json(
          { error: "Invalid credentials." },
          { status: 401 }
        );
      }

      const passwordMatches = await bcrypt.compare(password, found.passwordHash);
      if (!passwordMatches) {
        return NextResponse.json(
          { error: "Invalid credentials." },
          { status: 401 }
        );
      }

      user = found;
    }

    if (!user.isActive) {
      return NextResponse.json(
        { error: "Your account has been suspended. Please contact support." },
        { status: 403 }
      );
    }

    const purpose = user.emailVerified ? "LOGIN" : "REGISTRATION";
    const otpResult = await issueEmailOtp({
      email: user.email,
      purpose,
      userId: user.id,
    });

    return NextResponse.json({
      requiresOtp: true,
      purpose,
      email: user.email,
      message:
        purpose === "LOGIN"
          ? "Password verified. Enter the two-step login OTP sent to your email."
          : "Your email is not verified yet. Enter the registration OTP sent to your email.",
      deliveredVia: otpResult.deliveredVia,
      devOtpPreview: otpResult.devOtpPreview,
    });
  } catch (error) {
    console.error("Login step 1 error:", error);
    return NextResponse.json(
      { error: "Login failed. Please try again." },
      { status: 500 }
    );
  }
}
