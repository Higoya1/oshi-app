import type { Oshi } from '../../types'
import { hexToRgba } from '../../utils/colorUtils'

interface OshiSelectorProps {
  oshis: Oshi[]
  selectedId: string | null
  onSelect: (id: string | null) => void
}

export default function OshiSelector({ oshis, selectedId, onSelect }: OshiSelectorProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
      <button
        onClick={() => onSelect(null)}
        className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
          selectedId === null
            ? 'bg-gray-800 text-white'
            : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
        }`}
      >
        全員
      </button>
      {oshis.map((o) => (
        <button
          key={o.id}
          onClick={() => onSelect(o.id)}
          className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all"
          style={
            selectedId === o.id
              ? { backgroundColor: o.color, color: '#1a1a1a' }
              : { backgroundColor: hexToRgba(o.color, 0.2), color: '#4b5563' }
          }
        >
          {o.name}
        </button>
      ))}
    </div>
  )
}
