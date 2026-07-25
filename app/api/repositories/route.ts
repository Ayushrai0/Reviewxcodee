import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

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

    const searchParams = req.nextUrl.searchParams;
    const page = parseInt(searchParams.get("page") || "1", 10);
    const search = searchParams.get("search") || "";

    // Fetch repos from GitHub API
    const githubRes = await fetch(
      `https://api.github.com/user/repos?per_page=10&page=${page}&sort=updated`,
      {
        headers: {
          Authorization: `Bearer ${account.accessToken}`,
          Accept: "application/vnd.github.v3+json",
        },
      }
    );

    if (!githubRes.ok) {
      return NextResponse.json(
        { error: "Failed to fetch repositories from GitHub" },
        { status: githubRes.status }
      );
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let repos: any[] = await githubRes.json();

    // Filter by search query (case-insensitive) if provided
    if (search) {
      repos = repos.filter((repo) =>
        repo.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Get connected repo githubIds for this user
    const githubIds = repos.map((repo) => repo.id);
    const connectedRepos = await prisma.repository.findMany({
      where: {
        userId,
        githubId: { in: githubIds },
        isConnected: true,
      },
      select: { githubId: true },
    });

    const connectedSet = new Set(connectedRepos.map((r) => r.githubId));

    // Merge isConnected status into each repo
    const reposWithStatus = repos.map((repo) => ({
      ...repo,
      isConnected: connectedSet.has(repo.id),
    }));

    // nextPage is null if GitHub returned fewer than 10 results
    const nextPage = repos.length < 10 ? null : page + 1;

    return NextResponse.json({ repos: reposWithStatus, nextPage });
  } catch (error) {
    console.error("Error fetching repositories:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
