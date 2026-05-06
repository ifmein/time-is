import type { Context } from 'hono';

export function toolsPage(c: Context) {
  return c.render(
    <>
      <header class="page-header">
        <a href="/">← 返回</a>
        <h1>时间工具</h1>
      </header>
      <main class="tools">
        <section class="tool-card">
          <h2>倒计时</h2>
          <div id="cd-display" class="tool-display">
            00:00:00
          </div>
          <div class="tool-controls">
            <input id="cd-input" type="text" placeholder="HH:MM:SS 或 秒数" />
            <button id="cd-start">开始</button>
            <button id="cd-stop">停止</button>
          </div>
        </section>

        <section class="tool-card">
          <h2>秒表</h2>
          <div id="sw-display" class="tool-display">
            00:00.00
          </div>
          <div class="tool-controls">
            <button id="sw-start">开始</button>
            <button id="sw-stop">停止</button>
            <button id="sw-reset">重置</button>
          </div>
        </section>

        <section class="tool-card">
          <h2>Unix 时间戳转换</h2>
          <p id="unix-now" class="tool-hint"></p>
          <div class="tool-controls">
            <input id="unix-input" type="text" placeholder="时间戳或日期字符串" />
            <button id="unix-to-date">时间戳→日期</button>
            <button id="date-to-unix">日期→时间戳</button>
          </div>
          <div id="unix-result" class="tool-result"></div>
        </section>

        <section class="tool-card">
          <h2>周数查询</h2>
          <div id="week-display" class="tool-display"></div>
        </section>
      </main>
      <script src="/static/tools.js"></script>
    </>,
    { title: '工具 — Time.is' },
  );
}
