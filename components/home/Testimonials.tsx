'use client'

import { useState, useEffect, useCallback } from 'react'
import { useTranslations } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import AnimateIn from '@/components/shared/AnimateIn'
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react'

interface Testimonial {
  quote: string
  name: string
  business: string
  province: string
}

export default function Testimonials() {
  const t = useTranslations('testimonials')
  const items: Testimonial[] = t.raw('items') as Testimonial[]
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  const next = useCallback(() => {
    setDirection(1)
    setCurrent(c => (c + 1) % items.length)
  }, [items.length])

  const prev = () => {
    setDirection(-1)
    setCurrent(c => (c - 1 + items.length) % items.length)
  }

  useEffect(() => {
    const id = setInterval(next, 5000)
    return () => clearInterval(id)
  }, [next])

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
  }

  return (
    <section className="py-24 bg-bgWarm">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateIn className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-pill bg-gold/10 text-gold text-sm font-semibold mb-4 border border-gold/20">
            {t('sectionLabel')}
          </span>
          <h2 className="font-heading text-[clamp(2rem,4vw,2.75rem)] font-bold text-textPrimary">
            {t('heading')}
          </h2>
        </AnimateIn>

        <div className="relative">
          <div className="overflow-hidden rounded-card">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="bg-white rounded-card p-8 sm:p-12 shadow-card border border-border"
              >
                <Quote size={40} className="text-primary/20 mb-6" />
                <blockquote className="text-textPrimary text-xl sm:text-2xl font-medium leading-relaxed mb-8">
                  &ldquo;{items[current].quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-lg">
                    {items[current].name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-textPrimary">{items[current].name}</p>
                    <p className="text-textSecondary text-sm">{items[current].business}</p>
                  </div>
                  <span className="ml-auto px-3 py-1 rounded-pill text-xs font-bold bg-primary/10 text-primary border border-primary/20">
                    {items[current].province}
                  </span>
                </div>
                <div className="flex gap-1 mt-5">
                  {[1, 2, 3, 4, 5].map(s => (
                    <Star key={s} size={16} className="text-gold fill-gold" />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-3 rounded-full bg-white border border-border hover:border-primary hover:text-primary shadow-sm transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === current ? 'bg-primary w-6' : 'bg-border hover:bg-textTertiary'}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-3 rounded-full bg-white border border-border hover:border-primary hover:text-primary shadow-sm transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
