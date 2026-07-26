import Link from "next/link";
import { BookOpen, GitBranch, MessageSquare, Webhook, Settings, BarChart3, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Documentation — ReviewXCode",
  description: "Learn how to use ReviewXCode for AI-powered code reviews.",
};

const sections = [
  {
    icon: GitBranch,
    title: "Connecting Repositories",
    desc: "Link your GitHub repositories to start receiving AI-powered code reviews on every pull request.",
    steps: [
      "Sign in with your GitHub account",
      "Navigate to the Repositories page from the sidebar",
      "Browse your repositories and click 'Connect' on the one you want",
      "A webhook is automatically created to listen for new pull requests",
    ],
  },
  {
    icon: Database,
    title: "Codebase Indexing",
    desc: "Once connected, your repository's source code is indexed using RAG (Retrieval-Augmented Generation) with Pinecone vector storage.",
    steps: [
      "Repository tree is fetched recursively from GitHub",
      "Source files are filtered (code-only, excludes node_modules, build artifacts, etc.)",
      "Each file is embedded using Google Gemini embedding model",
      "Vectors are stored in Pinecone namespaced by repository ID",
    ],
  },
  {
    icon: MessageSquare,
    title: "AI Review Generation",
    desc: "When a pull request is opened or updated, ReviewXCode automatically generates a comprehensive review.",
    steps: [
      "PR diff and metadata are fetched from GitHub",
      "Relevant code context is retrieved from Pinecone (RAG)",
      "Google Gemini 2.5 Flash generates a structured review",
      "Review is posted as a comment on the PR and saved to your dashboard",
    ],
  },
  {
    icon: Webhook,
    title: "Webhook Integration",
    desc: "Webhooks are automatically configured when you connect a repository. No manual setup needed.",
    steps: [
      "A GitHub webhook is created on the repository",
      "Listens for pull_request (opened/synchronize) events",
      "Automatically triggers indexing on connection",
      "No manual configuration required",
    ],
  },
  {
    icon: BarChart3,
    title: "Dashboard & Analytics",
    desc: "Monitor your repositories, review history, and usage statistics from the dashboard.",
    steps: [
      "View repository activity and commit history",
      "Track AI review usage and plan limits",
      "Contribution activity calendar shows your coding patterns",
      "Monthly analytics display commits, PRs, and reviews",
    ],
  },
  {
    icon: Settings,
    title: "Managing Repositories",
    desc: "You can connect, disconnect, and manage your repositories from the settings page.",
    steps: [
      "View all connected repositories in Settings",
      "Disconnect individual repositories or all at once",
      "Webhooks are automatically cleaned up on disconnect",
      "Free plan: up to 2 repositories. Pro: unlimited.",
    ],
  },
];

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-4xl px-6 py-24">
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/5 px-3.5 py-1 text-xs font-medium text-muted-foreground mb-4">
            <BookOpen className="h-3.5 w-3.5" />
            Documentation
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">How ReviewXCode Works</h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about setting up and using AI-powered code reviews for your repositories.
          </p>
        </div>

        <div className="space-y-12">
          {sections.map((section) => (
            <div key={section.title} className="rounded-xl border border-border bg-card p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <section.icon className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">{section.title}</h2>
              </div>
              <p className="text-sm text-muted-foreground mb-6">{section.desc}</p>
              <ol className="space-y-3">
                {section.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-xs font-bold text-primary-foreground hover:bg-primary/90 transition-all"
          >
            Get Started
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
