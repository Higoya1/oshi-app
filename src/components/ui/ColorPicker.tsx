import { Check } from 'lucide-react'
import { OSHI_PRESET_COLORS } from '../../types'
import { getContrastColor } from '../../utils/colorUtils'

interface ColorPickerProps {
  value: string
  onChange: (color: string) => void
}

export default function ColorPicker({ value, onChange }: ColorPickerProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-gray-600">推しカラー</label>
      <div className="grid grid-cols-6 gap-2">
        {OSHI_PRESET_COLORS.map((c) => (
          <button
            key={c.value}
            type="button"
            title={c.label}
            onClick={() => onChange(c.value)}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-110 active:scale-95 border-2"
            style={{
              backgroundColor: c.value,
              borderColor: value === c.value ? '#374151' : 'transparent',
            }}
            aria-label={c.label}
            aria-pressed={value === c.value}
          >
            {value === c.value && (
              <Check
                size={14}
                style={{ color: getContrastColor(c.value) }}
                strokeWidth={3}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
