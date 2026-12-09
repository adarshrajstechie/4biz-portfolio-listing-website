import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { serializePlan } from "@/lib/feature-gate";

export async function GET() {
  try {
    const plans = await prisma.plan.findMany({
      where: { isActive: true },
      orderBy: { tierLevel: "asc" },
    });

    return NextResponse.json({
      plans: plans.map(serializePlan),
    });
  } catch (error) {
    console.error("Get plans error:", error);
    return NextResponse.json(
      { error: "Failed to load plans." },
      { status: 500 }
    );
  }
}
