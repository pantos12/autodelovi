import { createHmac, timingSafeEqual } from 'crypto';

const secret = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.STRIPE_SECRET_KEY || 'dev-fallback-secret';

export function signOrderToken(orderId: string): string {
  return createHmac('sha256', secret).update(orderId).digest('hex').slice(0, 16);
}

export function verifyOrderToken(orderId: string, token: string): boolean {
  const expected = signOrderToken(orderId);
  if (token.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(token), Buffer.from(expected));
}
