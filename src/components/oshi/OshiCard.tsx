import { useState } from 'react'
import { MoreVertical, Edit2, Trash2 } from 'lucide-react'
import type { Oshi } from '../../types'
import Avatar from '../ui/Avatar'
import ConfirmDialog from '../ui/ConfirmDialog'
import { hexToRgba } from '../../utils/colorUtils'

interface OshiCardProps {
  oshi: Oshi
  activityCount: number
  totalSpending: number
  onEdit: (oshi: Oshi) => void
  onDelete: (id: string) => void
}

export default function OshiCard({ oshi, activityCount, totalSpending, onEdit, onDelete }: OshiCardProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)

  return (
    <>
      <div
        className="bg-white rounded-2xl shadow-card overflow-hidden transition-shadow hover:shadow-card-hover"
      >
        {/* Color header */}
        <div
          className="h-16 flex items-end px-4 pb-2"
          style={{ background: `linear-gradient(135deg, ${oshi.color}, ${hexToRgba(oshi.color, 0.6)})` }}
        >
          <div className="flex-1" />
          <div className="relative">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="p-1.5 rounded-full bg-white/30 hover:bg-white/50 transition-colors"
              aria-label="メニュー"
            >
              <MoreVertical size={16} className="text-white" />
            </button>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 mt-1 bg-white rounded-xl shadow-lg py-1 z-20 min-w-[120px]">
                  <button
                    onClick={() => { setMenuOpen(false); onEdit(oshi) }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <Edit2 size={14} /> 編集
                  </button>
                  <button
                    onClick={() => { setMenuOpen(false); setConfirmOpen(true) }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50"
                  >
                    <Trash2 size={14} /> 削除
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="px-4 py-3 -mt-6 relative">
          <Avatar name={oshi.name} color={oshi.color} imageUrl={oshi.imageUrl} size="md" />
          <div className="mt-2">
            <p className="font-bold text-gray-800 text-sm">{oshi.name}</p>
            {oshi.group && (
              <p className="text-xs text-gray-400">{oshi.group}</p>
            )}
          </div>
          <div className="mt-3 flex gap-2 text-xs text-gray-500">
            <span
              className="px-2 py-0.5 rounded-full font-medium"
              style={{ backgroundColor: hexToRgba(oshi.color, 0.15), color: oshi.color }}
            >
              {activityCount}回の活動
            </span>
            {totalSpending > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-gray-100 font-mono">
                ¥{totalSpending.toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title={`${oshi.name}を削除しますか？`}
        description="関連する活動記録・イベントもすべて削除されます。"
        onConfirm={() => { setConfirmOpen(false); onDelete(oshi.id) }}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  )
}
