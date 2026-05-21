import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import AnimateIn from '@/components/shared/AnimateIn'
import { ArrowRight, Phone } from 'lucide-react'

export default function CTABanner() {
  const locale = useLocale()
  const t = useTranslations('ctaBanner')

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-hero-gradient" />
      {/* Overlay pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimateIn>
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-8 backdrop-blur-sm">
            <Phone size={28} className="text-white" />
          </div>
          <h2 className="font-heading text-[clamp(2rem,5vw,3.5rem)] font-extrabold text-white mb-6 leading-tight">
            {t('heading')}
          </h2>
          <p className="text-white/80 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            {t('subheading')}
          </p>
          <Link
            href={`/${locale}/book-demo`}
            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-primary font-bold rounded-btn text-lg hover:bg-bgSoft hover:shadow-[0_8px_40px_rgba(255,255,255,0.3)] transition-all duration-300 group shadow-[0_4px_24px_rgba(255,255,255,0.2)]"
          >
            {t('cta')}
            <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </AnimateIn>
      </div>
    </section>
  )
}
