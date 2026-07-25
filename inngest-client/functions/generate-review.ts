import { inngest } from "@/inngest-client/client";
import { getPullRequestDiff, postReviewComment } from "@/lib/github/pull-request";
import { retrieveContext, generateReviewText } from "@/lib/gemini";
import prisma from "@/lib/db";

export const generateReview = inngest.createFunction(
  {
    id: "generate-review",
    triggers: [{ event: "pr.review.requested" }],
    concurrency: {
      limit: 5,
    },
  },
  async ({ event, step }) => {
    const { owner, repo, prNumber, accessToken, repositoryId, userId } =
      event.data as {
        owner: string;
        repo: string;
        prNumber: number;
        accessToken: string;
        repositoryId: string;
        userId: string;
      };

    const fullName = `${owner}/${repo}`;
    const prUrl = `https://github.com/${fullName}/pull/${prNumber}`;

    console.log(`[review] Started review for PR #${prNumber} on ${fullName}`);

    try {
      // Step 1: Fetch PR data
      const prData = await step.run("fetch-pr-data", async () => {
        console.log(`[review] Fetching PR #${prNumber} data...`);
        const data = await getPullRequestDiff(accessToken, owner, repo, prNumber);
        console.log(`[review] Fetched PR: "${data.title}"`);
        return data;
      });

      // Step 2: Retrieve RAG context
      const context = await step.run("retrieve-context", async () => {
        console.log(`[review] Retrieving context from codebase index...`);
        const query = `${prData.title}\n${prData.description}`;
        const ctx = await retrieveContext(repositoryId, query);
        console.log(`[review] Context retrieved`);
        return ctx;
      });

      // Step 3: Generate AI review
      const reviewText = await step.run("generate-ai-review", async () => {
        console.log(`[review] Generating AI review...`);
        const review = await generateReviewText(
          prData.diff,
          context,
          prData.title,
          prData.description
        );
        console.log(`[review] AI review generated (${review.length} chars)`);
        return review;
      });

      // Step 4: Post review as GitHub comment
      await step.run("post-github-comment", async () => {
        console.log(`[review] Posting review comment on PR #${prNumber}...`);

        const commentBody = `# 🤖 AI Code Review

Here's a detailed review of your Pull Request.

${reviewText}

---
*Powered by REVIEWXCODE*`;

        await postReviewComment(accessToken, owner, repo, prNumber, commentBody);
        console.log(`[review] Review comment posted`);
      });

      // Step 5: Save review to database
      await step.run("save-review", async () => {
        console.log(`[review] Saving review to database...`);
        await prisma.review.create({
          data: {
            repositoryId,
            prNumber,
            prTitle: prData.title,
            prUrl,
            review: reviewText,
            status: "COMPLETED",
          },
        });
        console.log(`[review] Review saved`);
      });

      console.log(`[review] Completed review for PR #${prNumber} on ${fullName}`);
      return { success: true, prNumber, prUrl };
    } catch (error) {
      console.error(`[review] Failed to review PR #${prNumber} on ${fullName}:`, error);

      // Save failed review
      try {
        await step.run("save-failed-review", async () => {
          const errorMessage = error instanceof Error ? error.message : "Unknown error";
          await prisma.review.create({
            data: {
              repositoryId,
              prNumber,
              prTitle: `PR #${prNumber}`,
              prUrl,
              review: `Review failed: ${errorMessage}`,
              status: "FAILED",
            },
          });
          console.log(`[review] Failed review saved to database`);
        });
      } catch (saveError) {
        console.error(`[review] Could not save failed review:`, saveError);
      }

      throw error;
    }
  }
);
