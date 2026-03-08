interface StatsBarProps {
  total: number
  thisMonth: number
  spending: number
  oshiColor?: string
}

export default function StatsBar({ total, thisMonth, spending, oshiColor }: StatsBarProps) {
  const bg = oshiColor ? oshiColor + '22' : '#f3f4f6'
  const textColor = oshiColor ?? '#6b7280'

  const stats = [
    { label: '合計', value: `${total}回` },
    { label: '今月', value: `${thisMonth}回` },
    { label: '総額', value: `¥${spending.toLocaleString()}` },
  ]

  return (
    <div className="flex gap-2 px-4 py-3 overflow-x-auto no-scrollbar">
      {stats.map((s) => (
        <div
          key={s.label}
          className="flex-shrink-0 px-3 py-2 rounded-xl text-center"
          style={{ backgroundColor: bg }}
        >
          <p className="text-xs text-gray-400">{s.label}</p>
          <p className="text-sm font-bold font-mono" style={{ color: textColor }}>{s.value}</p>
        </div>
      ))}
    </div>
  )
}
