import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { connectRepository } from "@/lib/github/connect-repository";
import { inngest } from "@/inngest-client/client";
import { canConnectRepository } from "@/lib/usage";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    // Rate limit check
    const rateCheck = checkRateLimit(userId);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    // Plan limit check
    const { allowed, message } = await canConnectRepository(userId);
    if (!allowed) {
      return NextResponse.json({ error: message }, { status: 403 });
    }

    // Get GitHub access token from accounts table
    const account = await prisma.account.findFirst({
      where: {
        userId,
        providerId: "github",
      },
    });

    if (!account?.accessToken) {
      return NextResponse.json(
        { error: "GitHub account not connected" },
        { status: 400 }
      );
    }

    const body = await req.json();
    const {
      githubId,
      name,
      fullName,
      language,
      description,
      private: isPrivate,
      stargazersCount,
      forksCount,
    } = body;

    if (!githubId || !name || !fullName) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const webhookUrl = `${process.env.NEXT_PUBLIC_APP_URL}/api/webhook/github`;

    const repository = await connectRepository({
      accessToken: account.accessToken,
      userId,
      repo: {
        githubId,
        name,
        fullName,
        language: language || null,
        description: description || null,
        private: isPrivate || false,
        stargazersCount: stargazersCount || 0,
        forksCount: forksCount || 0,
      },
      webhookUrl,
    });

    // Trigger codebase indexing — fire and forget
    try {
      await inngest.send({
        name: "repository.connected",
        data: {
          repositoryId: repository.id,
          fullName,
          accessToken: account.accessToken,
        },
      });
    } catch (indexError) {
      console.error("[indexing] Failed to trigger indexing:", indexError);
      // Don't fail the connection because indexing failed
    }

    return NextResponse.json(repository);
  } catch (error) {
    console.error("Error connecting repository:", error);
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}


