import type { Context } from 'hono';
import { CITIES } from '../lib/cities';

export function cityPage(c: Context) {
  const slug = c.req.param('slug');
  const city = CITIES.find((ci) => ci.nameEn.toLowerCase().replace(/\s+/g, '-') === slug);
  if (!city) return c.text('City not found', 404);

  return c.render(
    <>
      <header class="page-header">
        <a href="/">← 返回</a>
        <a href="/cities">城市目录</a>
      </header>
      <main>
        <div id="location">
          {city.name} · {city.country}
        </div>
        <h1 id="clock">--:--:--</h1>
        <p id="date"></p>
        <p id="sync"></p>
      </main>
      <script dangerouslySetInnerHTML={{ __html: `window.__CITY_TZ__ = "${city.tz}";` }}></script>
      <script src="/static/citypage.js"></script>
    </>,
    { title: `${city.name} 时间 — Time.is` },
  );
}
