// --- Countdown Timer ---
const cdDisplay = document.getElementById('cd-display')
const cdInput = document.getElementById('cd-input')
const cdStart = document.getElementById('cd-start')
const cdStop = document.getElementById('cd-stop')

let cdInterval = null
let cdEnd = 0

function fmtDuration(ms) {
  if (ms <= 0) return '00:00:00'
  const s = Math.floor(ms / 1000)
  const h = String(Math.floor(s / 3600)).padStart(2, '0')
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0')
  const sec = String(s % 60).padStart(2, '0')
  return `${h}:${m}:${sec}`
}

cdStart.onclick = () => {
  const parts = cdInput.value.split(':').map(Number)
  let ms = 0
  if (parts.length === 3) ms = (parts[0] * 3600 + parts[1] * 60 + parts[2]) * 1000
  else if (parts.length === 2) ms = (parts[0] * 60 + parts[1]) * 1000
  else ms = (Number(cdInput.value) || 0) * 1000
  if (ms <= 0) return
  cdEnd = Date.now() + ms
  clearInterval(cdInterval)
  cdInterval = setInterval(() => {
    const left = cdEnd - Date.now()
    cdDisplay.textContent = fmtDuration(left)
    if (left <= 0) { clearInterval(cdInterval); cdDisplay.textContent = '00:00:00' }
  }, 100)
}

cdStop.onclick = () => { clearInterval(cdInterval) }

// --- Stopwatch ---
const swDisplay = document.getElementById('sw-display')
const swStart = document.getElementById('sw-start')
const swStop = document.getElementById('sw-stop')
const swReset = document.getElementById('sw-reset')

let swInterval = null
let swStart_t = 0
let swElapsed = 0

function fmtMs(ms) {
  const m = String(Math.floor(ms / 60000)).padStart(2, '0')
  const s = String(Math.floor((ms % 60000) / 1000)).padStart(2, '0')
  const cs = String(Math.floor((ms % 1000) / 10)).padStart(2, '0')
  return `${m}:${s}.${cs}`
}

swStart.onclick = () => {
  swStart_t = Date.now() - swElapsed
  clearInterval(swInterval)
  swInterval = setInterval(() => {
    swElapsed = Date.now() - swStart_t
    swDisplay.textContent = fmtMs(swElapsed)
  }, 10)
}

swStop.onclick = () => { clearInterval(swInterval) }
swReset.onclick = () => { clearInterval(swInterval); swElapsed = 0; swDisplay.textContent = '00:00.00' }

// --- Unix Converter ---
const unixInput = document.getElementById('unix-input')
const unixResult = document.getElementById('unix-result')
const unixNow = document.getElementById('unix-now')

function updateUnixNow() {
  unixNow.textContent = `当前 Unix 时间戳: ${Math.floor(Date.now() / 1000)}`
}
updateUnixNow()
setInterval(updateUnixNow, 1000)

document.getElementById('unix-to-date').onclick = () => {
  const ts = Number(unixInput.value)
  if (!ts) return
  const d = new Date(ts > 1e11 ? ts : ts * 1000)
  unixResult.textContent = d.toLocaleString('zh-CN')
}

document.getElementById('date-to-unix').onclick = () => {
  const d = new Date(unixInput.value)
  if (isNaN(d.getTime())) { unixResult.textContent = '无效日期'; return }
  unixResult.textContent = `${Math.floor(d.getTime() / 1000)}`
}

// --- Week Number ---
const weekDisplay = document.getElementById('week-display')

function getWeekNumber(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()))
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7))
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1))
  return Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7)
}

const now = new Date()
const week = getWeekNumber(now)
weekDisplay.textContent = `${now.getFullYear()} 年第 ${week} 周`
