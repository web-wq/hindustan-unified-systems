import { Redis } from '@upstash/redis';
import { Ratelimit } from '@upstash/ratelimit';

const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

// Create a safe redis instance only if configured correctly
const redis = (redisUrl && redisUrl.startsWith('https://')) 
  ? new Redis({ url: redisUrl, token: redisToken! })
  : null;

export const loginRateLimiter = redis ? new Ratelimit({
  redis: redis,
  limiter: Ratelimit.slidingWindow(5, '10 s'),
  analytics: true,
  prefix: '@upstash/ratelimit',
}) : null;
