import type { ActivityType } from '../../types'

const icons: Record<ActivityType, string> = {
  concert:     '🎤',
  goods:       '🛍️',
  streaming:   '📺',
  fan_meeting: '🤝',
  cd_purchase: '💿',
  photo:       '📸',
  other:       '⭐',
}

export default function ActivityTypeIcon({ type }: { type: ActivityType }) {
  return <span className="text-lg leading-none">{icons[type]}</span>
}
