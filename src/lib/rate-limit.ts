/**
 * In-memory fixed-window rate limiter.
 *
 * INTENT: This is a *placeholder*. It works fine on a single Node process and
 * is suitable for previewing rate-limiting behaviour locally, but a serverless
 * deployment (Vercel) will spread requests across isolated instances so this
 * map will not be shared. Before production, swap to a distributed store:
 *   - Upstash Redis (`@upstash/ratelimit`) — recommended for Vercel Edge.
 *   - Cloudflare KV / Durable Objects.
 *   - Your existing Redis cluster.
 *
 * The interface (`hit(key, limit, windowMs)` returning `{ok, remaining}`) is
 * the same shape Upstash exposes, so callers won't need to change.
 */

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

export interface RateLimitResult {
  ok: boolean;
  remaining: number;
  resetAt: number;
}

export function hit(
  key: string,
  limit: number,
  windowMs: number,
): RateLimitResult {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt < now) {
    const fresh = { count: 1, resetAt: now + windowMs };
    buckets.set(key, fresh);
    return { ok: true, remaining: limit - 1, resetAt: fresh.resetAt };
  }

  bucket.count += 1;
  const ok = bucket.count <= limit;
  return { ok, remaining: Math.max(0, limit - bucket.count), resetAt: bucket.resetAt };
}

/**
 * Best-effort client IP extraction. Order matters: Vercel/Cloudflare set
 * `x-real-ip` and `x-forwarded-for`, with the original client first in the
 * comma-separated list. NEVER trust these headers if your edge does not
 * explicitly strip + re-set them (otherwise spoofable).
 */
export function clientIp(headers: Headers): string {
  const xff = headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0]!.trim();
  return headers.get('x-real-ip') ?? 'unknown';
}
