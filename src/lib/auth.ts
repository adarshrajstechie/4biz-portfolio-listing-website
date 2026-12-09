import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { serializePlan } from "@/lib/feature-gate";
import type { SessionUser, UserRole } from "@/types";

export const SESSION_COOKIE_NAME = "bizfolio_session";

function getJwtSecret(): Uint8Array {
  const secret =
    process.env.JWT_SECRET ||
    "bizfolio-fallback-dev-secret-change-in-env-immediately";
  return new TextEncoder().encode(secret);
}

export interface JwtPayloadData {
  userId: string;
  role: UserRole;
  email: string;
}

export async function signSessionToken(payload: JwtPayloadData): Promise<string> {
  return new SignJWT({
    userId: payload.userId,
    role: payload.role,
    email: payload.email,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getJwtSecret());
}

export async function verifySessionToken(
  token: string
): Promise<JwtPayloadData | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    if (!payload.userId || !payload.role || !payload.email) return null;
    return {
      userId: String(payload.userId),
      role: payload.role as UserRole,
      email: String(payload.email),
    };
  } catch {
    return null;
  }
}

export async function setSessionCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  const decoded = await verifySessionToken(token);
  if (!decoded) return null;

  const user = await prisma.user.findUnique({
    where: { id: decoded.userId },
    include: { plan: true },
  });

  if (!user || !user.isActive) return null;

  return {
    id: user.id,
    email: user.email,
    username: user.username,
    profileName: user.profileName,
    phone: user.phone,
    profilePhoto: user.profilePhoto,
    bio: user.bio,
    city: user.city,
    companyRole: user.companyRole,
    role: user.role as UserRole,
    emailVerified: user.emailVerified,
    isActive: user.isActive,
    plan: user.plan ? serializePlan(user.plan) : null,
  };
}

/**
 * Checks if login credentials match the .env-configured Super Admin.
 * If they match, upserts the Super Admin user in Prisma so .env edits take effect immediately.
 */
export async function checkAndSyncEnvSuperAdmin(
  identifier: string,
  password: string
) {
  const envEmail = process.env.SUPER_ADMIN_EMAIL?.trim().toLowerCase();
  const envPassword = process.env.SUPER_ADMIN_PASSWORD;
  if (!envEmail || !envPassword) return null;

  const cleanIdentifier = identifier.trim().toLowerCase();
  const isEmailMatch = cleanIdentifier === envEmail;
  const isUsernameMatch = cleanIdentifier === "superadmin";

  if ((!isEmailMatch && !isUsernameMatch) || password !== envPassword) {
    return null;
  }

  const elitePlan = await prisma.plan.findFirst({
    orderBy: { tierLevel: "desc" },
  });

  const passwordHash = await bcrypt.hash(envPassword, 10);
  const adminName = process.env.SUPER_ADMIN_NAME || "Platform Super Admin";
  const adminPhone = process.env.SUPER_ADMIN_PHONE || "+91 9876543210";

  const existingByEmail = await prisma.user.findUnique({
    where: { email: envEmail },
  });

  if (existingByEmail) {
    return prisma.user.update({
      where: { id: existingByEmail.id },
      data: {
        profileName: adminName,
        phone: adminPhone,
        passwordHash,
        role: "SUPER_ADMIN",
        emailVerified: true,
        isActive: true,
        planId: existingByEmail.planId ?? elitePlan?.id ?? null,
      },
    });
  }

  return prisma.user.create({
    data: {
      email: envEmail,
      username: `superadmin_${Date.now().toString().slice(-4)}`,
      profileName: adminName,
      phone: adminPhone,
      passwordHash,
      role: "SUPER_ADMIN",
      emailVerified: true,
      isActive: true,
      planId: elitePlan?.id ?? null,
      bio: "Platform Super Administrator",
    },
  });
}
