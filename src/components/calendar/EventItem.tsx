import { useState } from 'react'
import { ExternalLink, Trash2, Edit2, MoreVertical } from 'lucide-react'
import type { OshiEvent, Oshi } from '../../types'
import { EVENT_TYPE_LABELS } from '../../types'
import OshiBadge from '../oshi/OshiBadge'
import { formatDate } from '../../utils/dateUtils'
import ConfirmDialog from '../ui/ConfirmDialog'

const eventIcons: Record<string, string> = {
  live: '🎤',
  release: '💿',
  fan_meeting: '🤝',
  stream: '📺',
  birthday: '🎂',
  other: '⭐',
}

interface EventItemProps {
  event: OshiEvent
  oshi?: Oshi
  onEdit: (e: OshiEvent) => void
  onDelete: (id: string) => void
}

export default function EventItem({ event, oshi, onEdit, onDelete }: EventItemProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)

  return (
    <>
      <div className="flex items-start gap-3 py-3 px-4 bg-white hover:bg-gray-50 transition-colors">
        <div className="w-9 h-9 rounded-xl bg-gray-50 flex items-center justify-center flex-shrink-0 text-lg">
          {eventIcons[event.type] ?? '⭐'}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-800 truncate">{event.title}</p>
          <p className="text-xs text-gray-400 mt-0.5">
            {formatDate(event.date)}{event.time ? ` ${event.time}` : ''}
          </p>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">
              {EVENT_TYPE_LABELS[event.type]}
            </span>
            {oshi && <OshiBadge oshi={oshi} />}
            {event.url && (
              <a
                href={event.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-oshi-blue flex items-center gap-0.5 text-xs text-blue-400"
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink size={10} />
                リンク
              </a>
            )}
          </div>
        </div>
        <div className="relative flex-shrink-0">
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
                  onClick={() => { setMenuOpen(false); onEdit(event) }}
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
      <ConfirmDialog
        open={confirmOpen}
        title="イベントを削除しますか？"
        onConfirm={() => { setConfirmOpen(false); onDelete(event.id) }}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  )
}
