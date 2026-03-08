import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { OshiEvent, Oshi } from '../../types'
import CalendarDayCell from './CalendarDayCell'
import { getDaysInMonth, getFirstDayOfWeek, formatMonthLabel, toDateString } from '../../utils/dateUtils'

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土']

interface CalendarGridProps {
  year: number
  month: number
  events: OshiEvent[]
  oshiMap: Record<string, Oshi>
  selectedDate: string | null
  onSelectDate: (date: string) => void
  onPrev: () => void
  onNext: () => void
}

export default function CalendarGrid({
  year,
  month,
  events,
  oshiMap,
  selectedDate,
  onSelectDate,
  onPrev,
  onNext,
}: CalendarGridProps) {
  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfWeek(year, month)
  const today = toDateString(new Date())

  const eventsByDay: Record<number, OshiEvent[]> = {}
  for (const e of events) {
    const d = parseInt(e.date.slice(8, 10), 10)
    if (!eventsByDay[d]) eventsByDay[d] = []
    eventsByDay[d].push(e)
  }

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]

  // Pad to complete last row
  while (cells.length % 7 !== 0) cells.push(null)

  return (
    <div className="bg-white rounded-2xl shadow-card mx-4 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-50">
        <button onClick={onPrev} className="p-1.5 rounded-full hover:bg-gray-100" aria-label="前の月">
          <ChevronLeft size={18} className="text-gray-600" />
        </button>
        <span className="text-sm font-bold text-gray-800">{formatMonthLabel(year, month)}</span>
        <button onClick={onNext} className="p-1.5 rounded-full hover:bg-gray-100" aria-label="次の月">
          <ChevronRight size={18} className="text-gray-600" />
        </button>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 px-2 pt-2">
        {WEEKDAYS.map((d, i) => (
          <div
            key={d}
            className={`text-center text-[10px] font-semibold pb-1 ${
              i === 0 ? 'text-red-400' : i === 6 ? 'text-blue-400' : 'text-gray-400'
            }`}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Days */}
      <div className="grid grid-cols-7 gap-0.5 px-2 pb-2">
        {cells.map((day, i) => {
          const dateStr = day ? `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}` : ''
          return (
            <CalendarDayCell
              key={i}
              day={day}
              isToday={dateStr === today}
              isSelected={dateStr === selectedDate}
              events={day ? (eventsByDay[day] ?? []) : []}
              oshiMap={oshiMap}
              dayOfWeek={i % 7}
              onClick={() => day && onSelectDate(dateStr)}
            />
          )
        })}
      </div>
    </div>
  )
}
