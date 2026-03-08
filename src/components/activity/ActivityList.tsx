import type { Activity, Oshi } from '../../types'
import ActivityItem from './ActivityItem'
import EmptyState from '../ui/EmptyState'

interface ActivityListProps {
  activities: Activity[]
  oshiMap: Record<string, Oshi>
  showOshiBadge?: boolean
  onEdit: (a: Activity) => void
  onDelete: (id: string) => void
}

export default function ActivityList({ activities, oshiMap, showOshiBadge = true, onEdit, onDelete }: ActivityListProps) {
  if (activities.length === 0) {
    return (
      <EmptyState
        emoji="📝"
        title="まだ活動記録がありません"
        description="右下の + ボタンから活動を記録しよう！"
      />
    )
  }

  const sorted = [...activities].sort((a, b) => b.date.localeCompare(a.date))

  // Group by YYYY-MM
  const groups: Map<string, Activity[]> = new Map()
  for (const a of sorted) {
    const key = a.date.slice(0, 7)
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key)!.push(a)
  }

  return (
    <div className="divide-y divide-gray-50">
      {[...groups.entries()].map(([monthKey, items]) => {
        const [y, m] = monthKey.split('-').map(Number)
        const label = `${y}年${m}月`
        return (
          <div key={monthKey}>
            <p className="px-4 py-2 text-xs font-semibold text-gray-400 bg-gray-50 sticky top-[57px] z-10">
              {label}
            </p>
            {items.map((a) => (
              <ActivityItem
                key={a.id}
                activity={a}
                oshi={showOshiBadge ? oshiMap[a.oshiId] : undefined}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        )
      })}
    </div>
  )
}
