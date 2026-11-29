import type { Metadata } from 'next'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { TrendingUp, ArrowRight } from 'lucide-react'
import AnimateIn from '@/components/shared/AnimateIn'

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'caseStudiesPage.hero' })
  return { title: t('heading'), description: t('subheading') }
}

interface Study {
  industry: string
  province: string
  problem: string
  solution: string
  outcome: string
  services: string[]
}

const INDUSTRY_COLORS: Record<string, string> = {
  'Dental & Medical':    'bg-primary/10 text-primary border-primary/20',
  'Dentaire & médical':  'bg-primary/10 text-primary border-primary/20',
  Restaurant:            'bg-secondary/10 text-secondary border-secondary/20',
  'Salon & Spa':         'bg-purple/10 text-purple border-purple/20',
  Legal:                 'bg-accent/10 text-accent border-accent/20',
  Juridique:             'bg-accent/10 text-accent border-accent/20',
  'HVAC & Trades':       'bg-gold/10 text-gold border-gold/20',
}

export default function CaseStudiesPage() {
  const locale = useLocale()
  const t = useTranslations('caseStudiesPage')
  const studies: Study[] = t.raw('studies') as Study[]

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
            <p className="text-textSecondary text-xl leading-relaxed">{t('hero.subheading')}</p>
          </AnimateIn>
        </div>
      </section>

      {/* Case study cards */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {studies.map((study, i) => (
              <AnimateIn key={i} delay={i * 0.1}>
                <div className="h-full bg-white rounded-card border border-border shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden group">
                  {/* Top accent */}
                  <div className="h-1.5 bg-hero-gradient" />

                  <div className="p-8">
                    {/* Header badges */}
                    <div className="flex items-center gap-3 mb-6">
                      <span className={`px-3 py-1 rounded-pill text-xs font-bold border ${INDUSTRY_COLORS[study.industry] ?? 'bg-bgSoft text-textSecondary border-border'}`}>
                        {study.industry}
                      </span>
                      <span className="px-3 py-1 rounded-pill text-xs font-bold bg-bgSoft text-textSecondary border border-border">
                        {study.province}
                      </span>
                    </div>

                    {/* Problem */}
                    <div className="mb-6">
                      <h3 className="text-xs font-bold text-secondary uppercase tracking-wider mb-2">{locale === 'fr' ? 'Situation type' : 'Typical situation'}</h3>
                      <p className="text-textSecondary leading-relaxed text-sm">{study.problem}</p>
                    </div>

                    {/* Solution */}
                    <div className="mb-6">
                      <h3 className="text-xs font-bold text-primary uppercase tracking-wider mb-2">{locale === 'fr' ? 'Ce que Dabrily mettrait en place' : 'What Dabrily would set up'}</h3>
                      <p className="text-textSecondary leading-relaxed text-sm">{study.solution}</p>
                    </div>

                    {/* Outcome */}
                    <div className="bg-accent/5 rounded-2xl p-5 border border-accent/20 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                        <TrendingUp size={18} className="text-accent" />
                      </div>
                      <div>
                        <p className="text-xs text-textTertiary font-medium mb-0.5">{locale === 'fr' ? 'Objectif' : 'Goal'}</p>
                        <p className="font-bold text-textPrimary">{study.outcome}</p>
                      </div>
                    </div>

                    {/* Services used */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {study.services.map(s => (
                        <span key={s} className="text-xs px-2.5 py-1 rounded-pill bg-bgSoft text-textSecondary border border-border">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>

          {/* Disclaimer */}
          <AnimateIn delay={0.3}>
            <p className="text-center text-textTertiary text-sm mt-12 italic">{t('disclaimer')}</p>
          </AnimateIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-bgSoft">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <AnimateIn>
            <h2 className="font-heading text-[clamp(2rem,4vw,2.5rem)] font-bold text-textPrimary mb-8">
              {t('cta.heading')}
            </h2>
            <Link
              href={`/${locale}/book-demo`}
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold rounded-btn shadow-btn hover:bg-blue-600 hover:shadow-card-hover transition-all duration-300 group"
            >
              {t('cta.button')}
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </AnimateIn>
        </div>
      </section>
    </>
  )
}
