import Link from "next/link";
import { Cookie, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Cookie Policy — ReviewXCode",
  description: "ReviewXCode Cookie Policy — how we use cookies.",
};

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-3xl px-6 py-24">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/5 px-3.5 py-1 text-xs font-medium text-muted-foreground mb-4">
            <Cookie className="h-3.5 w-3.5" />
            Cookie Policy
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Cookie Policy</h1>
          <p className="mt-4 text-sm text-muted-foreground">Last updated: July 2026</p>
        </div>

        <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">1. What Are Cookies</h2>
            <p>
              Cookies are small text files stored on your device by your web browser. They help 
              websites remember your preferences and provide a better browsing experience.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">2. How We Use Cookies</h2>
            <p>ReviewXCode uses cookies for the following purposes:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li><strong>Authentication</strong> — Session cookies to keep you signed in</li>
              <li><strong>Theme Preference</strong> — Remembers your dark/light mode selection</li>
              <li><strong>Sidebar State</strong> — Remembers whether the sidebar is collapsed</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">3. Types of Cookies We Use</h2>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li><strong>Essential Cookies</strong> — Required for the website to function (session management, authentication)</li>
              <li><strong>Preference Cookies</strong> — Remember your settings (theme, sidebar state)</li>
            </ul>
            <p className="mt-3">
              We do <strong>not</strong> use tracking cookies, advertising cookies, or third-party analytics cookies.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">4. Managing Cookies</h2>
            <p>
              You can control cookies through your browser settings. Most browsers allow you to 
              block or delete cookies. Note that disabling essential cookies may affect the 
              functionality of ReviewXCode.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">5. Third-Party Cookies</h2>
            <p>
              We do not use any third-party cookies. Services like GitHub OAuth and Razorpay 
              may set their own cookies when you interact with their authentication or payment 
              flows, which are governed by their respective privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">6. Updates to This Policy</h2>
            <p>
              We may update this Cookie Policy from time to time. Changes will be posted on 
              this page with an updated revision date.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">7. Contact</h2>
            <p>
              For questions about our cookie usage, contact us at privacy@reviewxcode.app.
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
