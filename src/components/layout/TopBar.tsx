interface TopBarProps {
  title: string
  subtitle?: string
}

export default function TopBar({ title, subtitle }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 bg-cream/90 backdrop-blur-sm border-b border-gray-100 px-5 py-3">
      <p className="text-lg font-bold text-gray-800 leading-tight">{title}</p>
      {subtitle && (
        <p className="text-xs text-gray-400">{subtitle}</p>
      )}
    </header>
  )
}
