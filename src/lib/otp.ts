import crypto from "crypto";
import bcrypt from "bcryptjs";
import nodemailer from "nodemailer";
import { prisma } from "@/lib/prisma";
import type { OtpPurpose } from "@/types";

const OTP_EXPIRY_MINUTES = 10;
const MAX_OTP_ATTEMPTS = 5;

export async function issueEmailOtp(params: {
  email: string;
  purpose: OtpPurpose;
  userId?: string;
}): Promise<{ deliveredVia: "smtp" | "dev-preview"; devOtpPreview?: string }> {
  const normalizedEmail = params.email.trim().toLowerCase();
  const code = String(crypto.randomInt(100000, 1000000));
  const codeHash = await bcrypt.hash(code, 8);
  const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);

  // Invalidate previous unused OTPs for this email + purpose
  await prisma.otpCode.updateMany({
    where: {
      email: normalizedEmail,
      purpose: params.purpose,
      used: false,
    },
    data: { used: true },
  });

  await prisma.otpCode.create({
    data: {
      userId: params.userId ?? null,
      email: normalizedEmail,
      purpose: params.purpose,
      codeHash,
      expiresAt,
    },
  });

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (smtpHost && smtpUser && smtpPass) {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const subject =
      params.purpose === "REGISTRATION"
        ? "Verify your BizFolio account - OTP Code"
        : "Your BizFolio Two-Step Login OTP";

    await transporter.sendMail({
      from: process.env.SMTP_FROM || "BizFolio Security <no-reply@bizfolio.com>",
      to: normalizedEmail,
      subject,
      text: `Your BizFolio verification code is: ${code}. It expires in ${OTP_EXPIRY_MINUTES} minutes.`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px;">
          <h2 style="color: #122048; margin: 0 0 12px;">BizFolio Verification</h2>
          <p style="color: #334155; font-size: 15px;">Use the 6-digit code below to complete your ${
            params.purpose === "REGISTRATION" ? "account registration" : "two-step login"
          }:</p>
          <div style="background: #EEF2FA; color: #122048; font-size: 28px; font-weight: bold; letter-spacing: 6px; text-align: center; padding: 16px; border-radius: 8px; margin: 20px 0;">
            ${code}
          </div>
          <p style="color: #64748b; font-size: 13px;">This code expires in ${OTP_EXPIRY_MINUTES} minutes. If you did not request this, you can safely ignore this email.</p>
        </div>
      `,
    });

    return { deliveredVia: "smtp" };
  }

  console.info(
    `[BizFolio OTP][${params.purpose}] ${normalizedEmail} => ${code} (expires in ${OTP_EXPIRY_MINUTES}m)`
  );

  const allowDevPreview =
    process.env.ENABLE_DEV_OTP_PREVIEW === "true" ||
    process.env.NODE_ENV !== "production";

  return {
    deliveredVia: "dev-preview",
    devOtpPreview: allowDevPreview ? code : undefined,
  };
}

export async function verifyEmailOtp(params: {
  email: string;
  purpose: OtpPurpose;
  code: string;
}): Promise<{ valid: boolean; error?: string; userId?: string | null }> {
  const normalizedEmail = params.email.trim().toLowerCase();
  const cleanCode = params.code.trim();

  const record = await prisma.otpCode.findFirst({
    where: {
      email: normalizedEmail,
      purpose: params.purpose,
      used: false,
    },
    orderBy: { createdAt: "desc" },
  });

  if (!record) {
    return { valid: false, error: "No active OTP found. Please request a new code." };
  }

  if (record.expiresAt < new Date()) {
    await prisma.otpCode.update({
      where: { id: record.id },
      data: { used: true },
    });
    return { valid: false, error: "OTP has expired. Please request a new code." };
  }

  if (record.attempts >= MAX_OTP_ATTEMPTS) {
    await prisma.otpCode.update({
      where: { id: record.id },
      data: { used: true },
    });
    return {
      valid: false,
      error: "Too many failed attempts. Please request a new OTP.",
    };
  }

  const isMatch = await bcrypt.compare(cleanCode, record.codeHash);
  if (!isMatch) {
    await prisma.otpCode.update({
      where: { id: record.id },
      data: { attempts: { increment: 1 } },
    });
    return { valid: false, error: "Invalid OTP code. Please check and try again." };
  }

  await prisma.otpCode.update({
    where: { id: record.id },
    data: { used: true },
  });

  return { valid: true, userId: record.userId };
}
