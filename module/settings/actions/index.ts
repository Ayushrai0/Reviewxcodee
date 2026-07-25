"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getConnectedRepositories(userId: string) {
  const repositories = await prisma.repository.findMany({
    where: {
      userId,
      isConnected: true,
    },
  });

  return repositories;
}

export async function updateProfile({
  userId,
  name,
  email,
}: {
  userId: string;
  name: string;
  email: string;
}) {
  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: { name, email },
  });

  return updatedUser;
}

export async function disconnectRepository({
  repositoryId,
  userId,
}: {
  repositoryId: string;
  userId: string;
}) {
  // Get repo from DB to get webhookId and fullName
  const repo = await prisma.repository.findFirst({
    where: {
      id: repositoryId,
      userId,
    },
  });

  if (!repo) {
    throw new Error("Repository not found");
  }

  // Get user GitHub access token from accounts table
  const account = await prisma.account.findFirst({
    where: {
      userId,
      providerId: "github",
    },
  });

  // Try to delete the webhook from GitHub
  if (repo.webhookId && account?.accessToken) {
    try {
      await fetch(
        `https://api.github.com/repos/${repo.fullName}/hooks/${repo.webhookId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${account.accessToken}`,
            Accept: "application/vnd.github.v3+json",
          },
        }
      );
    } catch (error) {
      console.error("Failed to delete webhook from GitHub:", error);
      // Continue even if webhook deletion fails
    }
  }

  // Update the repository in the database
  await prisma.repository.update({
    where: { id: repositoryId, userId },
    data: {
      isConnected: false,
      webhookId: null,
    },
  });

  revalidatePath("/dashboard/settings");

  return { success: true };
}

export async function disconnectAllRepositories({
  userId,
}: {
  userId: string;
}) {
  // Get all connected repos for user
  const repos = await prisma.repository.findMany({
    where: {
      userId,
      isConnected: true,
    },
  });

  // Get user GitHub access token
  const account = await prisma.account.findFirst({
    where: {
      userId,
      providerId: "github",
    },
  });

  // Loop through each repo and delete webhook from GitHub
  for (const repo of repos) {
    if (repo.webhookId && account?.accessToken) {
      try {
        await fetch(
          `https://api.github.com/repos/${repo.fullName}/hooks/${repo.webhookId}`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${account.accessToken}`,
              Accept: "application/vnd.github.v3+json",
            },
          }
        );
      } catch (error) {
        console.error(
          `Failed to delete webhook for ${repo.fullName}:`,
          error
        );
        // Continue even if individual webhook deletion fails
      }
    }
  }

  // Update all repositories at once
  await prisma.repository.updateMany({
    where: { userId },
    data: {
      isConnected: false,
      webhookId: null,
    },
  });

  revalidatePath("/dashboard/settings");

  return { success: true };
}
