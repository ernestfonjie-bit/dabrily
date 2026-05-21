import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import AnimateIn from '@/components/shared/AnimateIn'
import { ArrowRight, Zap } from 'lucide-react'

export default function SignUpStrip() {
  const locale = useLocale()
  const t = useTranslations('signUpStrip')

  return (
    <section className="py-16 bg-primary/5 border-y border-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateIn className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-card bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Zap size={22} className="text-primary" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl text-textPrimary">{t('heading')}</h3>
              <p className="text-textSecondary text-sm mt-0.5">{t('subheading')}</p>
            </div>
          </div>
          <Link
            href={`/${locale}/sign-up`}
            className="flex-shrink-0 inline-flex items-center gap-2 px-7 py-4 bg-primary text-white font-semibold rounded-btn shadow-btn hover:bg-blue-600 hover:shadow-card-hover transition-all duration-300 group"
          >
            {t('cta')}
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </AnimateIn>
      </div>
    </section>
  )
}
