const jpFmt = new Intl.DateTimeFormat('ja-JP', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
})

const jpMonthFmt = new Intl.DateTimeFormat('ja-JP', {
  year: 'numeric',
  month: 'long',
})

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00')
  return jpFmt.format(d)
}

export function formatMonthLabel(year: number, month: number): string {
  const d = new Date(year, month - 1, 1)
  return jpMonthFmt.format(d)
}

export function toDateString(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function todayString(): string {
  return toDateString(new Date())
}

export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate()
}

export function getFirstDayOfWeek(year: number, month: number): number {
  return new Date(year, month - 1, 1).getDay()
}
