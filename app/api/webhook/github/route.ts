import { NextRequest, NextResponse } from "next/server";
import { reviewPullRequest } from "@/module/github/actions/review-pull-request";

export async function POST(req: NextRequest) {
  const payload = await req.json();
  const event = req.headers.get("x-github-event");

  console.log(`[webhook] GitHub webhook received: event=${event}, action=${payload.action}`);

  // Handle pull_request events
  if (event === "pull_request") {
    const action = payload.action as string;

    if (action === "opened" || action === "synchronize") {
      const fullName = payload.repository?.full_name as string;
      const prNumber = payload.pull_request?.number as number;

      if (!fullName || !prNumber) {
        console.error("[webhook] Missing repository or PR number in payload");
        return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
      }

      const [owner, repo] = fullName.split("/");

      console.log(`[webhook] PR #${prNumber} ${action} on ${fullName}`);

      try {
        await reviewPullRequest(owner, repo, prNumber);
        console.log(`[webhook] Review triggered for PR #${prNumber}`);
      } catch (error) {
        console.error(`[webhook] Failed to trigger review for PR #${prNumber}:`, error);
        // Don't fail the webhook response
      }
    }
  }

  return NextResponse.json({ received: true }, { status: 200 });
}
