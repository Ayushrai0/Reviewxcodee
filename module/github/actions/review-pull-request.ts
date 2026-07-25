"use server";

import prisma from "@/lib/db";
import { inngest } from "@/inngest-client/client";
import { canGenerateReview, incrementReviewCount } from "@/lib/usage";
import { checkRateLimit } from "@/lib/rate-limit";

/**
 * Trigger an AI review for a Pull Request.
 * Looks up the repository and GitHub token, then sends an Inngest event.
 */
export async function reviewPullRequest(
  owner: string,
  repo: string,
  prNumber: number
) {
  const fullName = `${owner}/${repo}`;

  console.log(`[review] Review requested for PR #${prNumber} on ${fullName}`);

  // 1. Find repository in database
  const repository = await prisma.repository.findFirst({
    where: {
      fullName,
      isConnected: true,
    },
  });

  if (!repository) {
    throw new Error(`Repository ${fullName} not found or not connected`);
  }

  // Rate limit check
  const rateCheck = checkRateLimit(repository.userId);
  if (!rateCheck.allowed) {
    throw new Error("Too many requests. Please try again later.");
  }

  // Plan limit check
  const { allowed, message } = await canGenerateReview(repository.userId);
  if (!allowed) {
    throw new Error(message || "Review limit reached");
  }

  // 2. Find GitHub account for the repository owner
  const account = await prisma.account.findFirst({
    where: {
      userId: repository.userId,
      providerId: "github",
    },
  });

  if (!account?.accessToken) {
    throw new Error(`No GitHub access token found for repository ${fullName}`);
  }

  // 3. Trigger Inngest event
  await inngest.send({
    name: "pr.review.requested",
    data: {
      owner,
      repo,
      prNumber,
      accessToken: account.accessToken,
      repositoryId: repository.id,
      userId: repository.userId,
    },
  });

  // 4. Increment review count
  await incrementReviewCount(repository.userId);

  console.log(`[review] Inngest event sent for PR #${prNumber} on ${fullName}`);
}

