import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { serializePlan } from "@/lib/feature-gate";

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const planSlug = String(body.planSlug || "").trim();
    const billingCycle =
      body.billingCycle === "YEARLY" ? "YEARLY" : "MONTHLY";

    const targetPlan = await prisma.plan.findUnique({
      where: { slug: planSlug },
    });

    if (!targetPlan || !targetPlan.isActive) {
      return NextResponse.json(
        { error: "Selected plan not found or inactive." },
        { status: 404 }
      );
    }

    const amountPaid =
      billingCycle === "YEARLY"
        ? targetPlan.priceYearly
        : targetPlan.priceMonthly;

    const expiresAt =
      targetPlan.tierLevel === 0
        ? null
        : new Date(
            Date.now() +
              (billingCycle === "YEARLY" ? 365 : 30) * 24 * 60 * 60 * 1000
          );

    await prisma.$transaction([
      prisma.subscription.updateMany({
        where: { userId: user.id, status: "ACTIVE" },
        data: { status: "CANCELLED" },
      }),
      prisma.subscription.create({
        data: {
          userId: user.id,
          planId: targetPlan.id,
          amountPaid,
          currency: targetPlan.currency,
          billingCycle,
          status: "ACTIVE",
          paymentRef: `PAY_${Date.now()}_${Math.random()
            .toString(36)
            .slice(2, 8)
            .toUpperCase()}`,
          expiresAt,
        },
      }),
      prisma.user.update({
        where: { id: user.id },
        data: { planId: targetPlan.id },
      }),
    ]);

    return NextResponse.json({
      message: `Successfully activated the ${targetPlan.name} plan!`,
      plan: serializePlan(targetPlan),
    });
  } catch (error) {
    console.error("Upgrade plan error:", error);
    return NextResponse.json(
      { error: "Failed to process plan upgrade." },
      { status: 500 }
    );
  }
}
