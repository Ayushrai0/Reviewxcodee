import { Octokit } from "octokit";

interface PullRequestData {
  title: string;
  description: string;
  diff: string;
}

/**
 * Fetch a pull request's title, description, and diff.
 * Uses Octokit REST API.
 */
export async function getPullRequestDiff(
  accessToken: string,
  owner: string,
  repo: string,
  prNumber: number
): Promise<PullRequestData> {
  const octokit = new Octokit({ auth: accessToken });

  // Fetch PR metadata
  const { data: pr } = await octokit.rest.pulls.get({
    owner,
    repo,
    pull_number: prNumber,
  });

  // Fetch PR diff
  const { data: diff } = await octokit.rest.pulls.get({
    owner,
    repo,
    pull_number: prNumber,
    mediaType: { format: "diff" },
  });

  return {
    title: pr.title,
    description: pr.body || "",
    diff: diff as unknown as string,
  };
}

/**
 * Post a review comment on a GitHub Pull Request.
 */
export async function postReviewComment(
  accessToken: string,
  owner: string,
  repo: string,
  prNumber: number,
  body: string
): Promise<void> {
  const octokit = new Octokit({ auth: accessToken });

  await octokit.rest.issues.createComment({
    owner,
    repo,
    issue_number: prNumber,
    body,
  });

  console.log(`[review] Posted review comment on PR #${prNumber}`);
}
