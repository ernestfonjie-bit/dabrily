import type { Metadata } from 'next'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { Phone, Zap, Share2, Search, CheckCircle2, Users, ArrowRight } from 'lucide-react'
import AnimateIn from '@/components/shared/AnimateIn'
import FAQAccordion from '@/components/services/FAQAccordion'
import CTABanner from '@/components/home/CTABanner'

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'servicesPage.hero' })
  return { title: t('heading'), description: t('subheading') }
}

const COLOR_MAP: Record<string, { icon: React.ElementType; bg: string; text: string; accent: string }> = {
  primary:   { icon: Phone,  bg: 'bg-primary/10',   text: 'text-primary',   accent: 'bg-primary' },
  accent:    { icon: Zap,    bg: 'bg-accent/10',    text: 'text-accent',    accent: 'bg-accent' },
  secondary: { icon: Share2, bg: 'bg-secondary/10', text: 'text-secondary', accent: 'bg-secondary' },
  purple:    { icon: Search, bg: 'bg-purple/10',    text: 'text-purple',    accent: 'bg-purple' },
}

interface ServiceSpec {
  id: string
  title: string
  tagline: string
  description: string
  features: string[]
  idealClient: string
  color: string
}

interface FAQItem {
  question: string
  answer: string
}

export default function ServicesPage() {
  const locale = useLocale()
  const t = useTranslations('servicesPage')
  const services: ServiceSpec[] = t.raw('services') as ServiceSpec[]
  const faqItems: FAQItem[] = t.raw('faq.items') as FAQItem[]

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

      {/* Service sections */}
      {services.map((service, idx) => {
        const { icon: Icon, bg, text, accent } = COLOR_MAP[service.color] ?? COLOR_MAP.primary
        const isEven = idx % 2 === 0

        return (
          <section
            key={service.id}
            id={service.id}
            className={`py-24 scroll-mt-20 ${isEven ? 'bg-white' : 'bg-bgSoft'}`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className={`grid lg:grid-cols-2 gap-16 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                {/* Content */}
                <AnimateIn className={!isEven ? 'lg:col-start-2' : ''}>
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-pill ${bg} mb-6`}>
                    <Icon size={16} className={text} />
                    <span className={`text-sm font-semibold ${text}`}>{service.title}</span>
                  </div>
                  <h2 className="font-heading text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-textPrimary mb-4 leading-tight">
                    {service.tagline}
                  </h2>
                  <p className="text-textSecondary text-lg leading-relaxed mb-8">{service.description}</p>

                  <ul className="space-y-3 mb-8">
                    {service.features.map(feat => (
                      <li key={feat} className="flex items-start gap-3">
                        <CheckCircle2 size={18} className="text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-textSecondary">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/${locale}/book-demo`}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-btn shadow-btn hover:bg-blue-600 transition-all duration-300 group"
                  >
                    Book a Free Demo
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </AnimateIn>

                {/* Ideal client callout */}
                <AnimateIn delay={0.15} className={!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <div className={`rounded-card border-2 ${bg.replace('/10', '/20').replace('bg-', 'border-')} p-8`}>
                    <div className={`w-14 h-14 rounded-card ${bg} flex items-center justify-center mb-6`}>
                      <Users size={26} className={text} />
                    </div>
                    <h3 className="font-heading font-bold text-xl text-textPrimary mb-4">Ideal for</h3>
                    <p className="text-textSecondary leading-relaxed">{service.idealClient}</p>

                    {/* Decorative accent bar */}
                    <div className={`mt-8 h-1 rounded-full ${accent} opacity-30`} />
                  </div>
                </AnimateIn>
              </div>
            </div>
          </section>
        )
      })}

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateIn className="text-center mb-12">
            <h2 className="font-heading text-[clamp(2rem,4vw,2.75rem)] font-bold text-textPrimary">
              {t('faq.heading')}
            </h2>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <FAQAccordion items={faqItems} />
          </AnimateIn>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
