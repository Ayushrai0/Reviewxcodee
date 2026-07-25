"use server";

import prisma from "@/lib/db";

/**
 * Get reviews for a user, ordered by newest first.
 * Includes the repository relation for displaying repo name.
 */
export async function getReviews(userId: string) {
  const reviews = await prisma.review.findMany({
    where: {
      repository: {
        userId,
      },
    },
    include: {
      repository: {
        select: {
          name: true,
          fullName: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return reviews;
}
