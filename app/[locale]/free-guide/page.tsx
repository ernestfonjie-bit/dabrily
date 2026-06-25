'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLocale } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Mail, User, Building2, CheckCircle2, Loader2, Send, AlertCircle,
  PhoneMissed, Clock, MapPin, Share2, Languages, ArrowRight, Download, Lock,
} from 'lucide-react'
import AnimateIn from '@/components/shared/AnimateIn'
import { trackPixelEvent } from '@/lib/pixel'

/* ── Types ──────────────────────────────────────── */
interface FormState {
  name: string
  email: string
  business: string
}
const INITIAL: FormState = { name: '', email: '', business: '' }

/* ── Guide content (5 problems) ────────────────── */
const GUIDE_ITEMS = [
  {
    icon: PhoneMissed,
    color: { bg: 'bg-primary/10', text: 'text-primary' },
    en: {
      title: 'Missed Calls = Missed Revenue',
      stat: 'The average missed call costs a small business $50–$300 in lost bookings. Miss just 5 calls a week and that\'s up to $6,000/month walking out the door.',
      fix: 'Fix: An AI Receptionist that answers every call, 24/7, in English and French.',
    },
    fr: {
      title: 'Les appels manqués = des revenus perdus',
      stat: 'Un appel manqué coûte en moyenne 50 $ à 300 $ en réservations perdues. Manquer 5 appels par semaine représente jusqu\'à 6 000 $ par mois qui s\'envolent.',
      fix: 'Solution : Une réceptionniste IA qui répond à chaque appel, 24h/24, en français et en anglais.',
    },
  },
  {
    icon: Clock,
    color: { bg: 'bg-accent/10', text: 'text-accent' },
    en: {
      title: 'Slow Lead Follow-Up',
      stat: '78% of customers buy from the business that responds first. If you\'re not following up within 5 minutes, you\'re losing the sale to a faster competitor.',
      fix: 'Fix: Automated follow-up sequences that respond to every inquiry instantly.',
    },
    fr: {
      title: 'Un suivi de prospects trop lent',
      stat: '78 % des clients achètent chez l\'entreprise qui répond la première. Sans relance en moins de 5 minutes, vous perdez la vente à un concurrent plus rapide.',
      fix: 'Solution : Des séquences de suivi automatisées qui répondent instantanément à chaque demande.',
    },
  },
  {
    icon: MapPin,
    color: { bg: 'bg-purple/10', text: 'text-purple' },
    en: {
      title: 'An Invisible Google Business Profile',
      stat: '93% of consumers use Google to find local businesses. An outdated or incomplete profile means you\'re invisible exactly when someone is ready to buy.',
      fix: 'Fix: Active SEO and local search management that keeps your listing current and competitive.',
    },
    fr: {
      title: 'Une fiche Google invisible',
      stat: '93 % des consommateurs utilisent Google pour trouver des entreprises locales. Une fiche incomplète vous rend invisible au moment où quelqu\'un est prêt à acheter.',
      fix: 'Solution : Une gestion active du référencement local qui garde votre fiche à jour et compétitive.',
    },
  },
  {
    icon: Share2,
    color: { bg: 'bg-secondary/10', text: 'text-secondary' },
    en: {
      title: 'Inactive Social Media',
      stat: 'Accounts that go quiet for weeks lose visibility in every platform\'s algorithm — and lose trust with potential clients researching you before they call.',
      fix: 'Fix: Full-service content creation and publishing, on-brand, every week.',
    },
    fr: {
      title: 'Des réseaux sociaux inactifs',
      stat: 'Les comptes silencieux depuis plusieurs semaines perdent en visibilité sur les algorithmes — et perdent la confiance des clients qui font des recherches avant d\'appeler.',
      fix: 'Solution : Création et publication de contenu à service complet, à votre image, chaque semaine.',
    },
  },
  {
    icon: Languages,
    color: { bg: 'bg-gold/10', text: 'text-gold' },
    en: {
      title: 'No Bilingual Coverage',
      stat: 'In Ontario and Québec, missing either English or French coverage means losing access to an entire segment of your local market.',
      fix: 'Fix: Fully bilingual service across every channel — calls, follow-ups, content, and SEO.',
    },
    fr: {
      title: 'Aucune couverture bilingue',
      stat: 'En Ontario et au Québec, l\'absence de couverture en français ou en anglais signifie perdre l\'accès à tout un segment de votre marché local.',
      fix: 'Solution : Un service entièrement bilingue sur tous les canaux — appels, suivis, contenu et référencement.',
    },
  },
]

const inputClass =
  'w-full pl-10 pr-4 py-3 text-sm rounded-btn border border-border bg-white text-textPrimary placeholder:text-textTertiary focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200'

/* ── Page ──────────────────────────────────────── */
export default function FreeGuidePage() {
  const locale = useLocale()
  const isFr = locale === 'fr'
  const [form, setForm] = useState<FormState>(INITIAL)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [unlocked, setUnlocked] = useState(false)

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [key]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const body = {
      access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '',
      subject: `Free Guide Download — ${form.business || form.name}`,
      from_name: 'Dabrily Website — Free Guide',
      name: form.name,
      email: form.email,
      business: form.business,
      source: 'Free Guide Lead Magnet',
      language: isFr ? 'French' : 'English',
    }

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await res.json()
      if (data.success) {
        trackPixelEvent('Lead', { content_name: 'free_guide' })
        setUnlocked(true)
      } else {
        throw new Error(data.message ?? 'Submission failed')
      }
    } catch {
      setError(isFr
        ? 'Une erreur est survenue. Veuillez réessayer ou nous contacter à info@dabrily.com.'
        : 'Something went wrong. Please try again or contact us at info@dabrily.com.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* ── Hero ── */}
      <section className="py-20 bg-bgSoft">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateIn>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-pill bg-primary/10 text-primary text-sm font-semibold mb-5">
              <Download size={14} />
              {isFr ? 'Guide gratuit' : 'Free Guide'}
            </span>
            <h1 className="font-heading text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold text-textPrimary mb-5 leading-tight">
              {isFr
                ? '5 choses que les PME de l\'Ontario et du Québec perdent à cause des appels manqués'
                : '5 Things Ontario & Québec Small Businesses Lose to Missed Calls'}
            </h1>
            <p className="text-textSecondary text-lg leading-relaxed max-w-2xl mx-auto">
              {isFr
                ? 'Et comment les régler. Entrez votre courriel ci-dessous pour débloquer le guide complet instantanément.'
                : '(And how to fix them.) Enter your email below to unlock the full guide instantly.'}
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* ── Form / Unlocked content ── */}
      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {!unlocked ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-bgSoft border border-border rounded-card shadow-card p-6 sm:p-10"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Lock size={18} className="text-primary" />
                  </div>
                  <p className="text-textPrimary font-semibold">
                    {isFr ? 'Débloquez le guide complet' : 'Unlock the full guide'}
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <div className="relative">
                      <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-textTertiary pointer-events-none" />
                      <input
                        type="text" required
                        placeholder={isFr ? 'Nom complet' : 'Full Name'}
                        value={form.name} onChange={set('name')}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-textTertiary pointer-events-none" />
                      <input
                        type="email" required
                        placeholder={isFr ? 'Adresse courriel' : 'Email Address'}
                        value={form.email} onChange={set('email')}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="relative">
                      <Building2 size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-textTertiary pointer-events-none" />
                      <input
                        type="text" required
                        placeholder={isFr ? "Nom de l'entreprise" : 'Business Name'}
                        value={form.business} onChange={set('business')}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="flex items-start gap-3 p-4 bg-secondary/5 border border-secondary/30 rounded-btn">
                      <AlertCircle size={16} className="text-secondary flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-secondary">{error}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-primary text-white font-bold text-base rounded-btn shadow-btn hover:bg-blue-600 hover:shadow-card-hover transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={20} className="animate-spin" />
                        {isFr ? 'Envoi en cours…' : 'Sending…'}
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        {isFr ? 'Débloquer le guide gratuit' : 'Unlock My Free Guide'}
                      </>
                    )}
                  </button>

                  <p className="text-center text-textTertiary text-xs">
                    {isFr
                      ? 'Aucun spam. Désabonnez-vous à tout moment. Conforme à la LCAP.'
                      : 'No spam. Unsubscribe anytime. CASL compliant.'}
                  </p>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="guide"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="bg-accent/10 border border-accent/30 rounded-card px-6 py-5 flex items-center gap-4 mb-10">
                  <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={20} className="text-white" />
                  </div>
                  <p className="font-bold text-textPrimary">
                    {isFr ? 'Voici votre guide complet !' : 'Here is your full guide!'}
                  </p>
                </div>

                <div className="space-y-6">
                  {GUIDE_ITEMS.map((item, i) => {
                    const Icon = item.icon
                    const c = isFr ? item.fr : item.en
                    return (
                      <AnimateIn key={item.fr.title} delay={i * 0.08}>
                        <div className="bg-bgSoft border border-border rounded-card p-6 flex gap-4">
                          <div className={`w-11 h-11 rounded-card ${item.color.bg} flex items-center justify-center flex-shrink-0`}>
                            <Icon size={20} className={item.color.text} />
                          </div>
                          <div>
                            <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${item.color.text}`}>
                              {i + 1}/5
                            </p>
                            <h3 className="font-heading font-bold text-lg text-textPrimary mb-2">
                              {c.title}
                            </h3>
                            <p className="text-textSecondary text-sm leading-relaxed mb-3">
                              {c.stat}
                            </p>
                            <p className="text-textPrimary text-sm font-semibold">
                              {c.fix}
                            </p>
                          </div>
                        </div>
                      </AnimateIn>
                    )
                  })}
                </div>

                <AnimateIn delay={0.5} className="mt-10">
                  <div className="bg-hero-gradient rounded-card p-8 text-center text-white">
                    <h3 className="font-heading text-2xl font-bold mb-3">
                      {isFr
                        ? 'Prêt à arrêter de perdre des revenus?'
                        : 'Ready to stop losing revenue to these 5 problems?'}
                    </h3>
                    <p className="text-white/90 mb-6 max-w-lg mx-auto">
                      {isFr
                        ? 'Réservez votre démo gratuite de 20 minutes et nous vous montrerons exactement où votre entreprise perd de l\'argent — et comment y remédier.'
                        : 'Book your free 20-minute demo and we\'ll show you exactly where your business is leaking money — and how to fix it.'}
                    </p>
                    <Link
                      href={`/${locale}/book-demo`}
                      className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white text-primary font-bold rounded-btn shadow-lg hover:bg-bgSoft transition-all duration-300 group"
                    >
                      {isFr ? 'Réserver ma démo gratuite' : 'Book My Free Demo'}
                      <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </AnimateIn>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}
