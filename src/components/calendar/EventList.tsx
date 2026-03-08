import type { OshiEvent, Oshi } from '../../types'
import EventItem from './EventItem'

interface EventListProps {
  events: OshiEvent[]
  oshiMap: Record<string, Oshi>
  title: string
  emptyMessage: string
  onEdit: (e: OshiEvent) => void
  onDelete: (id: string) => void
}

export default function EventList({ events, oshiMap, title, emptyMessage, onEdit, onDelete }: EventListProps) {
  return (
    <div>
      <p className="px-4 py-2 text-xs font-semibold text-gray-400 bg-gray-50">{title}</p>
      {events.length === 0 ? (
        <div className="py-8 text-center text-sm text-gray-400">{emptyMessage}</div>
      ) : (
        <div className="divide-y divide-gray-50">
          {events.map((e) => (
            <EventItem
              key={e.id}
              event={e}
              oshi={oshiMap[e.oshiId]}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  )
}
