import type { Oshi } from '../../types'
import OshiCard from './OshiCard'
import EmptyState from '../ui/EmptyState'

interface OshiGridProps {
  oshis: Oshi[]
  getActivityCount: (oshiId: string) => number
  getTotalSpending: (oshiId: string) => number
  onEdit: (oshi: Oshi) => void
  onDelete: (id: string) => void
}

export default function OshiGrid({ oshis, getActivityCount, getTotalSpending, onEdit, onDelete }: OshiGridProps) {
  if (oshis.length === 0) {
    return (
      <EmptyState
        emoji="⭐"
        title="まだ推しが登録されていません"
        description="右下の + ボタンから最初の推しを登録しよう！"
      />
    )
  }

  return (
    <div className="grid grid-cols-2 gap-3 p-4">
      {oshis.map((oshi) => (
        <OshiCard
          key={oshi.id}
          oshi={oshi}
          activityCount={getActivityCount(oshi.id)}
          totalSpending={getTotalSpending(oshi.id)}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
