import { useState } from 'react'
import type { Activity, ActivityType, Oshi } from '../../types'
import { ACTIVITY_TYPE_LABELS } from '../../types'
import Input from '../ui/Input'
import TextArea from '../ui/TextArea'
import Button from '../ui/Button'
import { todayString } from '../../utils/dateUtils'

interface ActivityFormProps {
  oshis: Oshi[]
  initial?: Partial<Activity>
  lockedOshiId?: string
  onSubmit: (data: Omit<Activity, 'id' | 'createdAt'>) => void
  onCancel: () => void
}

const TYPES = Object.entries(ACTIVITY_TYPE_LABELS) as [ActivityType, string][]

export default function ActivityForm({ oshis, initial, lockedOshiId, onSubmit, onCancel }: ActivityFormProps) {
  const [oshiId, setOshiId] = useState(initial?.oshiId ?? lockedOshiId ?? oshis[0]?.id ?? '')
  const [type, setType] = useState<ActivityType>(initial?.type ?? 'concert')
  const [title, setTitle] = useState(initial?.title ?? '')
  const [date, setDate] = useState(initial?.date ?? todayString())
  const [amount, setAmount] = useState(initial?.amount !== undefined ? String(initial.amount) : '')
  const [venue, setVenue] = useState(initial?.venue ?? '')
  const [notes, setNotes] = useState(initial?.notes ?? '')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!oshiId || !title.trim()) return
    onSubmit({
      oshiId,
      type,
      title: title.trim(),
      date,
      amount: amount !== '' ? Number(amount) : undefined,
      venue: venue.trim() || undefined,
      notes: notes.trim() || undefined,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* Oshi select */}
      {!lockedOshiId && (
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-600">推し *</label>
          <select
            value={oshiId}
            onChange={(e) => setOshiId(e.target.value)}
            required
            className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-oshi-pink/50 bg-white"
          >
            {oshis.map((o) => (
              <option key={o.id} value={o.id}>{o.name}{o.group ? ` (${o.group})` : ''}</option>
            ))}
          </select>
        </div>
      )}

      {/* Type */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-gray-600">種類 *</label>
        <div className="grid grid-cols-2 gap-1.5">
          {TYPES.map(([t, label]) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`px-2 py-2 rounded-xl text-xs text-left transition-colors ${
                type === t
                  ? 'bg-oshi-pink/20 text-gray-800 font-semibold border border-oshi-pink/40'
                  : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <Input
        label="タイトル *"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="例: 3rdライブ 東京公演"
        required
      />
      <Input
        label="日付 *"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />
      <Input
        label="金額 (円)"
        type="number"
        min="0"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="例: 8800"
      />
      <Input
        label="会場 / URL"
        value={venue}
        onChange={(e) => setVenue(e.target.value)}
        placeholder="例: 東京国際フォーラム"
      />
      <TextArea
        label="メモ"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="感想など..."
      />
      <div className="flex gap-3 pt-2">
        <Button type="button" variant="secondary" className="flex-1" onClick={onCancel}>
          キャンセル
        </Button>
        <Button type="submit" className="flex-1">
          {initial?.id ? '更新する' : '記録する'}
        </Button>
      </div>
    </form>
  )
}
