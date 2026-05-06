const clockEl = document.getElementById('clock')
const dateEl = document.getElementById('date')
const syncEl = document.getElementById('sync')
const tz = window.__CITY_TZ__

let serverOffset = 0

async function syncServerTime() {
  try {
    const t0 = Date.now()
    const res = await fetch('/api/time')
    const data = await res.json()
    const t1 = Date.now()
    const rtt = t1 - t0
    serverOffset = data.timestamp - (t0 + rtt / 2)
    if (syncEl) syncEl.textContent = `synced · RTT ${rtt}ms`
  } catch {
    serverOffset = 0
    if (syncEl) syncEl.textContent = 'offline'
  }
}

function tick() {
  const now = new Date(Date.now() + serverOffset)
  const timeStr = now.toLocaleTimeString('zh-CN', {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
  clockEl.textContent = timeStr

  const opts = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long', timeZone: tz }
  dateEl.textContent = now.toLocaleDateString('zh-CN', opts)
}

syncServerTime()
setInterval(syncServerTime, 60_000)
tick()
setInterval(tick, 1000)
