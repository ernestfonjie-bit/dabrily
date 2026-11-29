import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import AnimateIn from '@/components/shared/AnimateIn'
import { Phone, CalendarCheck, Languages, BellRing, ArrowRight, Plus } from 'lucide-react'

// Home-page feature grid for the AI Receptionist (the one product we lead with).
// Other services are mentioned once, underneath, as optional add-ons.
const ICONS = {
  answer:    { icon: Phone,         bg: 'bg-primary/10',   text: 'text-primary',   bar: 'bg-primary' },
  book:      { icon: CalendarCheck, bg: 'bg-accent/10',    text: 'text-accent',    bar: 'bg-accent' },
  bilingual: { icon: Languages,     bg: 'bg-purple/10',    text: 'text-purple',    bar: 'bg-purple' },
  route:     { icon: BellRing,      bg: 'bg-secondary/10', text: 'text-secondary', bar: 'bg-secondary' },
}

interface FeatureItem {
  id: keyof typeof ICONS
  title: string
  description: string
}

export default function ServicesGrid() {
  const locale = useLocale()
  const t = useTranslations('services')
  const items: FeatureItem[] = t.raw('items') as FeatureItem[]

  return (
    <section className="py-24 bg-bgSoft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateIn className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-pill bg-primary/10 text-primary text-sm font-semibold mb-4">
            {t('sectionLabel')}
          </span>
          <h2 className="font-heading text-[clamp(2rem,4vw,2.75rem)] font-bold text-textPrimary mb-4">
            {t('heading')}
          </h2>
          <p className="text-textSecondary text-lg max-w-2xl mx-auto">{t('subheading')}</p>
        </AnimateIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => {
            const { icon: Icon, bg, text, bar } = ICONS[item.id] ?? ICONS.answer
            return (
              <AnimateIn key={item.id} delay={i * 0.1}>
                <div className="group h-full bg-white rounded-card p-6 border border-border shadow-card hover:shadow-card-hover hover:scale-[1.03] transition-all duration-300 relative overflow-hidden cursor-default">
                  {/* Top border reveal on hover */}
                  <div className={`absolute top-0 left-0 right-0 h-1 ${bar} scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-t-card`} />

                  <div className={`w-12 h-12 rounded-card ${bg} flex items-center justify-center mb-5`}>
                    <Icon size={22} className={text} />
                  </div>

                  <h3 className="font-heading font-bold text-lg text-textPrimary mb-3">{item.title}</h3>
                  <p className="text-textSecondary text-sm leading-relaxed">{item.description}</p>
                </div>
              </AnimateIn>
            )
          })}
        </div>

        {/* Optional add-ons, offered only when a client needs them */}
        <AnimateIn delay={0.4}>
          <div className="mt-12 max-w-3xl mx-auto bg-white rounded-card border border-border p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-10 h-10 rounded-card bg-bgSoft flex items-center justify-center flex-shrink-0">
              <Plus size={18} className="text-textSecondary" />
            </div>
            <div className="flex-1">
              <p className="font-heading font-bold text-textPrimary">{t('addOnsTitle')}</p>
              <p className="text-textSecondary text-sm leading-relaxed">{t('addOnsBody')}</p>
            </div>
            <Link
              href={`/${locale}/services`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all duration-200 whitespace-nowrap"
            >
              {t('addOnsLink')}
              <ArrowRight size={14} />
            </Link>
          </div>
        </AnimateIn>
      </div>
    </section>
  )
}
