import { createHash } from "node:crypto";

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const submissionsByHash = new Map<string, RateLimitEntry>();
const WINDOW_MS = 60 * 60 * 1000;
const MAX_SUBMISSIONS = 5;

function purgeExpiredEntries(now: number) {
  for (const [hash, entry] of submissionsByHash) {
    if (entry.resetAt <= now) {
      submissionsByHash.delete(hash);
    }
  }
}

export function hashIp(ip: string) {
  const salt = process.env.RATE_LIMIT_SALT;

  if (!salt) {
    throw new Error("RATE_LIMIT_SALT is required.");
  }

  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

export function consumeRateLimit(ip: string) {
  const hash = hashIp(ip);
  const now = Date.now();
  purgeExpiredEntries(now);
  const existing = submissionsByHash.get(hash);

  if (!existing || existing.resetAt <= now) {
    submissionsByHash.set(hash, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, remaining: MAX_SUBMISSIONS - 1 };
  }

  if (existing.count >= MAX_SUBMISSIONS) {
    return { allowed: false, remaining: 0 };
  }

  existing.count += 1;
  return { allowed: true, remaining: MAX_SUBMISSIONS - existing.count };
}
