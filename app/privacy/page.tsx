import Link from "next/link";
import { Shield, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Privacy Policy — ReviewXCode",
  description: "ReviewXCode Privacy Policy — how we handle your data.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-3xl px-6 py-24">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/5 px-3.5 py-1 text-xs font-medium text-muted-foreground mb-4">
            <Shield className="h-3.5 w-3.5" />
            Privacy Policy
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Privacy Policy</h1>
          <p className="mt-4 text-sm text-muted-foreground">Last updated: July 2026</p>
        </div>

        <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">1. Information We Collect</h2>
            <p>
              When you sign in with GitHub, we collect your GitHub profile information (name, email, avatar) and 
              repository metadata (repository names, pull request data, and code content). We only access 
              repositories you explicitly choose to connect.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">2. How We Use Your Information</h2>
            <p>We use the collected information to:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Provide AI-powered code review services</li>
              <li>Index your codebase for semantic understanding (RAG)</li>
              <li>Generate and post review comments on your pull requests</li>
              <li>Display analytics and usage statistics on your dashboard</li>
              <li>Process subscription payments via Razorpay</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">3. Data Storage & Security</h2>
            <p>
              Your code embeddings are stored in Pinecone vector database. Source code is temporarily 
              processed during indexing and is not permanently stored on our servers. Authentication 
              data is handled securely through Better Auth with encrypted sessions. All data is 
              transmitted over HTTPS.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">4. Third-Party Services</h2>
            <p>We use the following third-party services:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li><strong>GitHub</strong> — Authentication and repository access via OAuth</li>
              <li><strong>Google Gemini</strong> — AI-powered code review generation</li>
              <li><strong>Pinecone</strong> — Vector storage for codebase embeddings</li>
              <li><strong>Razorpay</strong> — Subscription payment processing</li>
              <li><strong>Neon</strong> — PostgreSQL database hosting</li>
              <li><strong>Inngest</strong> — Background job processing</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">5. Data Retention</h2>
            <p>
              We retain your data for as long as your account is active. If you delete your account, 
              your data is removed within 30 days. Vector embeddings in Pinecone are deleted when 
              you disconnect a repository.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">6. Your Rights</h2>
            <p>
              You have the right to access, correct, or delete your personal data at any time. 
              Contact us at privacy@reviewxcode.app for data-related requests. You can disconnect 
              any repository or delete your account from the settings page.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">7. Contact</h2>
            <p>
              For privacy-related inquiries, contact us at privacy@reviewxcode.app.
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
