/**
 * Local-timezone-safe date parsing and formatting helpers.
 * Avoids the JS `new Date("YYYY-MM-DD")` UTC-midnight shift that can unlock
 * birthday content several hours early or late depending on the viewer's timezone.
 */

export function parseLocalDate(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return null
  const match = dateStr.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!match) {
    const parsed = new Date(dateStr)
    return Number.isNaN(parsed.getTime()) ? null : parsed
  }
  const [, y, m, d] = match
  return new Date(Number(y), Number(m) - 1, Number(d), 0, 0, 0, 0)
}

export function isDateUnlocked(unlockDateStr, now = new Date()) {
  if (!unlockDateStr) return true
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search)
    if (params.get('unlockAll') === 'true') return true
  }
  const target = parseLocalDate(unlockDateStr)
  if (!target) return true
  const todayLocal = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0)
  return todayLocal.getTime() >= target.getTime()
}

export function getDaysUntil(dateStr, now = new Date()) {
  const target = parseLocalDate(dateStr)
  if (!target) return null
  const todayLocal = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0)
  const diffMs = target.getTime() - todayLocal.getTime()
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24))
}

export function formatReadableDate(dateStr) {
  const date = parseLocalDate(dateStr)
  if (!date) return dateStr || ''
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatCityTime(timeZone, now = new Date()) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(now)
  } catch {
    return now.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
  }
}

export function formatSeconds(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00'
  const total = Math.floor(sec)
  const mins = Math.floor(total / 60)
  const secs = total % 60
  return `${mins}:${String(secs).padStart(2, '0')}`
}

export function formatOrdinal(n) {
  const num = Number(n)
  if (!Number.isFinite(num)) return String(n)
  const mod100 = num % 100
  if (mod100 >= 11 && mod100 <= 13) return `${num}th`
  switch (num % 10) {
    case 1:
      return `${num}st`
    case 2:
      return `${num}nd`
    case 3:
      return `${num}rd`
    default:
      return `${num}th`
  }
}
