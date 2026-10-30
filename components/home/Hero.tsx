'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ArrowRight, Play, X, Phone, Check, Calendar, MessageSquare, Star } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function Hero() {
  const [videoOpen, setVideoOpen] = useState(false)
  const locale = useLocale()
  const t = useTranslations('hero')
  const prefersReduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)

  // Scroll-out parallax: layers drift at different speeds as the hero leaves the viewport.
  // GSAP targets plain wrapper divs so it never fights Framer Motion's entrance transforms.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
          })
          .to('[data-hero="text"]', { y: -120, autoAlpha: 0.2 }, 0)
          .to('[data-hero="phone"]', { y: -220, rotate: -4, scale: 0.94 }, 0)
          .to('[data-hero="blobs"]', { y: 160 }, 0)
      })
      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  return (
    <>
      <section ref={sectionRef} className="relative min-h-[92vh] flex items-center overflow-hidden bg-white">
        {/* Animated gradient mesh background */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            background:
              'radial-gradient(ellipse at 20% 50%, #0A6CFF 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, #7C3AED 0%, transparent 50%), radial-gradient(ellipse at 60% 80%, #FF5C35 0%, transparent 50%)',
          }}
        />
        {/* Animated blobs */}
        {!prefersReduced && (
          <div data-hero="blobs" className="absolute inset-0 pointer-events-none">
            <div className="absolute top-20 left-[10%] w-64 h-64 rounded-full bg-primary/10 blur-3xl animate-[float_8s_ease-in-out_infinite]" />
            <div className="absolute bottom-20 right-[15%] w-80 h-80 rounded-full bg-purple/10 blur-3xl animate-[float_10s_ease-in-out_infinite_2s]" />
            <div className="absolute top-1/2 right-[30%] w-48 h-48 rounded-full bg-secondary/10 blur-3xl animate-[float_12s_ease-in-out_infinite_1s]" />
          </div>
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Text */}
            <div data-hero="text">
              <motion.div
                initial={prefersReduced ? {} : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-pill bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20"
              >
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                {t('badge')} · {t('available')}
              </motion.div>

              <motion.h1
                initial={prefersReduced ? {} : { opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-heading text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold text-textPrimary leading-[1.1] tracking-tight mb-6"
              >
                {t('headline').split(', ').map((part, i, arr) => (
                  <span key={i}>
                    {i === arr.length - 1 ? (
                      <span className="bg-clip-text text-transparent bg-hero-gradient">{part}</span>
                    ) : (
                      `${part}, `
                    )}
                  </span>
                ))}
              </motion.h1>

              <motion.p
                initial={prefersReduced ? {} : { opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-textSecondary text-lg sm:text-xl leading-relaxed mb-8 max-w-xl"
              >
                {t('subheadline')}
              </motion.p>

              <motion.div
                initial={prefersReduced ? {} : { opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link
                  href={`/${locale}/book-demo`}
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-primary text-white font-semibold rounded-btn shadow-btn hover:bg-blue-600 hover:shadow-card-hover transition-all duration-300 text-base group"
                >
                  {t('cta1')}
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <button
                  onClick={() => setVideoOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 text-textPrimary font-semibold rounded-btn border-2 border-border hover:border-primary hover:text-primary transition-all duration-300 text-base group"
                >
                  <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Play size={14} className="text-primary ml-0.5" />
                  </span>
                  {t('cta2')}
                </button>
              </motion.div>

              {/* Trust micro-copy */}
              <motion.div
                initial={prefersReduced ? {} : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-wrap items-center gap-4 mt-8"
              >
                {['No credit card required', 'Free 20-min demo', 'PIPEDA & Law 25 compliant'].map(item => (
                  <span key={item} className="flex items-center gap-1.5 text-textTertiary text-sm">
                    <Check size={14} className="text-accent" />
                    {item}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Right: Phone illustration */}
            <motion.div
              initial={prefersReduced ? {} : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              className="relative flex items-center justify-center"
            >
              <div data-hero="phone" className="w-full">
                <PhoneIllustration />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Video modal */}
      <AnimatePresence>
        {videoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setVideoOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-3xl bg-white rounded-card overflow-hidden shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={() => setVideoOpen(false)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/20 text-white hover:bg-black/40 transition-colors"
                aria-label="Close video"
              >
                <X size={20} />
              </button>
              <div className="aspect-video">
                <iframe
                  src={`https://www.youtube.com/embed/${locale === 'fr' ? 'V_rLIcHWLl8' : '8bpYk9AFHwQ'}?autoplay=1&rel=0`}
                  title={locale === 'fr' ? 'Dabrily — Solutions IA pour les PME de l\'Ontario et du Québec' : 'Dabrily — AI Solutions for Ontario & Québec Small Businesses'}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function PhoneIllustration() {
  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Floating rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-80 h-80 rounded-full border border-primary/10 animate-[pulse-ring_4s_ease-out_infinite]" />
        <div className="w-64 h-64 rounded-full border border-purple/10 animate-[pulse-ring_4s_ease-out_infinite_1s] absolute" />
      </div>

      {/* Phone frame */}
      <div className="relative animate-float mx-auto w-56">
        <div className="bg-navy rounded-[2.5rem] p-3 shadow-[0_30px_80px_rgba(10,108,255,0.25)]">
          {/* Screen */}
          <div className="bg-white rounded-[2rem] overflow-hidden">
            {/* Status bar */}
            <div className="bg-primary px-5 py-3 flex items-center justify-between">
              <span className="text-white text-xs font-bold">Dabrily AI</span>
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            </div>

            {/* Call screen */}
            <div className="p-5 space-y-3">
              {/* Incoming call */}
              <div className="bg-bgSoft rounded-2xl p-4 text-center">
                <div className="w-12 h-12 rounded-full bg-primary mx-auto mb-2 flex items-center justify-center">
                  <Phone size={20} className="text-white" />
                </div>
                <p className="text-xs font-bold text-textPrimary">Incoming Call</p>
                <p className="text-xs text-textSecondary">+1 (416) 555-0198</p>
                <div className="mt-3 flex gap-2">
                  <span className="flex-1 py-1.5 bg-accent rounded-pill text-white text-xs font-bold text-center">Answer</span>
                  <span className="flex-1 py-1.5 bg-secondary/20 rounded-pill text-secondary text-xs font-bold text-center">Route</span>
                </div>
              </div>

              {/* Booking card */}
              <div className="bg-bgWarm rounded-2xl p-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-accent flex items-center justify-center flex-shrink-0">
                  <Calendar size={14} className="text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-textPrimary">Appointment booked</p>
                  <p className="text-xs text-textSecondary truncate">Dr. Nguyen · Tue 10am</p>
                </div>
                <Check size={14} className="text-accent flex-shrink-0" />
              </div>

              {/* SMS card */}
              <div className="bg-bgSoft rounded-2xl p-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-purple flex items-center justify-center flex-shrink-0">
                  <MessageSquare size={14} className="text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-textPrimary">SMS sent</p>
                  <p className="text-xs text-textSecondary truncate">Confirmation + reminder</p>
                </div>
              </div>

              {/* Review */}
              <div className="flex items-center gap-1 justify-center pt-1">
                {[1, 2, 3, 4, 5].map(s => (
                  <Star key={s} size={12} className="text-gold fill-gold" />
                ))}
                <span className="text-xs text-textSecondary ml-1">4.9 avg rating</span>
              </div>
            </div>
          </div>
        </div>

        {/* Notch */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-5 bg-navy rounded-full z-10" />
      </div>

      {/* Floating badges */}
      <div className="absolute -top-4 -right-4 sm:-right-12 bg-white rounded-card shadow-card px-4 py-3 flex items-center gap-2 border border-border animate-[float_7s_ease-in-out_infinite_0.5s]">
        <span className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
          <Phone size={14} className="text-accent" />
        </span>
        <div>
          <p className="text-xs font-bold text-textPrimary">24/7 Active</p>
          <p className="text-xs text-textSecondary">Never misses a call</p>
        </div>
      </div>

      <div className="absolute -bottom-4 -left-4 sm:-left-12 bg-white rounded-card shadow-card px-4 py-3 flex items-center gap-2 border border-border animate-[float_9s_ease-in-out_infinite_1s]">
        <span className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
          <Check size={14} className="text-primary" />
        </span>
        <div>
          <p className="text-xs font-bold text-textPrimary">Lead captured</p>
          <p className="text-xs text-textSecondary">Added to CRM</p>
        </div>
      </div>
    </div>
  )
}
