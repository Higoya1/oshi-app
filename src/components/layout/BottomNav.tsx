import { NavLink } from 'react-router-dom'
import { Star, BookOpen, Calendar } from 'lucide-react'

const tabs = [
  { to: '/oshi',     icon: Star,     label: '推し' },
  { to: '/activity', icon: BookOpen, label: '活動' },
  { to: '/calendar', icon: Calendar, label: 'カレンダー' },
]

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-gray-100 flex z-40 safe-bottom">
      {tabs.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex-1 flex flex-col items-center py-2 gap-0.5 transition-colors ${
              isActive
                ? 'text-oshi-pink'
                : 'text-gray-400 hover:text-gray-600'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <Icon
                size={22}
                strokeWidth={isActive ? 2.5 : 1.8}
                fill={isActive ? 'currentColor' : 'none'}
              />
              <span className="text-[10px] font-medium">{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
