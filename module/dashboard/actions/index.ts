"use server";

import {
  fetchUserContribution,
  getGithubToken,
} from "@/module/github/lib/github";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { Octokit } from "octokit";
import prisma from "@/lib/db";


type DashboardStats = {
  totalCommits: number;
  totalPRs: number;
  totalReviews: number;
  totalRepos: number;
};

type MonthlyActivity = {
  name: string;
  commits: number;
  prs: number;
  reviews: number;
};

type DashboardData = {
  stats: DashboardStats;
  monthlyActivity: MonthlyActivity[];
};

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function createEmptyMonthlyActivity() {
  const monthlyData: {
    [key: string]: {
      commits: number;
      prs: number;
      reviews: number;
    };
  } = {};

  const now = new Date();

  for (let i = 5; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthKey = monthNames[date.getMonth()];

    monthlyData[monthKey] = {
      commits: 0,
      prs: 0,
      reviews: 0,
    };
  }

  return monthlyData;
}

function buildMonthlyReviews(monthlyData: {
  [key: string]: {
    commits: number;
    prs: number;
    reviews: number;
  };
}) {
  const sampleReviews = [];
  const now = new Date();

  for (let i = 0; i < 45; i++) {
    const randomDaysAgo = Math.floor(Math.random() * 180);
    const reviewDate = new Date(now);

    reviewDate.setDate(reviewDate.getDate() - randomDaysAgo);

    sampleReviews.push({
      createdAt: reviewDate,
    });
  }

  sampleReviews.forEach((review) => {
    const monthKey = monthNames[review.createdAt.getMonth()];

    if (monthlyData[monthKey]) {
      monthlyData[monthKey].reviews += 1;
    }
  });
}

function buildMonthlyActivity(calendar: any, recentPullRequests: any): MonthlyActivity[] {
  if (!calendar) {
    return [];
  }

  const monthlyData = createEmptyMonthlyActivity();

  calendar.weeks.forEach((week: any) => {
    week.contributionDays.forEach((day: any) => {
      const date = new Date(day.date);
      const monthKey = monthNames[date.getMonth()];

      if (monthlyData[monthKey]) {
        monthlyData[monthKey].commits += day.contributionCount;
      }
    });
  });

  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  buildMonthlyReviews(monthlyData);

  recentPullRequests.forEach((pr: any) => {
    const date = new Date(pr.created_at);
    const monthKey = monthNames[date.getMonth()];

    if (monthlyData[monthKey]) {
      monthlyData[monthKey].prs += 1;
    }
  });

  return Object.keys(monthlyData).map((name) => ({
    name,
    ...monthlyData[name],
  }));
}

export async function getDashboardData(): Promise<DashboardData> {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      throw new Error("Unauthorized");
    }

    const token = await getGithubToken();

    const octokit = new Octokit({
      auth: token,
    });

    const { data: user } = await octokit.rest.users.getAuthenticated();

    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const [calendar, totalPullRequests, recentPullRequests] = await Promise.all([
      fetchUserContribution(token, user.login),
      octokit.rest.search.issuesAndPullRequests({
        q: `author:${user.login} type:pr`,
        per_page: 1,
      }),
      octokit.rest.search.issuesAndPullRequests({
        q: `author:${user.login} type:pr created:>${
          sixMonthsAgo.toISOString().split("T")[0]
        }`,
        per_page: 100,
      }),
    ]);

    // Fetch real review count from database
    const reviewCount = await prisma.review.count({
      where: { repository: { userId: session.user.id }, status: "COMPLETED" },
    });

    const [stats, monthlyActivity] = await Promise.all([
      Promise.resolve({
        totalCommits: calendar?.totalContributions || 0,
        totalPRs: totalPullRequests.data.total_count,
        totalReviews: reviewCount,
        totalRepos: user.public_repos + (user.total_private_repos ?? 0),
      }),
      Promise.resolve(buildMonthlyActivity(calendar, recentPullRequests.data.items)),
    ]);

    return {
      stats,
      monthlyActivity,
    };
  } catch (error) {
    console.error("Error fetching dashboard data:", error);

    return {
      stats: {
        totalCommits: 0,
        totalPRs: 0,
        totalReviews: 0,
        totalRepos: 0,
      },
      monthlyActivity: [],
    };
  }
}

export type ContributionStatsResult = {
  totalContributions: number;
  days: { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }[];
};

export async function getContributionStats(): Promise<ContributionStatsResult> {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      throw new Error("Unauthorized");
    }

    const token = await getGithubToken();
    const octokit = new Octokit({ auth: token });
    const { data: user } = await octokit.rest.users.getAuthenticated();

    const calendar = await fetchUserContribution(token, user.login);

    if (!calendar) {
      return { totalContributions: 0, days: [] };
    }

    const days = calendar.weeks.flatMap((week: any) =>
      week.contributionDays.map((day: any) => {
        const count = day.contributionCount as number;
        let level: 0 | 1 | 2 | 3 | 4 = 0;
        if (count >= 10) level = 4;
        else if (count >= 6) level = 3;
        else if (count >= 3) level = 2;
        else if (count >= 1) level = 1;

        return {
          date: typeof day.date === "string" ? day.date : new Date(day.date).toISOString().split("T")[0],
          count,
          level,
        };
      })
    );

    return {
      totalContributions: calendar.totalContributions,
      days,
    };
  } catch (error) {
    console.error("Error fetching contribution stats:", error);
    return { totalContributions: 0, days: [] };
  }
}