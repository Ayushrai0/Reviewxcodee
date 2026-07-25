import prisma from "@/lib/db";

const FREE_PLAN_LIMITS = {
  maxRepositories: 2,
  maxReviews: 2,
} as const;

interface UsageCheckResult {
  allowed: boolean;
  message?: string;
}

interface UserUsage {
  plan: string;
  connectedRepos: number;
  reviewCount: number;
  limits: {
    maxRepositories: number | null;
    maxReviews: number | null;
  };
}

/**
 * Check if a user can connect another repository.
 */
export async function canConnectRepository(
  userId: string
): Promise<UsageCheckResult> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { plan: true },
  });

  if (!user) {
    return { allowed: false, message: "User not found" };
  }

  if (user.plan === "PRO") {
    return { allowed: true };
  }

  // Count connected repositories
  const connectedCount = await prisma.repository.count({
    where: { userId, isConnected: true },
  });

  if (connectedCount >= FREE_PLAN_LIMITS.maxRepositories) {
    return {
      allowed: false,
      message:
        "You have reached the free plan limit. Upgrade to Pro to connect more repositories.",
    };
  }

  return { allowed: true };
}

/**
 * Check if a user can generate another review.
 */
export async function canGenerateReview(
  userId: string
): Promise<UsageCheckResult> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { plan: true, reviewCount: true },
  });

  if (!user) {
    return { allowed: false, message: "User not found" };
  }

  if (user.plan === "PRO") {
    return { allowed: true };
  }

  if (user.reviewCount >= FREE_PLAN_LIMITS.maxReviews) {
    return {
      allowed: false,
      message:
        "You have reached the free plan limit. Upgrade to Pro to generate more AI reviews.",
    };
  }

  return { allowed: true };
}

/**
 * Increment the review count for a user.
 */
export async function incrementReviewCount(userId: string): Promise<void> {
  await prisma.user.update({
    where: { id: userId },
    data: { reviewCount: { increment: 1 } },
  });
}

/**
 * Get current usage data for a user.
 */
export async function getUserUsage(userId: string): Promise<UserUsage> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { plan: true, reviewCount: true },
  });

  const connectedRepos = await prisma.repository.count({
    where: { userId, isConnected: true },
  });

  const plan = user?.plan || "FREE";
  const isPro = plan === "PRO";

  return {
    plan,
    connectedRepos,
    reviewCount: user?.reviewCount || 0,
    limits: {
      maxRepositories: isPro ? null : FREE_PLAN_LIMITS.maxRepositories,
      maxReviews: isPro ? null : FREE_PLAN_LIMITS.maxReviews,
    },
  };
}
