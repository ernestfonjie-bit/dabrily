'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import AnimateIn from '@/components/shared/AnimateIn'
import CountUp from '@/components/shared/CountUp'
import { AlertCircle, CheckCircle2 } from 'lucide-react'

export default function ProblemSolution() {
  const t = useTranslations('problemSolution')

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateIn className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-pill bg-secondary/10 text-secondary text-sm font-semibold mb-4">
            {t('label')}
          </span>
          <h2 className="font-heading text-[clamp(2rem,4vw,2.75rem)] font-bold text-textPrimary">
            {t('heading')}
          </h2>
        </AnimateIn>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Problem */}
          <AnimateIn delay={0.1} direction="left">
            <div className="h-full rounded-card border-2 border-secondary/20 bg-white p-8 relative overflow-hidden group hover:border-secondary/40 transition-colors duration-300">
              <div className="absolute top-0 left-0 right-0 h-1 bg-secondary rounded-t-card" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-card bg-secondary/10 flex items-center justify-center">
                  <AlertCircle size={24} className="text-secondary" />
                </div>
                <h3 className="font-heading font-bold text-xl text-textPrimary">{t('problem.title')}</h3>
              </div>
              <p className="text-textSecondary leading-relaxed mb-8">{t('problem.body')}</p>

              {/* Missed call counter */}
              <div className="bg-secondary/5 rounded-2xl p-6 text-center border border-secondary/20">
                <p className="text-textTertiary text-sm mb-2">{t('problem.counterLabel')}</p>
                <div className="text-5xl font-extrabold text-secondary tabular-nums">
                  <CountUp end={247} duration={2500} />
                </div>
                <div className="mt-3 flex justify-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full bg-secondary/40"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.5, delay: i * 0.3, repeat: Infinity }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </AnimateIn>

          {/* Solution */}
          <AnimateIn delay={0.2} direction="right">
            <div className="h-full rounded-card border-2 border-accent/30 bg-white p-8 relative overflow-hidden hover:border-accent/50 transition-colors duration-300">
              <div className="absolute top-0 left-0 right-0 h-1 bg-accent rounded-t-card" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-card bg-accent/10 flex items-center justify-center">
                  <CheckCircle2 size={24} className="text-accent" />
                </div>
                <h3 className="font-heading font-bold text-xl text-textPrimary">{t('solution.title')}</h3>
              </div>
              <p className="text-textSecondary leading-relaxed mb-8">{t('solution.body')}</p>

              {/* Captured counter */}
              <div className="bg-accent/5 rounded-2xl p-6 text-center border border-accent/20">
                <p className="text-textTertiary text-sm mb-2">{t('solution.counterLabel')}</p>
                <div className="text-5xl font-extrabold text-accent tabular-nums">
                  <CountUp end={247} duration={2800} />
                </div>
                <div className="mt-3 flex justify-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
                    <CheckCircle2 size={14} className="text-accent" />
                  </div>
                  <span className="text-xs text-accent font-semibold self-center">All captured by Dabrily</span>
                </div>
              </div>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  )
}
