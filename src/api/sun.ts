import type { Context } from 'hono';
import { calcSun } from '../lib/sun';

export function sunHandler(c: Context) {
  const lat = parseFloat(c.req.query('lat') || '');
  const lng = parseFloat(c.req.query('lng') || '');
  const tz = c.req.query('tz') || 'UTC';
  if (isNaN(lat) || isNaN(lng)) {
    return c.json({ error: 'lat and lng are required' }, 400);
  }
  const now = new Date();
  const sun = calcSun(lat, lng, now);
  const fmtOpts: Intl.DateTimeFormatOptions = {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  };
  return c.json({
    sunrise: sun.sunrise.toLocaleTimeString('zh-CN', fmtOpts),
    sunset: sun.sunset.toLocaleTimeString('zh-CN', fmtOpts),
    dayLength: sun.dayLength,
    lat,
    lng,
    tz,
  });
}
