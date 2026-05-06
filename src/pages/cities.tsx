import type { Context } from 'hono';
import { CITIES, getCityOffset } from '../lib/cities';

export function citiesPage(c: Context) {
  const groups: Record<string, typeof CITIES> = {};
  for (const city of CITIES) {
    const letter = city.nameEn[0].toUpperCase();
    if (!groups[letter]) groups[letter] = [];
    groups[letter].push(city);
  }
  const letters = Object.keys(groups).sort();

  return c.render(
    <>
      <header class="page-header">
        <a href="/">← 返回</a>
        <h1>城市与时区</h1>
      </header>
      <main class="directory">
        <input id="city-search" type="text" placeholder="搜索城市..." class="city-search" />
        <nav class="letter-index" id="letter-index">
          {letters.map((l) => (
            <a href={`#${l}`}>{l}</a>
          ))}
        </nav>
        <div class="dir-list" id="dir-list">
          {letters.map((l) => (
            <div class="dir-group">
              <h2 id={l}>{l}</h2>
              {groups[l].map((city) => (
                <div class="dir-city" data-tz={city.tz}>
                  <a href={`/city/${city.nameEn.toLowerCase().replace(/\s+/g, '-')}`}>
                    {city.name} {city.nameEn}
                  </a>
                  <span class="dir-offset">{getCityOffset(city, new Date())}</span>
                  <span class="dir-time">--:--</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </main>
      <script src="/static/citydir.js"></script>
    </>,
    { title: '城市目录 — Time.is' },
  );
}
