"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "@/lib/auth-client";
import {
  Brain,
  Zap,
  Shield,
  Users,
  Code,
  Star,
  Check,
  Sparkles,
} from "lucide-react";

function GithubIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export default function LoginUI() {
  const [loading, setLoading] = useState(false);

  const handleGitHubLogin = async () => {
    setLoading(true);
    try {
      await signIn.social({
        provider: "github",
        callbackURL: "/dashboard",
      });
    } catch {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex flex-col justify-between bg-background text-foreground overflow-hidden font-sans selection:bg-primary/30">
      {/* ─── BACKGROUND EFFECTS ─── */}
      {/* Grid Pattern */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(var(--grid-color) 1px, transparent 1px),
                           linear-gradient(90deg, var(--grid-color) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Sparse stars */}
      <div className="pointer-events-none absolute inset-0">
        {[
          { top: "10%", left: "8%", opacity: 0.3 },
          { top: "22%", left: "85%", opacity: 0.25 },
          { top: "60%", left: "93%", opacity: 0.35 },
          { top: "80%", left: "15%", opacity: 0.2 },
          { top: "45%", left: "55%", opacity: 0.15 },
        ].map((star, i) => (
          <svg
            key={i}
            className="absolute text-foreground animate-pulse"
            style={{
              top: star.top,
              left: star.left,
              opacity: star.opacity,
              width: "12px",
              height: "12px",
            }}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2L13.5 9.5L21 12L13.5 14.5L12 22L10.5 14.5L3 12L10.5 9.5L12 2Z" />
          </svg>
        ))}
      </div>

      {/* Warm luminescence patches */}
      <div
        className="pointer-events-none absolute right-[10%] top-[20%] w-[500px] h-[500px]"
        style={{
          background:
            "radial-gradient(circle at center, oklch(0.66 0.16 55 / 0.15) 0%, oklch(0.66 0.16 55 / 0.04) 50%, transparent 70%)",
          filter: "blur(70px)",
        }}
      />
      <div
        className="pointer-events-none absolute left-[25%] top-[35%] w-[600px] h-[450px]"
        style={{
          background:
            "radial-gradient(circle at center, oklch(0.66 0.16 55 / 0.1) 0%, transparent 60%)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="pointer-events-none absolute left-[5%] top-[60%] w-[300px] h-[300px]"
        style={{
          background:
            "radial-gradient(circle at center, oklch(0.66 0.16 55 / 0.08) 0%, transparent 60%)",
          filter: "blur(50px)",
        }}
      />

      {/* ─── TOP HEADER / LOGO ─── */}
      <header className="relative z-20 w-full px-10 py-8">
        <Link href="/" className="flex items-center gap-2.5 w-fit">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20">
            R
          </div>
          <span className="text-sm font-bold tracking-tight text-foreground">
            ReviewXCode
          </span>
        </Link>
      </header>

      {/* ─── MAIN CONTENT CONTAINER ─── */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 flex-1 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-6">
        {/* Left Side: Brand Info */}
        <div className="space-y-8 max-w-xl">
          {/* Sub-badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-accent px-4 py-1 text-[11px] text-muted-foreground">
            <span className="text-primary">✨</span>
            <span>Intelligent. Automated. Reliable.</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.08] tracking-tight text-foreground">
            AI-Powered Code <br />
            Reviews for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-primary">
              Modern Teams
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-normal">
            ReviewXCode analyzes every pull request with AI so your team can focus on{" "}
            <span className="text-primary font-medium">building</span>, not nitpicking.
          </p>

          {/* Features Column */}
          <div className="space-y-6 pt-4">
            {[
              {
                icon: Brain,
                title: "AI that Understands",
                desc: "RAG-powered semantic code understanding",
              },
              {
                icon: GithubIcon,
                title: "Seamless GitHub Integration",
                desc: "Real-time reviews on every PR",
              },
              {
                icon: Zap,
                title: "Faster. Smarter. Better.",
                desc: "Improve code quality & ship with confidence",
              },
            ].map((f, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-accent text-primary">
                  <f.icon className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-semibold text-foreground">
                    {f.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-muted-foreground mt-0.5">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Tilted code mockup + Login Form */}
        <div className="relative flex items-center justify-center lg:justify-end min-h-[500px]">
          {/* Giant background faint GitHub logo */}
          <div className="absolute right-[40%] top-[10%] opacity-[0.03] text-foreground pointer-events-none hidden xl:block">
            <svg className="w-[300px] h-[300px]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </div>

          {/* Code Editor Mockup (Floating & Tilted) */}
          <div className="absolute right-[45%] top-[10%] w-[330px] h-[380px] border border-border bg-card/90 rounded-xl shadow-2xl rotate-[-6deg] hidden xl:flex flex-col overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5 bg-muted">
              <div className="flex items-center gap-1.5">
                <div className="h-1.5 w-1.5 rounded-full bg-foreground/20" />
                <div className="h-1.5 w-1.5 rounded-full bg-foreground/20" />
                <div className="h-1.5 w-1.5 rounded-full bg-foreground/20" />
              </div>
              <span className="text-[9px] text-muted-foreground font-mono">pr-review.ts</span>
              <div className="w-6" />
            </div>
            {/* Mock Code */}
            <div className="p-4 font-mono text-[9px] leading-relaxed text-muted-foreground space-y-1 overflow-hidden flex-1 relative bg-background">
              <div className="flex gap-3"><span className="text-muted-foreground/40 select-none w-4 text-right">12</span><span><span className="text-pink-500">const</span> review = <span className="text-pink-500">await</span> ai.generate({"{"}</span></div>
              <div className="flex gap-3"><span className="text-muted-foreground/40 select-none w-4 text-right">13</span><span>  model: <span className="text-primary">"gemini-2.5-flash"</span>,</span></div>
              <div className="flex gap-3"><span className="text-muted-foreground/40 select-none w-4 text-right">14</span><span>  prompt: promptText,</span></div>
              <div className="flex gap-3"><span className="text-muted-foreground/40 select-none w-4 text-right">15</span><span>{"});"}</span></div>
              <div className="flex gap-3"><span className="text-muted-foreground/40 select-none w-4 text-right">16</span><span></span></div>
              <div className="flex gap-3"><span className="text-muted-foreground/40 select-none w-4 text-right">17</span><span><span className="text-emerald-500">// Verify semantic context via RAG</span></span></div>
              <div className="flex gap-3"><span className="text-muted-foreground/40 select-none w-4 text-right">18</span><span><span className="text-pink-500">const</span> context = <span className="text-pink-500">await</span> pinecone.fetch(repoId);</span></div>
              <div className="flex gap-3"><span className="text-muted-foreground/40 select-none w-4 text-right">19</span><span></span></div>
              <div className="flex gap-3"><span className="text-muted-foreground/40 select-none w-4 text-right">20</span><span><span className="text-pink-500">if</span> (!context.match) {"{"}</span></div>
              <div className="flex gap-3"><span className="text-muted-foreground/40 select-none w-4 text-right">21</span><span className="text-muted-foreground/60">  return defaultFeedback();</span></div>
              <div className="flex gap-3"><span className="text-muted-foreground/40 select-none w-4 text-right">22</span><span>{"}"}</span></div>
              <div className="flex gap-3"><span className="text-muted-foreground/40 select-none w-4 text-right">23</span><span></span></div>
              <div className="flex gap-3"><span className="text-muted-foreground/40 select-none w-4 text-right">24</span><span>postGitHubComment(review.text);</span></div>

              {/* Floating Badges */}
              <div className="absolute right-4 top-[24%] rounded border border-primary/30 bg-card px-2 py-1 flex items-center gap-1 shadow-lg shadow-black/20 scale-95 origin-right">
                <Sparkles className="h-3 w-3 text-primary" />
                <span className="text-[8px] font-bold text-foreground whitespace-nowrap">AI Suggestion</span>
              </div>

              <div className="absolute right-6 bottom-[24%] rounded border border-primary/30 bg-card px-2 py-1 flex items-center gap-1 shadow-lg shadow-black/20 scale-95 origin-right">
                <Check className="h-3 w-3 text-primary" />
                <span className="text-[8px] font-bold text-foreground whitespace-nowrap">Smart Review</span>
              </div>
            </div>
          </div>

          {/* Premium Login Card */}
          <div className="relative z-10 w-full max-w-[420px] rounded-3xl border border-border bg-card/80 backdrop-blur-xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.6)] text-center space-y-6">
            {/* Top Orbit Brackets Icon */}
            <div className="relative w-16 h-16 mx-auto flex items-center justify-center mb-2">
              {/* Orbit Ring */}
              <svg className="absolute w-28 h-20 pointer-events-none transform -rotate-12 opacity-80" viewBox="0 0 100 60">
                <ellipse cx="50" cy="30" rx="45" ry="15" fill="none" stroke="url(#orbitGrad)" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="20" cy="20" r="1.5" fill="var(--primary)" />
                <circle cx="80" cy="40" r="1" fill="var(--foreground)" />
                <defs>
                  <linearGradient id="orbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="var(--foreground)" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
              </svg>
              {/* Circular Brackets Badge */}
              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-card border border-border shadow-[0_0_20px_rgba(217,119,6,0.3)]">
                <Code className="h-5 w-5 text-foreground" />
              </div>
            </div>

            {/* Title / Header */}
            <div className="space-y-2">
              <h2 className="text-2xl font-bold tracking-tight text-foreground">Welcome back</h2>
              <p className="text-xs text-muted-foreground">Sign in to your account to continue</p>
              <div className="w-8 h-[2px] bg-primary mx-auto mt-4 rounded-full" />
            </div>

            {/* GitHub Button */}
            <button
              onClick={handleGitHubLogin}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 rounded-full bg-foreground text-background font-semibold text-xs h-11 
                         transition-all duration-200 
                         hover:bg-foreground/90 hover:shadow-lg hover:shadow-foreground/10 
                         active:scale-[0.98] 
                         disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <svg className="h-4 w-4 animate-spin text-background/60" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                </svg>
              ) : (
                <>
                  <GithubIcon className="h-4 w-4" />
                  Continue with GitHub
                </>
              )}
            </button>

            {/* Highlights row */}
            <div className="flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground">
              <Shield className="h-3 w-3" />
              <span>Secure • Fast • Developer First</span>
            </div>

            {/* Divider */}
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <span className="relative z-10 px-3 bg-card text-[9px] font-semibold text-muted-foreground/60 uppercase tracking-widest">
                OR
              </span>
            </div>

            {/* Statistics columns */}
            <div className="grid grid-cols-3 gap-2 bg-muted/50 rounded-2xl p-4 border border-border">
              <div className="flex flex-col items-center justify-center space-y-1">
                <Users className="h-4 w-4 text-primary mb-1" />
                <span className="text-xs font-bold text-foreground">2.4K+</span>
                <span className="text-[9px] text-muted-foreground font-medium">Developers</span>
              </div>
              <div className="flex flex-col items-center justify-center space-y-1 border-x border-border">
                <Code className="h-4 w-4 text-primary mb-1" />
                <span className="text-xs font-bold text-foreground">12K+</span>
                <span className="text-[9px] text-muted-foreground font-medium">PRs Reviewed</span>
              </div>
              <div className="flex flex-col items-center justify-center space-y-1">
                <Star className="h-4 w-4 text-primary mb-1" />
                <span className="text-xs font-bold text-foreground">99.9%</span>
                <span className="text-[9px] text-muted-foreground font-medium">Accuracy</span>
              </div>
            </div>

            {/* Policy note */}
            <p className="text-[10px] text-muted-foreground leading-relaxed max-w-[280px] mx-auto pt-2">
              By continuing, you agree to our{" "}
              <a href="#" className="text-foreground/80 hover:text-foreground transition-colors underline decoration-primary">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="text-foreground/80 hover:text-foreground transition-colors underline decoration-primary">
                Privacy Policy
              </a>
            </p>
          </div>
        </div>
      </main>

      {/* ─── BOTTOM GLOWING WAVE ─── */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 overflow-hidden">
        {/* Glow backdrop */}
        <div
          className="absolute bottom-0 inset-x-0 h-28"
          style={{
            background:
              "radial-gradient(ellipse at bottom center, oklch(0.66 0.16 55 / 0.18) 0%, transparent 60%)",
            filter: "blur(30px)",
          }}
        />
        {/* Wavy lines SVG representation */}
        <svg className="absolute bottom-0 w-full h-24 text-primary/10 opacity-60" viewBox="0 0 1440 100" fill="none">
          <path d="M0,50 C150,90 300,10 450,50 C600,90 750,10 900,50 C1050,90 1200,10 1350,50 C1400,60 1440,70 1440,70 L1440,100 L0,100 Z" fill="url(#waveGrad)" />
          <defs>
            <linearGradient id="waveGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.1" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* ─── FOOTER ─── */}
      <footer className="relative z-20 w-full py-6 text-center border-t border-border bg-muted/50">
        <div className="flex items-center justify-center gap-2 text-[10px] text-muted-foreground/60 font-medium">
          <span>&lt;&gt;</span>
          <span>ReviewXCode © 2025</span>
          <span>&lt;&gt;</span>
        </div>
      </footer>
    </div>
  );
}
