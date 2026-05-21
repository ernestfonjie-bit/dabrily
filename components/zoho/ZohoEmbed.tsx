'use client'

interface ZohoEmbedProps {
  src: string | undefined
  title: string
  height?: number
  className?: string
}

export default function ZohoEmbed({ src, title, height = 600, className }: ZohoEmbedProps) {
  if (!src) {
    return (
      <div
        className={`flex items-center justify-center rounded-card border-2 border-dashed border-border bg-bgSoft ${className ?? ''}`}
        style={{ height }}
        role="region"
        aria-label={title}
      >
        <div className="text-center px-8">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </div>
          <p className="font-semibold text-textPrimary mb-1">{title}</p>
          <p className="text-textSecondary text-sm">Set the environment variable to activate this form.</p>
        </div>
      </div>
    )
  }

  return (
    <iframe
      src={src}
      title={title}
      width="100%"
      height={height}
      className={`rounded-card border border-border ${className ?? ''}`}
      allow="camera; microphone"
      sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
    />
  )
}
