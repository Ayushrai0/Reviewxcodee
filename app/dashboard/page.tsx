"use client";
import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  GitCommit,
  GitPullRequest,
  MessageSquare,
  GitBranch,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { getDashboardData, getContributionStats } from "@/module/dashboard/actions";
import { ActivityCalendar } from "react-activity-calendar";
import { useTheme } from "next-themes";

const MainPage = () => {
  const { theme } = useTheme();
  const { data, isLoading } = useQuery({
    queryKey: ["dashboard-data"],
    queryFn: async () => await getDashboardData(),
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });

  const { data: contributionData, isLoading: isContribLoading } = useQuery({
    queryKey: ["contribution-stats"],
    queryFn: async () => await getContributionStats(),
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });

  const stats = data?.stats;
  const monthlyActivity = data?.monthlyActivity;

  const statCards = [
    {
      title: "Total Repositories",
      value: stats?.totalRepos ?? 0,
      label: "Connected repositories",
      icon: <GitBranch className="h-4 w-4 text-primary" />,
    },
    {
      title: "Total Commits",
      value: stats?.totalCommits ?? 0,
      label: "In the last year",
      icon: <GitCommit className="h-4 w-4 text-primary" />,
    },
    {
      title: "Pull Requests",
      value: stats?.totalPRs ?? 0,
      label: "All time",
      icon: <GitPullRequest className="h-4 w-4 text-primary" />,
    },
    {
      title: "AI Reviews",
      value: stats?.totalReviews ?? 0,
      label: "Generated reviews",
      icon: <MessageSquare className="h-4 w-4 text-primary" />,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Dashboard</h1>
        <p className="text-xs text-muted-foreground">
          Overview of your coding activity and AI reviews
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        {statCards.map((card) => (
          <Card key={card.title} className="border border-border bg-card/80 backdrop-blur-md shadow-lg transition-all hover:border-primary/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground">{card.title}</CardTitle>
              <div className="text-primary">{card.icon}</div>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold text-foreground tracking-tight">
                {isLoading ? (
                  <Skeleton className="h-6 w-16 bg-muted" />
                ) : (
                  card.value
                )}
              </div>
              <p className="text-[10px] text-muted-foreground mt-1">{card.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Monthly Activity Chart */}
      <Card className="border border-border bg-card/80 backdrop-blur-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-sm font-semibold text-foreground">Monthly Activity</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex h-64 items-center justify-center text-xs text-muted-foreground">
              Loading activity...
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyActivity ?? []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={10} tickLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={10} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "var(--popover)", borderColor: "var(--border)", borderRadius: "8px", fontSize: "11px", color: "var(--popover-foreground)" }} />
                <Legend wrapperStyle={{ fontSize: "10px", paddingTop: 10 }} />
                <Bar dataKey="commits" fill="var(--primary)" name="Commits" radius={[4, 4, 0, 0]} />
                <Bar dataKey="prs" fill="var(--muted-foreground)" name="Pull Requests" radius={[4, 4, 0, 0]} />
                <Bar dataKey="reviews" fill="oklch(0.66 0.16 55 / 0.6)" name="Reviews" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      {/* Contribution Activity Heatmap */}
      <Card className="border border-border bg-card/80 backdrop-blur-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-sm font-semibold text-foreground">Contribution Activity</CardTitle>
          {!isContribLoading && contributionData && (
            <p className="text-xs text-muted-foreground">
              {contributionData.totalContributions.toLocaleString()} contributions in the last year
            </p>
          )}
        </CardHeader>
        <CardContent>
          {isContribLoading ? (
            <div className="flex h-40 items-center justify-center text-xs text-muted-foreground">
              Loading contributions...
            </div>
          ) : (
            <div className="overflow-x-auto py-2">
              <ActivityCalendar
                data={contributionData?.days ?? []}
                theme={{
                  light: ["#ebedf0", "#fed7aa", "#fdba74", "#f97316", "#ea580c"],
                  dark: ["#121212", "#452403", "#78350f", "#b45309", "#d97706"],
                }}
                colorScheme={theme === "dark" ? "dark" : "light"}
                blockSize={11}
                blockMargin={3}
                blockRadius={2}
                fontSize={10}
                showWeekdayLabels
                labels={{
                  totalCount: "{{count}} contributions in the last year",
                }}
              />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default MainPage;
