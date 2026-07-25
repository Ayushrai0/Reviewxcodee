"use server";

import prisma from "@/lib/db";
import { getUserUsage } from "@/lib/usage";

/**
 * Get the current user's plan and usage data.
 */
export async function getUserPlan(userId: string) {
  return getUserUsage(userId);
}

/**
 * Upgrade a user's plan to PRO after successful payment.
 */
export async function upgradeUserPlan(userId: string) {
  await prisma.user.update({
    where: { id: userId },
    data: { plan: "PRO" },
  });

  return { success: true, plan: "PRO" };
}
