/**
 * Simple in-memory rate limiter using sliding window.
 * For production use Upstash Redis.
 */

const requests = new Map<string, number[]>();

export function rateLimit(
    key: string,
    limit: number,
    windowMs: number,
): { success: boolean; remaining: number } {
    const now = Date.now();
    const windowStart = now - windowMs;

    const timestamps = (requests.get(key) ?? []).filter((t) => t > windowStart);
    timestamps.push(now);
    requests.set(key, timestamps);

    const remaining = Math.max(0, limit - timestamps.length);
    return { success: timestamps.length <= limit, remaining };
}
