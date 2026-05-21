import { useTranslations } from 'next-intl'
import AnimateIn from '@/components/shared/AnimateIn'
import { Calendar, Settings, TrendingUp } from 'lucide-react'

const STEP_ICONS = [Calendar, Settings, TrendingUp]
const STEP_COLORS = ['bg-primary', 'bg-purple', 'bg-accent']
const STEP_BG = ['bg-primary/10', 'bg-purple/10', 'bg-accent/10']
const STEP_TEXT = ['text-primary', 'text-purple', 'text-accent']

interface Step {
  number: string
  title: string
  description: string
}

export default function HowItWorks() {
  const t = useTranslations('howItWorks')
  const steps: Step[] = t.raw('steps') as Step[]

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateIn className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-pill bg-accent/10 text-accent text-sm font-semibold mb-4">
            {t('sectionLabel')}
          </span>
          <h2 className="font-heading text-[clamp(2rem,4vw,2.75rem)] font-bold text-textPrimary">
            {t('heading')}
          </h2>
        </AnimateIn>

        <div className="grid lg:grid-cols-3 gap-8 relative">
          {/* Connector lines (desktop only) */}
          <div className="hidden lg:block absolute top-16 left-[33%] right-[33%] h-0.5 bg-gradient-to-r from-primary via-purple to-accent opacity-20" />

          {steps.map((step, i) => {
            const Icon = STEP_ICONS[i]
            return (
              <AnimateIn key={step.number} delay={i * 0.15}>
                <div className="relative flex flex-col items-center text-center px-6">
                  {/* Step number circle */}
                  <div className={`relative w-16 h-16 rounded-full ${STEP_COLORS[i]} flex items-center justify-center mb-6 shadow-btn z-10`}>
                    <span className="text-white font-extrabold text-sm">{step.number}</span>
                    <div className={`absolute -inset-2 rounded-full ${STEP_BG[i]} -z-10`} />
                  </div>

                  <div className={`w-12 h-12 rounded-card ${STEP_BG[i]} flex items-center justify-center mb-5`}>
                    <Icon size={22} className={STEP_TEXT[i]} />
                  </div>

                  <h3 className="font-heading font-bold text-xl text-textPrimary mb-3">{step.title}</h3>
                  <p className="text-textSecondary leading-relaxed">{step.description}</p>
                </div>
              </AnimateIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
