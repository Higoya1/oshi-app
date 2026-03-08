import { useState } from 'react'
import { Trash2, Edit2, MoreVertical } from 'lucide-react'
import type { Activity, Oshi } from '../../types'
import ActivityTypeIcon from './ActivityTypeIcon'
import OshiBadge from '../oshi/OshiBadge'
import { formatDate } from '../../utils/dateUtils'
import ConfirmDialog from '../ui/ConfirmDialog'

interface ActivityItemProps {
  activity: Activity
  oshi?: Oshi
  onEdit: (a: Activity) => void
  onDelete: (id: string) => void
}

export default function ActivityItem({ activity, oshi, onEdit, onDelete }: ActivityItemProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)

  return (
    <>
      <div className="flex items-start gap-3 py-3 px-4 bg-white hover:bg-gray-50 transition-colors">
        <div className="w-9 h-9 rounded-xl bg-gray-50 flex items-center justify-center flex-shrink-0">
          <ActivityTypeIcon type={activity.type} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-800 truncate">{activity.title}</p>
          <p className="text-xs text-gray-400 mt-0.5">{formatDate(activity.date)}</p>
          {activity.venue && (
            <p className="text-xs text-gray-400 truncate">{activity.venue}</p>
          )}
          {oshi && (
            <div className="mt-1">
              <OshiBadge oshi={oshi} />
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {activity.amount !== undefined && (
            <span className="text-xs font-mono text-gray-600">¥{activity.amount.toLocaleString()}</span>
          )}
          <div className="relative">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="p-1.5 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="メニュー"
            >
              <MoreVertical size={14} className="text-gray-400" />
            </button>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 mt-1 bg-white rounded-xl shadow-lg py-1 z-20 min-w-[110px]">
                  <button
                    onClick={() => { setMenuOpen(false); onEdit(activity) }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <Edit2 size={13} /> 編集
                  </button>
                  <button
                    onClick={() => { setMenuOpen(false); setConfirmOpen(true) }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50"
                  >
                    <Trash2 size={13} /> 削除
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      <ConfirmDialog
        open={confirmOpen}
        title="活動記録を削除しますか？"
        onConfirm={() => { setConfirmOpen(false); onDelete(activity.id) }}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  )
}
