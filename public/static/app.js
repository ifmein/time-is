const clockEl = document.getElementById('clock')
const dateEl = document.getElementById('date')
const syncEl = document.getElementById('sync')
const sunEl = document.getElementById('sun')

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
    if (syncEl) syncEl.textContent = 'offline · using local time'
  }
}

function getNow() {
  return new Date(Date.now() + serverOffset)
}

function pad(n) {
  return String(n).padStart(2, '0')
}

function tick() {
  const now = getNow()
  const h = pad(now.getHours())
  const m = pad(now.getMinutes())
  const s = pad(now.getSeconds())
  clockEl.innerHTML = `${h}<span class="sep">:</span>${m}<span class="sep">:</span>${s}`

  const opts = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }
  dateEl.textContent = now.toLocaleDateString('zh-CN', opts)
}

function updateCities() {
  const now = getNow()
  document.querySelectorAll('#cities .city').forEach(el => {
    const tz = el.dataset.tz
    if (!tz) return
    const timeEl = el.querySelector('.city-time')
    if (!timeEl) return
    timeEl.textContent = now.toLocaleTimeString('zh-CN', {
      timeZone: tz,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
  })
}

async function loadSun(lat, lng) {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
    const res = await fetch(`/api/sun?lat=${lat}&lng=${lng}&tz=${encodeURIComponent(tz)}`)
    const data = await res.json()
    if (data.error) return
    sunEl.innerHTML = `☀ ${data.sunrise} 日出 · ${data.sunset} 日落 · 日照 ${data.dayLength}`
  } catch {
    // ignore
  }
}

// init
syncServerTime()
setInterval(syncServerTime, 60_000)

tick()
updateCities()
setInterval(() => { tick(); updateCities() }, 1000)

// geolocation for sunrise/sunset
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    pos => loadSun(pos.coords.latitude, pos.coords.longitude),
    () => loadSun(39.9, 116.4) // fallback: Beijing
  )
} else {
  loadSun(39.9, 116.4)
}
