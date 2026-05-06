// Update city times every second
function updateTimes() {
  const now = new Date()
  document.querySelectorAll('.dir-city').forEach(el => {
    const tz = el.dataset.tz
    if (!tz) return
    const timeEl = el.querySelector('.dir-time')
    if (!timeEl) return
    timeEl.textContent = now.toLocaleTimeString('zh-CN', {
      timeZone: tz,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
  })
}

updateTimes()
setInterval(updateTimes, 1000)

// Search filter
const searchInput = document.getElementById('city-search')
const dirList = document.getElementById('dir-list')
const letterIndex = document.getElementById('letter-index')

if (searchInput) {
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase()
    const cities = dirList.querySelectorAll('.dir-city')
    const groups = dirList.querySelectorAll('.dir-group')

    if (!q) {
      cities.forEach(el => el.style.display = '')
      groups.forEach(el => el.style.display = '')
      letterIndex.style.display = ''
      return
    }

    letterIndex.style.display = 'none'

    groups.forEach(group => {
      const items = group.querySelectorAll('.dir-city')
      let hasVisible = false
      items.forEach(el => {
        const text = el.textContent.toLowerCase()
        if (text.includes(q)) {
          el.style.display = ''
          hasVisible = true
        } else {
          el.style.display = 'none'
        }
      })
      group.style.display = hasVisible ? '' : 'none'
    })
  })
}
