import Link from "next/link";
import { Mail, MessageSquare, Clock, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Support — ReviewXCode",
  description: "Get help with ReviewXCode. Contact our support team.",
};

const faqs = [
  {
    q: "How do I connect my GitHub repository?",
    a: "Sign in with GitHub, go to the Repositories page, and click 'Connect' on any repository. A webhook is automatically created.",
  },
  {
    q: "How many repositories can I connect?",
    a: "The Free plan allows up to 2 repositories. Upgrade to Pro for unlimited connections.",
  },
  {
    q: "How does the AI review work?",
    a: "When a PR is opened, ReviewXCode fetches your codebase context using RAG, then generates a detailed review with Gemini AI.",
  },
  {
    q: "Can I disconnect a repository?",
    a: "Yes, go to Settings → Repository List and click Disconnect. The webhook is automatically removed.",
  },
  {
    q: "How do I upgrade to Pro?",
    a: "Go to the Subscription page from the sidebar. Select the Pro plan and complete payment via Razorpay.",
  },
  {
    q: "What happens to my data if I cancel?",
    a: "Your data remains intact. You'll be downgraded to the Free plan at the end of the billing period.",
  },
];

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-4xl px-6 py-24">
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/5 px-3.5 py-1 text-xs font-medium text-muted-foreground mb-4">
            <MessageSquare className="h-3.5 w-3.5" />
            Support
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">How can we help?</h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions or reach out to our team.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 mb-16">
          {faqs.map((faq) => (
            <div key={faq.q} className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-sm font-semibold text-foreground mb-2">{faq.q}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-border bg-card p-8 text-center">
          <Mail className="h-8 w-8 text-primary mx-auto mb-4" />
          <h2 className="text-lg font-semibold text-foreground mb-2">Still need help?</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Our team typically responds within 24 hours.
          </p>
          <a
            href="mailto:support@reviewxcode.app"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-xs font-bold text-primary-foreground hover:bg-primary/90 transition-all"
          >
            <Mail className="h-3.5 w-3.5" />
            Email Support
          </a>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Back to Dashboard
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
