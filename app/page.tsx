"use client";

import Link from "next/link";
import { useSession, signIn } from "@/lib/auth-client";
import {
  HeroBackground,
  HeroGlow,
  SparkleIcon,
} from "@/components/landing/hero-background";
import { ProfileDropdown } from "@/components/landing/profile-dropdown";
import {
  GitBranch,
  Database,
  MessageSquare,
  BarChart3,
  Webhook,
  Settings,
  ArrowRight,
  Check,
  Zap,
  Sparkles,
  Search,
  Bell,
  CheckSquare,
  TrendingUp,
  ExternalLink,
  Moon,
  Sun,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

function GithubIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export default function LandingPage() {
  const { data: session } = useSession();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const dashboardUser = session?.user || {
    name: "Your Name",
    email: "you@example.com",
    image: null,
  };

  const userInitials = dashboardUser.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/35">
      {/* ─── NAVBAR (sticky floating capsule) ─── */}
      <header className="fixed top-5 left-1/2 z-50 -translate-x-1/2 w-[90%] max-w-5xl transition-all duration-300">
        <div className="flex items-center justify-between rounded-full border border-border bg-background/40 px-5 py-2 backdrop-blur-xl shadow-lg">
          {/* Left: Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground shadow-[0_2px_10px_rgba(217,119,6,0.3)]">
              R
            </div>
            <span className="text-sm font-bold tracking-tight text-foreground">
              ReviewXCode
            </span>
          </Link>

          {/* Center Navigation Links */}
          <nav className="hidden items-center gap-6 md:flex">
            <a href="#" className="text-xs font-medium text-foreground transition-colors">
              Home
            </a>
            <a href="#features" className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">
              Features
            </a>
            <a href="#how-it-works" className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">
              How it Works
            </a>
            <a href="#pricing" className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">
              Pricing
            </a>
          </nav>

          {/* Right Profile + Theme Toggle */}
          <div className="flex items-center gap-2">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background/50 hover:bg-accent transition-colors"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <Moon className="h-4 w-4 text-muted-foreground" />
                )}
              </button>
            )}
            {session?.user ? (
              <ProfileDropdown user={session.user} />
            ) : (
              <button
                onClick={() => signIn.social({ provider: "github", callbackURL: "/dashboard" })}
                className="flex items-center gap-2 rounded-full border border-border bg-background/50 hover:bg-accent px-3 py-1.5 text-xs font-medium text-foreground transition-colors"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                Sign in with GitHub
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ─── HERO SECTION ─── */}
      <section className="relative min-h-screen pt-40 pb-36 flex flex-col items-center justify-center border-b border-border">
        <HeroBackground />
        <HeroGlow />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center space-y-6">
          {/* Top Sub-badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/5 px-3.5 py-1 text-[11px] font-medium text-muted-foreground">
            <span>✨</span>
            <span>Introducing AI-Powered Code Reviews</span>
          </div>

          {/* Main Header Text */}
          <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-[72px]">
            AI Code Reviews That Actually <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-primary">
              Understand
            </span>{" "}
            Your Codebase
          </h1>

          {/* Sub-headline Text */}
          <p className="mx-auto max-w-xl text-sm text-muted-foreground sm:text-base tracking-wide font-normal leading-relaxed">
            Semantic code understanding powered by RAG and GitHub integration
          </p>

          {/* Call-to-Action (CTA) Buttons */}
          <div className="pt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2.5 text-xs font-bold transition-all shadow-[0_4px_14px_rgba(217,119,6,0.3)] hover:scale-[1.02]"
            >
              Get Started Free
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-accent hover:bg-accent/80 px-6 py-2.5 text-xs font-medium text-foreground transition-all hover:scale-[1.02]"
            >
              See How It Works
            </a>
          </div>

          {/* Bottom Component (Dashboard Preview Mockup) */}
          <div className="relative mx-auto mt-20 w-full max-w-5xl">
            {/* Soft amber ambient glow peeks out from underneath */}
            <div
              className="absolute inset-x-12 -bottom-6 top-12 rounded-xl"
              style={{
                background:
                  "radial-gradient(ellipse at center bottom, rgba(217,119,6,0.2) 0%, transparent 80%)",
                filter: "blur(40px)",
              }}
            />

            {/* Mockup Application Window */}
            <div className="relative overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
              {/* Window Header */}
              <div className="flex items-center justify-between border-b border-border bg-muted px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]/80" />
                  <div className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]/80" />
                  <div className="h-2.5 w-2.5 rounded-full bg-[#27c93f]/80" />
                </div>
                <div className="text-[10px] text-muted-foreground font-medium tracking-wide">
                  reviewxcode.app/dashboard
                </div>
                <div className="w-10" />
              </div>

              {/* Main Dashboard UI Mockup */}
              <div className="grid grid-cols-[200px_1fr] bg-background text-left text-muted-foreground text-xs h-[480px]">
                {/* Left Sidebar */}
                <div className="flex flex-col justify-between border-r border-border bg-sidebar p-4">
                  <div className="space-y-6">
                    {/* App Title */}
                    <div className="flex items-center gap-2">
                      <div className="flex h-5 w-5 items-center justify-center rounded bg-primary text-[10px] font-bold text-primary-foreground">
                        R
                      </div>
                      <span className="font-semibold text-foreground tracking-tight">
                        ReviewXCode
                      </span>
                    </div>

                    {/* Navigation Items */}
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2.5 rounded-md bg-primary/10 border border-primary/20 px-2.5 py-1.5 text-foreground font-medium">
                        <BarChart3 className="h-3.5 w-3.5 text-primary" />
                        <span>Dashboard</span>
                      </div>
                      {[
                        { label: "Repositories", icon: GitBranch },
                        { label: "AI Reviews", icon: MessageSquare },
                        { label: "Billing", icon: Zap },
                        { label: "Settings", icon: Settings },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer transition-colors"
                        >
                          <item.icon className="h-3.5 w-3.5" />
                          <span>{item.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Profile section at the bottom of sidebar */}
                  <div className="flex items-center gap-2 border-t border-border pt-3">
                    {dashboardUser.image ? (
                      <img
                        src={dashboardUser.image}
                        alt={dashboardUser.name}
                        className="h-6 w-6 rounded-full object-cover border border-border"
                      />
                    ) : (
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                        {userInitials}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-medium text-foreground truncate">
                        {dashboardUser.name}
                      </p>
                      <p className="text-[9px] text-muted-foreground truncate">
                        {dashboardUser.email}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Main Dashboard Panel */}
                <div className="flex flex-col bg-background p-6 overflow-y-auto space-y-6">
                  {/* Top Bar inside dashboard */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-base font-bold text-foreground">Dashboard</h2>
                      <p className="text-[10px] text-muted-foreground mt-0.5">Overview of your codebase & reviews</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground/60" />
                        <div className="rounded-lg border border-border bg-card pl-8 pr-3 py-1 text-[10px] text-muted-foreground w-44">
                          Search repos...
                        </div>
                      </div>
                      <div className="rounded-lg border border-border bg-card p-1 text-muted-foreground hover:text-foreground cursor-pointer">
                        <Bell className="h-3.5 w-3.5" />
                      </div>
                    </div>
                  </div>

                  {/* Cards Grid */}
                  <div className="grid gap-4 grid-cols-3">
                    {[
                      {
                        title: "Total Commits",
                        value: "65,953",
                        trend: "+60%",
                        isPositive: true,
                      },
                      {
                        title: "AI Reviews",
                        value: "1.5K",
                        trend: "-10%",
                        isPositive: false,
                      },
                      {
                        title: "Pull Requests",
                        value: "25",
                        trend: "+70%",
                        isPositive: true,
                      },
                    ].map((card) => (
                      <div
                        key={card.title}
                        className="rounded-xl border border-border bg-card p-4 space-y-1"
                      >
                        <p className="text-[10px] text-muted-foreground font-medium">{card.title}</p>
                        <div className="flex items-baseline justify-between">
                          <p className="text-lg font-bold text-foreground tracking-tight">{card.value}</p>
                          <span
                            className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${
                              card.isPositive
                                ? "bg-emerald-500/10 text-emerald-500"
                                : "bg-red-500/10 text-red-400"
                            }`}
                          >
                            {card.trend}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Analytics & Visualization Section */}
                  <div className="grid gap-4 grid-cols-[1.5fr_1fr]">
                    {/* Commits Bar Chart Card */}
                    <div className="rounded-xl border border-border bg-card p-4 space-y-4">
                      <p className="text-[10px] font-medium text-foreground">Monthly Analytics</p>
                      <div className="flex items-end justify-between h-28 pt-2 px-2 border-b border-border">
                        {[40, 65, 35, 80, 55, 90, 45, 75, 60, 85, 50, 95].map((height, i) => (
                          <div key={i} className="flex flex-col items-center gap-1.5 flex-1 mx-1.5">
                            <div className="relative w-full rounded-t bg-gradient-to-t from-primary/40 to-primary hover:brightness-110 transition-all cursor-pointer" style={{ height: `${height}%` }} />
                            <span className="text-[8px] text-muted-foreground/60">
                              {["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"][i]}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Donut Chart Card */}
                    <div className="rounded-xl border border-border bg-card p-4 flex flex-col justify-between">
                      <p className="text-[10px] font-medium text-foreground">Code Coverage</p>
                      <div className="relative flex items-center justify-center py-2">
                        <svg className="h-24 w-24 transform -rotate-90">
                          <circle cx="48" cy="48" r="38" stroke="oklch(0 0 0 / 0.08)" strokeWidth="8" fill="transparent" />
                          <circle
                            cx="48"
                            cy="48"
                            r="38"
                            stroke="oklch(0.66 0.16 55)"
                            strokeWidth="8"
                            fill="transparent"
                            strokeDasharray={2 * Math.PI * 38}
                            strokeDashoffset={2 * Math.PI * 38 * (1 - 0.93)}
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="absolute flex flex-col items-center justify-center">
                          <span className="text-sm font-bold text-foreground tracking-tight">93%</span>
                          <span className="text-[8px] text-muted-foreground">Coverage</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-center gap-3 text-[9px] text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                          Tested
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-border" />
                          Untested
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Aligned Data Table */}
                  <div className="rounded-xl border border-border bg-card overflow-hidden">
                    <div className="border-b border-border px-4 py-2.5 bg-muted text-[9px] font-semibold text-muted-foreground uppercase tracking-wider">
                      Recent Activity
                    </div>
                    <div className="divide-y divide-border">
                      {[
                        { repo: "next-auth-plugin", commits: "14 commits", status: "Active", time: "2h ago" },
                        { repo: "reviewxcode-client", commits: "8 commits", status: "Indexed", time: "5h ago" },
                        { repo: "rag-embedding-service", commits: "23 commits", status: "Active", time: "1d ago" },
                      ].map((row, i) => (
                        <div key={i} className="flex items-center justify-between px-4 py-2.5 hover:bg-accent/50">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-foreground">{row.repo}</span>
                            <span className="text-[10px] text-muted-foreground">• {row.commits}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-[9px] bg-primary/10 text-primary border border-primary/20 px-1.5 py-0.5 rounded">
                              {row.status}
                            </span>
                            <span className="text-[10px] text-muted-foreground">{row.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative sparkle */}
          <SparkleIcon className="absolute right-[8%] top-[65%] h-6 w-6 text-muted-foreground/40 hidden lg:block" />
        </div>
      </section>

      {/* ─── TRUSTED BY ─── */}
      <section className="relative border-t border-border py-14">
        <HeroBackground />
        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <p className="mb-8 text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground/60">
            Built with modern technologies
          </p>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-40">
            {["GitHub", "Next.js", "TypeScript", "Prisma"].map((name) => (
              <span
                key={name}
                className="text-sm font-semibold tracking-wide text-muted-foreground"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURES SECTION ─── */}
      <section id="features" className="relative border-t border-border py-24">
        <HeroBackground />
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="mb-16 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
              Features
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
              Everything you need to ship better code
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: GitBranch,
                title: "GitHub Repository Sync",
                desc: "Connect and manage all your repositories with a single click",
              },
              {
                icon: Database,
                title: "RAG-Powered Code Indexing",
                desc: "Semantic understanding of your entire codebase using Pinecone & embeddings",
              },
              {
                icon: MessageSquare,
                title: "AI-Powered PR Reviews",
                desc: "Get intelligent, context-aware reviews on every pull request automatically",
              },
              {
                icon: BarChart3,
                title: "Real-time Dashboard Analytics",
                desc: "Track commits, pull requests, and reviews with beautiful insights",
              },
              {
                icon: Webhook,
                title: "Automatic Webhook Integration",
                desc: "Receive reviews instantly when code is pushed or PR is created",
              },
              {
                icon: Settings,
                title: "Full Repository Control",
                desc: "Connect, disconnect, and manage all your repositories in one place",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="group rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 shadow-lg"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mb-2 text-base font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS SECTION ─── */}
      <section
        id="how-it-works"
        className="relative border-t border-border py-24"
      >
        <HeroBackground />
        <div className="relative z-10 mx-auto max-w-5xl px-6">
          <div className="mb-16 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
              How it Works
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
              Simple steps. Powerful results.
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: GithubIcon,
                step: "01",
                title: "Sign in with GitHub",
                desc: "Connect your GitHub account securely with one click via OAuth",
              },
              {
                icon: GitBranch,
                step: "02",
                title: "Connect Repository",
                desc: "Select the repositories you want AI reviews on and connect them",
              },
              {
                icon: Database,
                step: "03",
                title: "Index Codebase",
                desc: "Your codebase is indexed using RAG for deep semantic understanding",
              },
              {
                icon: MessageSquare,
                step: "04",
                title: "Get AI Reviews",
                desc: "Receive detailed, context-aware AI reviews on every pull request",
              },
            ].map((item, i) => (
              <div key={item.step} className="relative text-center">
                {/* Connector line */}
                {i < 3 && (
                  <div className="absolute top-8 left-[60%] hidden h-[1px] w-[calc(100%-20%)] border-t border-dashed border-primary/20 lg:block" />
                )}
                <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-primary/20 bg-card shadow-[0_0_15px_rgba(217,119,6,0.1)]">
                  <item.icon className="h-6 w-6 text-primary" />
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground shadow-md">
                    {item.step}
                  </span>
                </div>
                <h3 className="mb-2 text-sm font-semibold text-foreground">{item.title}</h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRICING SECTION ─── */}
      <section id="pricing" className="relative border-t border-border py-24">
        <HeroBackground />
        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <div className="mb-16 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
              Pricing
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
              Simple, transparent pricing
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {/* Free */}
            <div className="rounded-xl border border-border bg-card p-8 hover:border-primary/30 transition-all">
              <h3 className="text-lg font-semibold text-foreground">Free</h3>
              <p className="mt-4 text-4xl font-bold text-foreground">
                ₹0
                <span className="text-base font-normal text-muted-foreground">
                  /month
                </span>
              </p>
              <ul className="mt-8 space-y-3">
                {[
                  "Connect up to 2 repositories",
                  "2 AI reviews per month",
                  "Basic AI review",
                  "Community support",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/dashboard"
                className="mt-8 flex w-full items-center justify-center rounded-full border border-border bg-accent py-2.5 text-sm font-medium text-foreground transition-all hover:bg-accent/80"
              >
                Get Started
              </Link>
            </div>

            {/* Pro */}
            <div className="relative rounded-xl border border-primary/40 bg-card p-8 shadow-[0_4px_30px_rgba(217,119,6,0.05)]">
              <span className="absolute right-4 top-4 rounded-full bg-primary/15 px-2.5 py-0.5 text-[10px] font-semibold text-primary">
                Popular
              </span>
              <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
                <Zap className="h-5 w-5 text-primary" />
                Pro
              </h3>
              <p className="mt-4 text-4xl font-bold text-foreground">
                ₹100
                <span className="text-base font-normal text-muted-foreground">
                  /month
                </span>
              </p>
              <ul className="mt-8 space-y-3">
                {[
                  "Unlimited repositories",
                  "Unlimited AI reviews",
                  "Advanced AI reviews",
                  "Priority support",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/dashboard/subscription"
                className="mt-8 flex w-full items-center justify-center rounded-full bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90"
              >
                Upgrade to Pro
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-border py-16 bg-muted/50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
                  R
                </div>
                <span className="text-base font-bold text-foreground">ReviewXCode</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                AI-powered code reviews that understand your entire codebase.
              </p>
            </div>

            {/* Product */}
            <div>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Product
              </h4>
              <ul className="space-y-2">
                {["Features", "Pricing", "Dashboard", "Reviews"].map((l) => (
                  <li key={l}>
                    <a
                      href={l === "Dashboard" ? "/dashboard" : l === "Reviews" ? "/dashboard/reviews" : `#${l.toLowerCase()}`}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Resources
              </h4>
              <ul className="space-y-2">
                <li>
                  <a href="https://github.com/Ayushrai0/reviewXcodee/wiki" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="https://github.com/Ayushrai0/reviewXcodee" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href="mailto:support@reviewxcode.app" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    Support
                  </a>
                </li>
                <li>
                  <a href="https://github.com/Ayushrai0/reviewXcodee/releases" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    Changelog
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Legal
              </h4>
              <ul className="space-y-2">
                <li>
                  <a href="/privacy" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/terms" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="/cookies" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    Cookie Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-border pt-8 text-center text-xs text-muted-foreground/60">
            © {new Date().getFullYear()} ReviewXCode. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
