import type { Context } from 'hono';
import { CITIES, getCityTime, getCityOffset } from '../lib/cities';

export function citiesHandler(c: Context) {
  const now = new Date();
  const list = CITIES.map((city) => ({
    ...city,
    time: getCityTime(city, now),
    offset: getCityOffset(city, now),
  }));
  return c.json(list);
}
