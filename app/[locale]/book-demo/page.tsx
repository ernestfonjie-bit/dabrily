import type { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { Calendar, Video, FileText } from 'lucide-react'
import AnimateIn from '@/components/shared/AnimateIn'
import ZohoEmbed from '@/components/zoho/ZohoEmbed'
import FAQAccordion from '@/components/services/FAQAccordion'

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'bookDemoPage.hero' })
  return { title: t('heading'), description: t('subheading') }
}

const EXPECT_ICONS = [Calendar, Video, FileText]
const EXPECT_COLORS = [
  { bg: 'bg-primary/10', text: 'text-primary' },
  { bg: 'bg-purple/10', text: 'text-purple' },
  { bg: 'bg-accent/10', text: 'text-accent' },
]

interface ExpectStep {
  title: string
  description: string
}

interface FAQItem {
  question: string
  answer: string
}

export default function BookDemoPage() {
  const t = useTranslations('bookDemoPage')
  const steps: ExpectStep[] = t.raw('expect.steps') as ExpectStep[]
  const faqItems: FAQItem[] = t.raw('faq.items') as FAQItem[]

  return (
    <>
      {/* Hero */}
      <section className="py-20 bg-bgSoft">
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-[1fr_420px] gap-16 items-start">
          {/* Left: Booking embed */}
          <div>
            {/* Pre-qualifier form */}
            <AnimateIn className="mb-8">
              <div className="bg-white rounded-card border border-border p-6 shadow-card">
                <h2 className="font-heading font-bold text-xl text-textPrimary mb-1">
                  {t('qualifier.heading')}
                </h2>
                <p className="text-textSecondary text-sm mb-6">{t('qualifier.subheading')}</p>
                <ZohoEmbed
                  src={process.env.ZOHO_DEMO_QUALIFIER_URL}
                  title="Demo Pre-Qualifier Form"
                  height={280}
                />
              </div>
            </AnimateIn>

            {/* Bookings iframe */}
            <AnimateIn delay={0.1}>
              <div className="bg-white rounded-card border border-border p-6 shadow-card">
                <h2 className="font-heading font-bold text-xl text-textPrimary mb-6">
                  Choose a time that works for you
                </h2>
                <ZohoEmbed
                  src={process.env.ZOHO_BOOKINGS_URL}
                  title="Dabrily Demo Booking"
                  height={620}
                />
              </div>
            </AnimateIn>
          </div>

          {/* Right: What to expect + FAQ */}
          <div className="space-y-8">
            {/* What to expect */}
            <AnimateIn delay={0.15}>
              <div className="bg-white rounded-card border border-border p-6 shadow-card">
                <h2 className="font-heading font-bold text-xl text-textPrimary mb-6">
                  {t('expect.heading')}
                </h2>
                <div className="space-y-6">
                  {steps.map((step, i) => {
                    const Icon = EXPECT_ICONS[i]
                    const { bg, text } = EXPECT_COLORS[i]
                    return (
                      <div key={step.title} className="flex gap-4">
                        <div className={`w-10 h-10 rounded-card ${bg} flex items-center justify-center flex-shrink-0`}>
                          <Icon size={18} className={text} />
                        </div>
                        <div>
                          <p className="font-bold text-textPrimary mb-1">{step.title}</p>
                          <p className="text-textSecondary text-sm leading-relaxed">{step.description}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </AnimateIn>

            {/* FAQ */}
            <AnimateIn delay={0.2}>
              <div className="bg-white rounded-card border border-border p-6 shadow-card">
                <h2 className="font-heading font-bold text-xl text-textPrimary mb-6">
                  {t('faq.heading')}
                </h2>
                <FAQAccordion items={faqItems} />
              </div>
            </AnimateIn>
          </div>
        </div>
      </div>
    </>
  )
}
