import { useState } from 'react'
import type { OshiEvent, EventType, Oshi } from '../../types'
import { EVENT_TYPE_LABELS } from '../../types'
import Input from '../ui/Input'
import TextArea from '../ui/TextArea'
import Button from '../ui/Button'
import { todayString } from '../../utils/dateUtils'

interface EventFormProps {
  oshis: Oshi[]
  initial?: Partial<OshiEvent>
  initialDate?: string
  onSubmit: (data: Omit<OshiEvent, 'id' | 'createdAt'>) => void
  onCancel: () => void
}

const TYPES = Object.entries(EVENT_TYPE_LABELS) as [EventType, string][]

export default function EventForm({ oshis, initial, initialDate, onSubmit, onCancel }: EventFormProps) {
  const [oshiId, setOshiId] = useState(initial?.oshiId ?? oshis[0]?.id ?? '')
  const [type, setType] = useState<EventType>(initial?.type ?? 'live')
  const [title, setTitle] = useState(initial?.title ?? '')
  const [date, setDate] = useState(initial?.date ?? initialDate ?? todayString())
  const [time, setTime] = useState(initial?.time ?? '')
  const [url, setUrl] = useState(initial?.url ?? '')
  const [notes, setNotes] = useState(initial?.notes ?? '')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!oshiId || !title.trim()) return
    onSubmit({
      oshiId,
      type,
      title: title.trim(),
      date,
      time: time || undefined,
      url: url.trim() || undefined,
      notes: notes.trim() || undefined,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* Oshi select */}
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

      {/* Type */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-gray-600">種類 *</label>
        <div className="grid grid-cols-3 gap-1.5">
          {TYPES.map(([t, label]) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`px-2 py-2 rounded-xl text-xs transition-colors ${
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
        placeholder="例: 4thライブ ツアー"
        required
      />
      <div className="grid grid-cols-2 gap-3">
        <Input
          label="日付 *"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
        <Input
          label="時刻"
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
      </div>
      <Input
        label="URL"
        type="url"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://..."
      />
      <TextArea
        label="メモ"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="チケット番号など..."
      />
      <div className="flex gap-3 pt-2">
        <Button type="button" variant="secondary" className="flex-1" onClick={onCancel}>
          キャンセル
        </Button>
        <Button type="submit" className="flex-1">
          {initial?.id ? '更新する' : '登録する'}
        </Button>
      </div>
    </form>
  )
}
