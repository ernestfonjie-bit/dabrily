import { useTranslations } from 'next-intl'
import AnimateIn from '@/components/shared/AnimateIn'
import CountUp from '@/components/shared/CountUp'

interface StatItem {
  value: string
  suffix: string
  label: string
}

export default function StatsBar() {
  const t = useTranslations('stats')
  const items: StatItem[] = t.raw('items') as StatItem[]

  return (
    <section className="py-20 bg-hero-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 text-center text-white">
          {items.map((item, i) => (
            <AnimateIn key={item.label} delay={i * 0.15}>
              <div className="relative">
                <div className="text-5xl sm:text-6xl lg:text-7xl font-extrabold font-heading mb-3 tabular-nums">
                  <CountUp end={parseInt(item.value)} duration={2500} suffix={item.suffix} />
                </div>
                <p className="text-white/80 font-semibold text-lg tracking-wide uppercase text-sm">
                  {item.label}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  )
}
