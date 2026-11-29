import type { Metadata } from 'next'
import { useLocale, useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import Image from 'next/image'
import { Heart, Shield, TrendingUp, MapPin } from 'lucide-react'
import AnimateIn from '@/components/shared/AnimateIn'
import ComplianceBadges from '@/components/shared/ComplianceBadges'
import CTABanner from '@/components/home/CTABanner'

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'aboutPage.hero' })
  return { title: t('heading'), description: t('subheading') }
}

const VALUE_ICONS = [Heart, Shield, TrendingUp]
const VALUE_COLORS = [
  { bg: 'bg-secondary/10', text: 'text-secondary' },
  { bg: 'bg-primary/10', text: 'text-primary' },
  { bg: 'bg-accent/10', text: 'text-accent' },
]

interface Value {
  title: string
  description: string
}

export default function AboutPage() {
  const locale = useLocale()
  const t = useTranslations('aboutPage')
  const values: Value[] = t.raw('values') as Value[]

  return (
    <>
      {/* Hero */}
      <section className="py-24 bg-bgSoft">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateIn>
            <span className="inline-block px-4 py-1.5 rounded-pill bg-primary/10 text-primary text-sm font-semibold mb-4">
              {t('hero.label')}
            </span>
            <h1 className="font-heading text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold text-textPrimary mb-6 leading-tight">
              {t('hero.heading')}
            </h1>
            <p className="text-textSecondary text-xl leading-relaxed max-w-3xl mx-auto">
              {t('hero.subheading')}
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Founder section */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimateIn direction="left">
              {/* Founder photo */}
              <div className="relative">
                <div className="relative w-72 h-80 sm:w-80 sm:h-[22rem] mx-auto rounded-card overflow-hidden shadow-card-hover">
                  <Image
                    src="/images/ernest-fonjie-founder.webp"
                    alt={locale === 'fr'
                      ? 'Ernest Fonjie, fondateur et chef de la direction de Dabrily'
                      : 'Ernest Fonjie, Founder & CEO of Dabrily'}
                    fill
                    sizes="(min-width: 640px) 320px, 288px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white rounded-card shadow-card px-6 py-3 border border-border text-center whitespace-nowrap">
                  <p className="font-bold text-textPrimary text-sm">{t('founder.name')}</p>
                  <p className="text-textTertiary text-xs">{t('founder.title')}</p>
                </div>
              </div>
            </AnimateIn>

            <AnimateIn delay={0.15} direction="right">
              <h2 className="font-heading text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-textPrimary mb-6">
                {locale === 'fr' ? 'L’histoire derrière Dabrily' : 'The story behind Dabrily'}
              </h2>
              <p className="text-textSecondary text-lg leading-[1.8]">{t('founder.story')}</p>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-bgSoft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateIn className="text-center mb-16">
            <h2 className="font-heading text-[clamp(2rem,4vw,2.75rem)] font-bold text-textPrimary">
              What we stand for
            </h2>
          </AnimateIn>

          <div className="grid sm:grid-cols-3 gap-8">
            {values.map((val, i) => {
              const Icon = VALUE_ICONS[i]
              const { bg, text } = VALUE_COLORS[i]
              return (
                <AnimateIn key={val.title} delay={i * 0.1}>
                  <div className="bg-white rounded-card p-8 border border-border shadow-card text-center h-full">
                    <div className={`w-14 h-14 rounded-card ${bg} flex items-center justify-center mx-auto mb-6`}>
                      <Icon size={26} className={text} />
                    </div>
                    <h3 className="font-heading font-bold text-xl text-textPrimary mb-4">{val.title}</h3>
                    <p className="text-textSecondary leading-relaxed">{val.description}</p>
                  </div>
                </AnimateIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* Regions */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateIn className="text-center mb-16">
            <h2 className="font-heading text-[clamp(2rem,4vw,2.75rem)] font-bold text-textPrimary">
              {t('regions.heading')}
            </h2>
          </AnimateIn>

          <div className="grid sm:grid-cols-2 gap-8">
            {[
              { key: 'ontario', color: 'primary' },
              { key: 'quebec', color: 'purple' },
            ].map(({ key, color }) => (
              <AnimateIn key={key} delay={key === 'ontario' ? 0.1 : 0.2}>
                <div className={`rounded-card border-2 border-${color}/20 p-8 bg-${color === 'primary' ? 'bgSoft' : 'purple/5'} h-full`}>
                  <div className={`flex items-center gap-3 mb-5`}>
                    <MapPin size={20} className={`text-${color}`} />
                    <h3 className={`font-heading font-bold text-xl text-${color}`}>
                      {t(`regions.${key}.title` as any)}
                    </h3>
                  </div>
                  <p className="text-textSecondary leading-relaxed">
                    {t(`regions.${key}.description` as any)}
                  </p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section className="py-20 bg-bgWarm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateIn>
            <h2 className="font-heading text-[clamp(1.75rem,3vw,2.25rem)] font-bold text-textPrimary mb-4">
              {t('compliance.heading')}
            </h2>
            <p className="text-textSecondary mb-8">{t('compliance.subheading')}</p>
            <div className="flex justify-center">
              <ComplianceBadges />
            </div>
          </AnimateIn>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
