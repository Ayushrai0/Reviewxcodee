/**
 * Per-user rate limiter.
 *
 * NOTE: In-memory rate limiting (Map) does NOT work across Vercel serverless
 * function instances. For production, replace this with an external store
 * such as Vercel KV (Upstash Redis) or a database-backed approach.
 *
 * Currently a pass-through — all requests are allowed.
 */

export function checkRateLimit(_userId: string): {
  allowed: boolean;
  retryAfterMs?: number;
} {
  return { allowed: true };
}
