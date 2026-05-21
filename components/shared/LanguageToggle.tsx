'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useRouter, usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

interface LanguageToggleProps {
  className?: string
  style?: 'pill' | 'button'
}

export default function LanguageToggle({ className, style = 'pill' }: LanguageToggleProps) {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const t = useTranslations('nav')

  const toggle = () => {
    const nextLocale = locale === 'en' ? 'fr' : 'en'
    // Replace the locale segment in the path
    const segments = pathname.split('/')
    segments[1] = nextLocale
    router.push(segments.join('/'))
  }

  if (style === 'button') {
    return (
      <button
        onClick={toggle}
        className={cn(
          'px-3 py-1.5 rounded-btn text-sm font-semibold border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-200',
          className
        )}
        aria-label={`Switch to ${locale === 'en' ? 'French' : 'English'}`}
      >
        {t('toggleLang')}
      </button>
    )
  }

  return (
    <div
      className={cn(
        'flex items-center gap-1 bg-bgSoft rounded-pill p-1',
        className
      )}
    >
      <button
        onClick={() => locale !== 'en' && toggle()}
        className={cn(
          'px-3 py-1 rounded-pill text-sm font-semibold transition-all duration-200',
          locale === 'en'
            ? 'bg-primary text-white shadow-sm'
            : 'text-textSecondary hover:text-textPrimary'
        )}
        aria-pressed={locale === 'en'}
      >
        EN
      </button>
      <button
        onClick={() => locale !== 'fr' && toggle()}
        className={cn(
          'px-3 py-1 rounded-pill text-sm font-semibold transition-all duration-200',
          locale === 'fr'
            ? 'bg-primary text-white shadow-sm'
            : 'text-textSecondary hover:text-textPrimary'
        )}
        aria-pressed={locale === 'fr'}
      >
        FR
      </button>
    </div>
  )
}
