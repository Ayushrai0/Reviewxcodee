export async function createWebhook(
  accessToken: string,
  fullName: string,
  webhookUrl: string
) {
  const response = await fetch(
    `https://api.github.com/repos/${fullName}/hooks`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: "web",
        active: true,
        events: ["push", "pull_request"],
        config: {
          url: webhookUrl,
          content_type: "json",
          insecure_ssl: "0",
        },
      }),
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to create webhook");
  }

  return response.json();
}
