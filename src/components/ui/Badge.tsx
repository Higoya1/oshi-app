import { type HTMLAttributes } from 'react'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  color?: string
}

export default function Badge({ color, className = '', children, style, ...props }: BadgeProps) {
  return (
    <span
      {...props}
      style={{
        ...(color ? { backgroundColor: color + '33', color } : {}),
        ...style,
      }}
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
        !color ? 'bg-gray-100 text-gray-600' : ''
      } ${className}`}
    >
      {children}
    </span>
  )
}
