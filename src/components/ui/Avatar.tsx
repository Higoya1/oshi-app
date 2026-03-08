import { useState } from 'react'
import { getContrastColor } from '../../utils/colorUtils'

interface AvatarProps {
  name: string
  color: string
  imageUrl?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

const sizeMap = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-12 h-12 text-sm',
  lg: 'w-16 h-16 text-base',
  xl: 'w-24 h-24 text-xl',
}

export default function Avatar({ name, color, imageUrl, size = 'md' }: AvatarProps) {
  const [imgError, setImgError] = useState(false)
  const initial = name.charAt(0) || '?'
  const textColor = getContrastColor(color)
  const sizeClass = sizeMap[size]

  if (imageUrl && !imgError) {
    return (
      <div
        className={`${sizeClass} rounded-full overflow-hidden flex-shrink-0`}
        style={{ boxShadow: `0 0 0 2px ${color}` }}
      >
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover"
          onError={() => setImgError(true)}
        />
      </div>
    )
  }

  return (
    <div
      className={`${sizeClass} rounded-full flex items-center justify-center font-bold flex-shrink-0`}
      style={{ backgroundColor: color, color: textColor }}
    >
      {initial}
    </div>
  )
}
