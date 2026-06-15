'use client'

import { useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Calendar, Video, FileText, CheckCircle2,
  Clock, Phone, MessageSquare, ArrowDown,
} from 'lucide-react'
import AnimateIn from '@/components/shared/AnimateIn'
import PreQualForm from '@/components/shared/PreQualForm'

/* ── What-to-expect steps ──────────────────────── */
const EXPECT_ICONS = [FileText, Video, MessageSquare]
const EXPECT_COLORS = [
  { bg: 'bg-primary/10', text: 'text-primary' },
  { bg: 'bg-purple/10',  text: 'text-purple'  },
  { bg: 'bg-accent/10',  text: 'text-accent'  },
]

const TRUST = [
  { icon: Clock,    en: 'Free 20-minute call',          fr: 'Appel gratuit de 20 min' },
  { icon: Phone,    en: 'No commitment required',        fr: 'Aucun engagement requis' },
  { icon: Calendar, en: 'Available in English & French', fr: 'Disponible en FR et EN'   },
]

/* ── Booking calendar (Calendly) placeholder / embed ── */
function BookingCalendar({ locale }: { locale: string }) {
  const src = process.env.NEXT_PUBLIC_BOOKING_URL
  const isFr = locale === 'fr'

  if (!src) {
    return (
      <div className="rounded-card border-2 border-dashed border-primary/30 bg-bgSoft flex flex-col items-center justify-center text-center p-12 min-h-[320px]">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-5">
          <Calendar size={28} className="text-primary" />
        </div>
        <h3 className="font-heading font-bold text-xl text-textPrimary mb-2">
          {isFr ? 'Calendrier de réservation' : 'Booking Calendar'}
        </h3>
        <p className="text-textSecondary text-sm max-w-sm leading-relaxed mb-4">
          {isFr
            ? 'Votre calendrier Calendly apparaîtra ici. Ajoutez la variable NEXT_PUBLIC_BOOKING_URL dans Vercel.'
            : 'Your Calendly booking calendar will appear here. Add the NEXT_PUBLIC_BOOKING_URL variable in Vercel to activate it.'}
        </p>
        <span className="text-xs text-primary font-mono bg-primary/10 px-3 py-1.5 rounded-pill">
          NEXT_PUBLIC_BOOKING_URL
        </span>
      </div>
    )
  }

  const embedUrl = `${src}?embed_type=Inline&hide_gdpr_banner=1&background_color=ffffff&text_color=0f172a&primary_color=0a6cff`

  return (
    <iframe
      src={embedUrl}
      title={isFr ? 'Réserver un appel Dabrily' : 'Book a Dabrily call'}
      width="100%"
      height="700"
      className="rounded-card border border-border"
      frameBorder="0"
    />
  )
}

/* ── Page ──────────────────────────────────────── */
export default function BookDemoPage() {
  const locale = useLocale()
  const isFr = locale === 'fr'
  const [submitted, setSubmitted] = useState(false)

  const steps = isFr
    ? [
        { title: 'Parlez-nous de vous',    desc: 'Répondez à 9 questions rapides (≈ 2 min). Cela nous aide à préparer une démo 100% pertinente pour votre secteur.' },
        { title: 'Choisissez votre heure', desc: 'Sélectionnez le créneau qui vous convient dans notre calendrier en temps réel.' },
        { title: 'Votre entreprise grandit',desc: 'Notre équipe vous appelle, vous montre l\'outil en direct et propose une recommandation sur mesure.' },
      ]
    : [
        { title: 'Tell us about yourself', desc: 'Answer 9 quick questions (≈ 2 min). This helps us prepare a demo that is 100% relevant to your industry.' },
        { title: 'Pick your time',          desc: 'Choose the slot that works for you from our live calendar — available 7 days a week.' },
        { title: 'Your business grows',     desc: 'Our team calls you, shows the tool live, and gives you a custom recommendation with no pressure.' },
      ]

  return (
    <>
      {/* ── Hero ── */}
      <section className="py-20 bg-bgSoft">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateIn>
            <span className="inline-block px-4 py-1.5 rounded-pill bg-primary/10 text-primary text-sm font-semibold mb-4">
              {isFr ? 'Réserver une démo' : 'Book a Demo'}
            </span>
            <h1 className="font-heading text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold text-textPrimary mb-6 leading-tight">
              {isFr ? 'Voyez Dabrily en action.' : 'See Dabrily in action.'}
            </h1>
            <p className="text-textSecondary text-xl leading-relaxed max-w-2xl mx-auto">
              {isFr
                ? 'Deux étapes simples : présentez-vous, puis choisissez votre créneau. Aucun engagement.'
                : 'Two simple steps: introduce yourself, then pick your slot. No commitment, no pressure.'}
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap justify-center gap-6 mt-8">
              {TRUST.map(({ icon: Icon, en, fr }) => (
                <span key={en} className="flex items-center gap-2 text-textSecondary text-sm">
                  <CheckCircle2 size={15} className="text-accent" />
                  {isFr ? fr : en}
                </span>
              ))}
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="py-16 bg-white border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-8">
            {steps.map((step, i) => {
              const Icon = EXPECT_ICONS[i]
              const { bg, text } = EXPECT_COLORS[i]
              return (
                <AnimateIn key={step.title} delay={i * 0.1} className="text-center">
                  <div className={`w-12 h-12 rounded-card ${bg} flex items-center justify-center mx-auto mb-4`}>
                    <Icon size={22} className={text} />
                  </div>
                  <div className={`text-xs font-bold ${text} uppercase tracking-widest mb-2`}>
                    Step {i + 1}
                  </div>
                  <h3 className="font-heading font-bold text-textPrimary mb-2">{step.title}</h3>
                  <p className="text-textSecondary text-sm leading-relaxed">{step.desc}</p>
                </AnimateIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Main content: form → calendar ── */}
      <section className="py-20 bg-bgSoft">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

          <AnimatePresence mode="wait">
            {!submitted ? (
              /* ── STEP 1: Pre-qualification form ── */
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {/* Section header */}
                <div className="text-center mb-10">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white font-bold text-lg mb-4">
                    1
                  </div>
                  <h2 className="font-heading text-2xl font-bold text-textPrimary mb-2">
                    {isFr ? 'Parlez-nous de votre entreprise' : 'Tell us about your business'}
                  </h2>
                  <p className="text-textSecondary">
                    {isFr
                      ? 'Environ 2 minutes · Nous prépare une démo sur mesure'
                      : 'About 2 minutes · Helps us prepare a tailored demo'}
                  </p>
                </div>

                <div className="bg-white rounded-card border border-border shadow-card p-6 sm:p-10">
                  <PreQualForm onSuccess={() => setSubmitted(true)} />
                </div>
              </motion.div>
            ) : (
              /* ── STEP 2: Success + calendar ── */
              <motion.div
                key="calendar"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {/* Success banner */}
                <div className="bg-accent/10 border border-accent/30 rounded-card px-6 py-5 flex items-center gap-4 mb-10">
                  <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-textPrimary">
                      {isFr ? 'Vos informations ont été reçues !' : 'Your information was received!'}
                    </p>
                    <p className="text-textSecondary text-sm">
                      {isFr
                        ? 'Maintenant, choisissez l\'heure qui vous convient ci-dessous.'
                        : 'Now, choose the time that works best for you below.'}
                    </p>
                  </div>
                </div>

                {/* Step header */}
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent text-white font-bold text-lg mb-4">
                    2
                  </div>
                  <h2 className="font-heading text-2xl font-bold text-textPrimary mb-2">
                    {isFr ? 'Choisissez votre créneau' : 'Choose your time slot'}
                  </h2>
                  <div className="flex items-center justify-center gap-2 text-textTertiary text-sm">
                    <ArrowDown size={14} className="animate-bounce" />
                    {isFr ? 'Sélectionnez une date ci-dessous' : 'Select a date below'}
                  </div>
                </div>

                {/* Booking calendar */}
                <BookingCalendar locale={locale} />

                {/* Fallback direct contact */}
                <p className="text-center text-textTertiary text-sm mt-6">
                  {isFr ? 'Préférez-vous nous contacter directement ? ' : 'Prefer to reach us directly? '}
                  <a href="mailto:info@dabrily.com" className="text-primary font-semibold hover:underline">
                    info@dabrily.com
                  </a>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}
