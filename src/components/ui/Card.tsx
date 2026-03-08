import { type HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  accentColor?: string
}

export default function Card({ accentColor, className = '', children, style, ...props }: CardProps) {
  return (
    <div
      {...props}
      style={{
        ...(accentColor ? { borderLeftColor: accentColor } : {}),
        ...style,
      }}
      className={`bg-white rounded-2xl shadow-card ${accentColor ? 'border-l-4' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
