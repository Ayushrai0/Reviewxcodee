import Link from "next/link";
import { FileText, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Terms of Service — ReviewXCode",
  description: "ReviewXCode Terms of Service.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-3xl px-6 py-24">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/5 px-3.5 py-1 text-xs font-medium text-muted-foreground mb-4">
            <FileText className="h-3.5 w-3.5" />
            Terms of Service
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Terms of Service</h1>
          <p className="mt-4 text-sm text-muted-foreground">Last updated: July 2026</p>
        </div>

        <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">1. Acceptance of Terms</h2>
            <p>
              By using ReviewXCode, you agree to these Terms of Service. If you do not agree, 
              please do not use the service. We reserve the right to update these terms at any time.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">2. Service Description</h2>
            <p>
              ReviewXCode provides AI-powered code review services for GitHub repositories. 
              The service indexes your codebase and automatically generates reviews on pull 
              requests using artificial intelligence.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">3. User Responsibilities</h2>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>You must have the authority to connect the repositories you link</li>
              <li>You are responsible for maintaining the confidentiality of your account</li>
              <li>You agree not to use the service for any unlawful purpose</li>
              <li>You must comply with GitHub's Terms of Service</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">4. Subscriptions & Payments</h2>
            <p>
              ReviewXCode offers Free and Pro subscription plans. Pro plan payments are processed 
              through Razorpay. Subscriptions auto-renew monthly unless cancelled. Refunds are 
              handled on a case-by-case basis.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">5. Limitation of Liability</h2>
            <p>
              ReviewXCode provides AI-generated code reviews as a tool to assist developers. 
              Reviews are suggestions and should not be blindly followed. We are not responsible 
              for any issues arising from the use of AI-generated recommendations. The service 
              is provided &quot;as is&quot; without warranties of any kind.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">6. Termination</h2>
            <p>
              We reserve the right to suspend or terminate accounts that violate these terms 
              or engage in abusive behavior. You may cancel your subscription at any time 
              from the settings page.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">7. Governing Law</h2>
            <p>
              These terms are governed by the laws of India. Any disputes shall be resolved 
              in the courts of Bangalore, Karnataka.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">8. Contact</h2>
            <p>
              For questions about these terms, contact us at legal@reviewxcode.app.
            </p>
          </section>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Back to Home
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
