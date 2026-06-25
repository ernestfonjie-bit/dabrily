'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { Cookie, X } from 'lucide-react'

const STORAGE_KEY = 'dabrily-cookie-consent'
const CONSENT_EVENT = 'dabrily-consent-updated'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)
  const locale = useLocale()
  const t = useTranslations('cookieBanner')

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) setVisible(true)
  }, [])

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ necessary: true, analytics: true, marketing: true }))
    window.dispatchEvent(new Event(CONSENT_EVENT))
    setVisible(false)
  }

  const decline = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ necessary: true, analytics: false, marketing: false }))
    window.dispatchEvent(new Event(CONSENT_EVENT))
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6"
    >
      <div className="max-w-4xl mx-auto bg-white rounded-card shadow-[0_8px_40px_rgba(0,0,0,0.15)] border border-border p-5 sm:p-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <div className="flex-shrink-0 w-10 h-10 rounded-card bg-primary/10 flex items-center justify-center">
          <Cookie size={20} className="text-primary" />
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-textSecondary text-sm leading-relaxed">
            {t('message')}{' '}
            <Link
              href={`/${locale}/cookies`}
              className="text-primary underline hover:no-underline"
            >
              {t('learnMore')}
            </Link>
          </p>
          <div className="flex flex-wrap gap-3 mt-2">
            {[t('necessary'), t('analytics'), t('marketing')].map(cat => (
              <span
                key={cat}
                className="text-xs font-medium text-textSecondary bg-bgSoft px-2 py-0.5 rounded-pill border border-border"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={decline}
            className="px-4 py-2 text-sm font-semibold text-textSecondary border border-border rounded-btn hover:border-textSecondary transition-colors"
          >
            {t('decline')}
          </button>
          <button
            onClick={accept}
            className="px-5 py-2 text-sm font-semibold text-white bg-primary rounded-btn hover:bg-blue-600 shadow-btn transition-all"
          >
            {t('accept')}
          </button>
          <button
            onClick={decline}
            className="p-1.5 text-textTertiary hover:text-textPrimary transition-colors"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
