import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import AnimateIn from '@/components/shared/AnimateIn'
import { Phone, Zap, Share2, Search, ArrowRight } from 'lucide-react'

const ICONS = {
  primary:   { icon: Phone,  bg: 'bg-primary/10',  text: 'text-primary',   border: 'border-primary' },
  accent:    { icon: Zap,    bg: 'bg-accent/10',   text: 'text-accent',    border: 'border-accent' },
  secondary: { icon: Share2, bg: 'bg-secondary/10', text: 'text-secondary', border: 'border-secondary' },
  purple:    { icon: Search, bg: 'bg-purple/10',   text: 'text-purple',    border: 'border-purple' },
}

interface ServiceItem {
  id: string
  title: string
  description: string
  color: keyof typeof ICONS
}

export default function ServicesGrid() {
  const locale = useLocale()
  const t = useTranslations('services')
  const items: ServiceItem[] = t.raw('items') as ServiceItem[]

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
            const { icon: Icon, bg, text, border } = ICONS[item.color] ?? ICONS.primary
            return (
              <AnimateIn key={item.id} delay={i * 0.1}>
                <div className="group h-full bg-white rounded-card p-6 border border-border shadow-card hover:shadow-card-hover hover:scale-[1.03] transition-all duration-300 relative overflow-hidden cursor-default">
                  {/* Top border reveal on hover */}
                  <div className={`absolute top-0 left-0 right-0 h-1 ${border.replace('border-', 'bg-')} scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-t-card`} />

                  <div className={`w-12 h-12 rounded-card ${bg} flex items-center justify-center mb-5`}>
                    <Icon size={22} className={text} />
                  </div>

                  <h3 className="font-heading font-bold text-lg text-textPrimary mb-3">{item.title}</h3>
                  <p className="text-textSecondary text-sm leading-relaxed mb-6">{item.description}</p>

                  <Link
                    href={`/${locale}/services#${item.id}`}
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold ${text} group-hover:gap-2.5 transition-all duration-200`}
                  >
                    {t('learnMore')}
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </AnimateIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
