import Badge from '../ui/Badge'
import type { Oshi } from '../../types'

interface OshiBadgeProps {
  oshi: Oshi
}

export default function OshiBadge({ oshi }: OshiBadgeProps) {
  return (
    <Badge color={oshi.color}>
      {oshi.name}
    </Badge>
  )
}
