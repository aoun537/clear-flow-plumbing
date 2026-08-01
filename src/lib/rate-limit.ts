/**
 * Minimal in-memory rate limiter for the public quote form.
 *
 * CAVEAT: on serverless (Vercel) this state lives per-instance, so a determined
 * spammer hitting several cold instances can exceed the limit. It stops casual
 * abuse and accidental double-submits, which is what it's for. If you start
 * getting real spam, move to Upstash Redis (@upstash/ratelimit) — it's free at
 * this volume and shares state across instances.
 */

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

/** Drop expired buckets so the map can't grow unbounded on a warm instance. */
function sweep(now: number) {
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
}

export function isRateLimited(
  key: string,
  limit = 3,
  windowMs = 60 * 60 * 1000
): boolean {
  const now = Date.now();

  // Cheap opportunistic cleanup rather than a timer (which serverless kills).
  if (buckets.size > 500) sweep(now);

  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }

  bucket.count += 1;
  return bucket.count > limit;
}
