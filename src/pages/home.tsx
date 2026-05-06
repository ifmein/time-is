import type { Context } from 'hono';
import { FEATURED } from '../lib/cities';

export function homePage(c: Context) {
  return c.render(
    <>
      <main>
        <div id="location">本地时间</div>
        <h1 id="clock">--:--:--</h1>
        <p id="date"></p>
        <div id="sun" class="sun-info"></div>
        <p id="sync"></p>
        <div class="cities" id="cities">
          {FEATURED.map((city) => (
            <div class="city" data-tz={city.tz}>
              <div class="city-name">{city.name}</div>
              <div class="city-time">--:--</div>
            </div>
          ))}
        </div>
        <div class="nav-links">
          <a href="/cities">城市与时区</a>
          <a href="/tools">时间工具</a>
        </div>
      </main>
      <script src="/static/app.js"></script>
    </>,
    { title: 'Time.is — 精确时间' },
  );
}
