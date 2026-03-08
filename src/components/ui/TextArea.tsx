import { type TextareaHTMLAttributes, forwardRef } from 'react'

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
}

const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, className = '', ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label className="text-sm font-medium text-gray-600">{label}</label>
        )}
        <textarea
          ref={ref}
          rows={3}
          {...props}
          className={`w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-oshi-pink/50 transition-shadow resize-none ${className}`}
        />
      </div>
    )
  },
)
TextArea.displayName = 'TextArea'

export default TextArea
