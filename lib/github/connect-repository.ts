import prisma from "@/lib/db";
import { createWebhook } from "./webhook";

export async function connectRepository({
  accessToken,
  userId,
  repo,
  webhookUrl,
}: {
  accessToken: string;
  userId: string;
  repo: {
    githubId: number;
    name: string;
    fullName: string;
    language?: string | null;
    description?: string | null;
    private: boolean;
    stargazersCount: number;
    forksCount: number;
  };
  webhookUrl: string;
}) {
  // 1. Create webhook on GitHub
  const webhook = await createWebhook(accessToken, repo.fullName, webhookUrl);

  // 2. Save/update repo in DB with isConnected: true + webhookId
  const saved = await prisma.repository.upsert({
    where: { githubId: repo.githubId },
    update: {
      isConnected: true,
      webhookId: webhook.id,
    },
    create: {
      githubId: repo.githubId,
      name: repo.name,
      fullName: repo.fullName,
      language: repo.language || null,
      description: repo.description || null,
      private: repo.private,
      stargazersCount: repo.stargazersCount,
      forksCount: repo.forksCount,
      isConnected: true,
      webhookId: webhook.id,
      userId,
    },
  });

  return saved;
}
