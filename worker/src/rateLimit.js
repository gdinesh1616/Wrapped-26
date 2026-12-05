const DEFAULT_MAX_REQUESTS = 5
const DEFAULT_WINDOW_MS = 10 * 60 * 1000
const MAX_TRACKED_KEYS = 5000

/**
 * Creates a sliding-window per-key rate limiter.
 * Also delegates to Cloudflare's native RATE_LIMITER binding if configured on `env`.
 */
export function createRateLimiter(options = {}) {
  const buckets = new Map()

  return async function checkRateLimit(key, env = {}, now = Date.now()) {
    // Prefer Cloudflare native Rate Limiting binding if provided in wrangler.toml
    if (env.RATE_LIMITER && typeof env.RATE_LIMITER.limit === 'function') {
      const outcome = await env.RATE_LIMITER.limit({ key })
      return {
        allowed: Boolean(outcome?.success),
        retryAfterSeconds: outcome?.success ? 0 : 60,
      }
    }

    const maxRequests =
      Number(options.maxRequests ?? env.RATE_LIMIT_MAX) || DEFAULT_MAX_REQUESTS
    const windowMs =
      Number(options.windowMs ?? env.RATE_LIMIT_WINDOW_MS) || DEFAULT_WINDOW_MS

    const timestamps = (buckets.get(key) || []).filter((ts) => now - ts < windowMs)

    if (timestamps.length >= maxRequests) {
      const oldest = timestamps[0]
      const retryAfterSeconds = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000))
      buckets.set(key, timestamps)
      return { allowed: false, retryAfterSeconds }
    }

    timestamps.push(now)
    buckets.set(key, timestamps)

    // Keep map bounded cleanly in long-lived isolates
    if (buckets.size > MAX_TRACKED_KEYS) {
      for (const [entryKey, entryTimestamps] of buckets.entries()) {
        if (!entryTimestamps.some((ts) => now - ts < windowMs)) {
          buckets.delete(entryKey)
        }
      }
    }

    return { allowed: true, retryAfterSeconds: 0 }
  }
}
