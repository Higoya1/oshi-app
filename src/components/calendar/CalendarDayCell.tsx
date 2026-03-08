import type { OshiEvent, Oshi } from '../../types'

interface CalendarDayCellProps {
  day: number | null
  isToday: boolean
  isSelected: boolean
  events: OshiEvent[]
  oshiMap: Record<string, Oshi>
  dayOfWeek: number
  onClick: () => void
}

export default function CalendarDayCell({
  day,
  isToday,
  isSelected,
  events,
  oshiMap,
  dayOfWeek,
  onClick,
}: CalendarDayCellProps) {
  if (day === null) {
    return <div />
  }

  const dotColors = events.slice(0, 3).map((e) => oshiMap[e.oshiId]?.color ?? '#ccc')
  const extra = events.length - 3

  const dayNumColor =
    dayOfWeek === 0 ? 'text-red-500' :
    dayOfWeek === 6 ? 'text-blue-500' :
    'text-gray-700'

  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center py-1.5 rounded-xl transition-colors ${
        isSelected ? 'bg-oshi-pink/30' : isToday ? 'bg-gray-100' : 'hover:bg-gray-50'
      }`}
    >
      <span
        className={`text-xs font-medium ${isToday ? 'font-bold' : ''} ${
          isSelected ? 'text-gray-900' : dayNumColor
        }`}
      >
        {day}
      </span>
      <div className="flex gap-0.5 mt-0.5 h-2 items-center">
        {dotColors.map((color, i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: color }}
          />
        ))}
        {extra > 0 && (
          <span className="text-[8px] text-gray-400">+{extra}</span>
        )}
      </div>
    </button>
  )
}
