import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { serializePlan } from "@/lib/feature-gate";

export async function GET() {
  const user = await getSessionUser();
  if (!user || user.role !== "SUPER_ADMIN") {
    return NextResponse.json({ error: "Forbidden: Super Admin access required." }, { status: 403 });
  }

  try {
    const [users, plans, businesses, subscriptions] = await Promise.all([
      prisma.user.findMany({
        include: { plan: true, _count: { select: { businesses: true } } },
        orderBy: { createdAt: "desc" },
      }),
      prisma.plan.findMany({
        orderBy: { tierLevel: "asc" },
      }),
      prisma.business.findMany({
        include: {
          owner: {
            select: {
              id: true,
              profileName: true,
              email: true,
              username: true,
              plan: { select: { name: true, tierLevel: true } },
            },
          },
        },
        orderBy: { updatedAt: "desc" },
      }),
      prisma.subscription.findMany({
        where: { status: "ACTIVE" },
        select: { amountPaid: true },
      }),
    ]);

    const totalRevenue = subscriptions.reduce((sum, s) => sum + s.amountPaid, 0);

    return NextResponse.json({
      stats: {
        totalUsers: users.length,
        verifiedUsers: users.filter((u) => u.emailVerified).length,
        totalBusinesses: businesses.length,
        publishedBusinesses: businesses.filter((b) => b.status === "PUBLISHED").length,
        activePaidSubscriptions: subscriptions.filter((s) => s.amountPaid > 0).length,
        totalRevenue,
      },
      users: users.map((u) => ({
        id: u.id,
        email: u.email,
        username: u.username,
        profileName: u.profileName,
        phone: u.phone,
        city: u.city,
        role: u.role,
        emailVerified: u.emailVerified,
        isActive: u.isActive,
        planId: u.planId,
        planName: u.plan?.name ?? "None",
        businessCount: u._count.businesses,
        createdAt: u.createdAt,
      })),
      plans: plans.map(serializePlan),
      businesses,
    });
  } catch (error) {
    console.error("Admin overview error:", error);
    return NextResponse.json(
      { error: "Failed to load admin overview." },
      { status: 500 }
    );
  }
}
