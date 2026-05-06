import type { Context } from 'hono';
import { getCityOffset } from '../lib/cities';

export function timeHandler(c: Context) {
  const now = new Date();
  const tz = c.req.query('tz');
  const result: Record<string, unknown> = {
    utc: now.toISOString(),
    timestamp: now.getTime(),
  };
  if (tz) {
    try {
      result.time = now.toLocaleString('zh-CN', { timeZone: tz });
      result.offset = getCityOffset({ tz } as any, now);
    } catch {
      return c.json({ error: 'Invalid timezone' }, 400);
    }
  }
  return c.json(result);
}
