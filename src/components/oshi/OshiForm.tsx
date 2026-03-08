import { useState } from 'react'
import type { Oshi } from '../../types'
import { OSHI_PRESET_COLORS } from '../../types'
import Input from '../ui/Input'
import TextArea from '../ui/TextArea'
import Button from '../ui/Button'
import ColorPicker from '../ui/ColorPicker'
import Avatar from '../ui/Avatar'

interface OshiFormProps {
  initial?: Partial<Oshi>
  onSubmit: (data: Omit<Oshi, 'id' | 'createdAt'>) => void
  onCancel: () => void
}

export default function OshiForm({ initial, onSubmit, onCancel }: OshiFormProps) {
  const [name, setName] = useState(initial?.name ?? '')
  const [group, setGroup] = useState(initial?.group ?? '')
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl ?? '')
  const [color, setColor] = useState(initial?.color ?? OSHI_PRESET_COLORS[0].value)
  const [notes, setNotes] = useState(initial?.notes ?? '')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    onSubmit({ name: name.trim(), group: group.trim() || undefined, imageUrl: imageUrl.trim() || undefined, color, notes: notes.trim() || undefined })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* Preview */}
      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
        <Avatar name={name || '?'} color={color} imageUrl={imageUrl || undefined} size="lg" />
        <div>
          <p className="font-bold text-gray-800">{name || '推しの名前'}</p>
          {group && <p className="text-xs text-gray-400">{group}</p>}
        </div>
      </div>

      <Input
        label="名前 *"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="例: 大空スバル"
        required
      />
      <Input
        label="グループ・ユニット"
        value={group}
        onChange={(e) => setGroup(e.target.value)}
        placeholder="例: ホロライブ"
      />
      <Input
        label="画像URL"
        type="url"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
        placeholder="https://..."
      />
      <ColorPicker value={color} onChange={setColor} />
      <TextArea
        label="メモ"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="推しについてのメモ..."
      />
      <div className="flex gap-3 pt-2">
        <Button type="button" variant="secondary" className="flex-1" onClick={onCancel}>
          キャンセル
        </Button>
        <Button type="submit" className="flex-1" style={{ backgroundColor: color }}>
          {initial ? '更新する' : '登録する'}
        </Button>
      </div>
    </form>
  )
}
