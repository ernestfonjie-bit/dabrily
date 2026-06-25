'use client'

import { useState } from 'react'
import { useLocale } from 'next-intl'
import {
  CheckCircle2, Loader2, Send, User, Mail, Phone,
  Building2, MapPin, Briefcase, AlertCircle,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { trackPixelEvent } from '@/lib/pixel'

/* ─── Types ─────────────────────────────────────────── */
interface FormState {
  name: string
  email: string
  phone: string
  business: string
  province: string
  industry: string
  challenges: string[]
  service: string
  timeline: string
  casl: boolean
}

const INITIAL: FormState = {
  name: '', email: '', phone: '', business: '',
  province: '', industry: '',
  challenges: [], service: '', timeline: '', casl: false,
}

/* ─── Options ────────────────────────────────────────── */
const PROVINCES = ['Ontario', 'Québec', 'British Columbia', 'Alberta', 'Other']

const INDUSTRIES = [
  'Dental & Medical', 'Legal Office', 'Restaurant & Food Service',
  'Hair Salon & Spa', 'HVAC, Plumbing & Trades', 'Retail Boutique',
  'Physiotherapy & Wellness', 'Other',
]

const CHALLENGES = [
  { id: 'calls',    label: 'Missed calls & after-hours inquiries' },
  { id: 'followup', label: 'Slow follow-up with new leads' },
  { id: 'social',   label: 'Weak or inconsistent social media presence' },
  { id: 'google',   label: 'Not showing up on Google or Maps' },
  { id: 'noshows',  label: 'Too many appointment no-shows' },
]

const SERVICES = [
  { id: 'receptionist', label: 'AI Receptionist — answer every call 24/7' },
  { id: 'marketing',    label: 'Marketing Automation — automated follow-ups' },
  { id: 'social',       label: 'Social Media & Content — full management' },
  { id: 'seo',          label: 'SEO & Local Search — show up first on Google' },
  { id: 'unsure',       label: "Not sure — show me what I need" },
]

const TIMELINES = [
  { id: 'asap',     label: 'ASAP — this is urgent' },
  { id: 'month',    label: 'Within the next month' },
  { id: 'explore',  label: 'Just exploring options for now' },
]

/* ─── Field wrappers ─────────────────────────────────── */
function Label({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="block text-sm font-semibold text-textPrimary mb-1.5">
      {children}{required && <span className="text-secondary ml-1">*</span>}
    </label>
  )
}

function InputWrap({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div className="relative">
      <Icon size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-textTertiary pointer-events-none" />
      {children}
    </div>
  )
}

const inputClass =
  'w-full pl-10 pr-4 py-3 text-sm rounded-btn border border-border bg-white text-textPrimary placeholder:text-textTertiary focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200'

const selectClass =
  'w-full pl-10 pr-4 py-3 text-sm rounded-btn border border-border bg-white text-textPrimary focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 appearance-none cursor-pointer'

/* ─── Main Component ─────────────────────────────────── */
interface PreQualFormProps {
  onSuccess: () => void
}

export default function PreQualForm({ onSuccess }: PreQualFormProps) {
  const locale = useLocale()
  const isFr = locale === 'fr'
  const [form, setForm] = useState<FormState>(INITIAL)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  /* Helpers */
  const set = (key: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => setForm(f => ({ ...f, [key]: e.target.value }))

  const toggleChallenge = (id: string) =>
    setForm(f => ({
      ...f,
      challenges: f.challenges.includes(id)
        ? f.challenges.filter(c => c !== id)
        : [...f.challenges, id],
    }))

  const setRadio = (key: keyof FormState) => (val: string) =>
    setForm(f => ({ ...f, [key]: val }))

  /* Submit */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!form.casl) {
      setError(isFr
        ? 'Veuillez cocher la case de consentement avant de soumettre.'
        : 'Please check the consent box before submitting.')
      return
    }

    setLoading(true)

    const challengeLabels = CHALLENGES
      .filter(c => form.challenges.includes(c.id))
      .map(c => c.label)
      .join(', ') || 'None selected'

    const serviceLabel = SERVICES.find(s => s.id === form.service)?.label ?? form.service
    const timelineLabel = TIMELINES.find(t => t.id === form.timeline)?.label ?? form.timeline

    const body = {
      access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '',
      subject: `New Demo Request — ${form.business} | ${form.province}`,
      from_name: 'Dabrily Website',
      name: form.name,
      email: form.email,
      phone: form.phone,
      business: form.business,
      province: form.province,
      industry: form.industry,
      challenges: challengeLabels,
      service_interest: serviceLabel,
      timeline: timelineLabel,
      casl_consent: 'Yes — given at time of submission',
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
        trackPixelEvent('Lead', { content_name: 'book_demo_prequal' })
        onSuccess()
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

  /* ── Render ── */
  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-7">

      {/* ── Section 1: Contact Info ── */}
      <div>
        <p className="text-xs font-bold text-primary uppercase tracking-widest mb-4">
          {isFr ? '01 — Vos coordonnées' : '01 — Your Contact Info'}
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <Label required>{isFr ? 'Nom complet' : 'Full Name'}</Label>
            <InputWrap icon={User}>
              <input
                type="text" required
                placeholder={isFr ? 'Marie Tremblay' : 'John Smith'}
                value={form.name} onChange={set('name')}
                className={inputClass}
              />
            </InputWrap>
          </div>
          <div>
            <Label required>{isFr ? 'Adresse courriel' : 'Email Address'}</Label>
            <InputWrap icon={Mail}>
              <input
                type="email" required
                placeholder="you@yourbusiness.com"
                value={form.email} onChange={set('email')}
                className={inputClass}
              />
            </InputWrap>
          </div>
          <div>
            <Label required>{isFr ? 'Numéro de téléphone' : 'Phone Number'}</Label>
            <InputWrap icon={Phone}>
              <input
                type="tel" required
                placeholder="+1 (416) 555-0100"
                value={form.phone} onChange={set('phone')}
                className={inputClass}
              />
            </InputWrap>
          </div>
          <div>
            <Label required>{isFr ? "Nom de l'entreprise" : 'Business Name'}</Label>
            <InputWrap icon={Building2}>
              <input
                type="text" required
                placeholder={isFr ? 'Clinique Tremblay' : 'Smith Family Dental'}
                value={form.business} onChange={set('business')}
                className={inputClass}
              />
            </InputWrap>
          </div>
        </div>
      </div>

      {/* ── Section 2: Business Details ── */}
      <div>
        <p className="text-xs font-bold text-primary uppercase tracking-widest mb-4">
          {isFr ? '02 — Votre entreprise' : '02 — Your Business'}
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <Label required>{isFr ? 'Province' : 'Province'}</Label>
            <InputWrap icon={MapPin}>
              <select
                required value={form.province} onChange={set('province')}
                className={selectClass}
              >
                <option value="">{isFr ? '— Sélectionnez —' : '— Select —'}</option>
                {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </InputWrap>
          </div>
          <div>
            <Label required>{isFr ? "Secteur d'activité" : 'Industry'}</Label>
            <InputWrap icon={Briefcase}>
              <select
                required value={form.industry} onChange={set('industry')}
                className={selectClass}
              >
                <option value="">{isFr ? '— Sélectionnez —' : '— Select —'}</option>
                {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
              </select>
            </InputWrap>
          </div>
        </div>
      </div>

      {/* ── Section 3: Challenges ── */}
      <div>
        <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">
          {isFr ? '03 — Votre plus grand défi' : '03 — Your Biggest Challenge'}
        </p>
        <p className="text-textTertiary text-xs mb-4">
          {isFr ? "Sélectionnez tout ce qui s'applique" : 'Select all that apply'}
        </p>
        <div className="space-y-2.5">
          {CHALLENGES.map(c => (
            <label
              key={c.id}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-btn border-2 cursor-pointer transition-all duration-200 select-none',
                form.challenges.includes(c.id)
                  ? 'border-primary bg-primary/5 text-primary'
                  : 'border-border bg-white text-textSecondary hover:border-primary/40'
              )}
            >
              <div className={cn(
                'w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all',
                form.challenges.includes(c.id) ? 'bg-primary border-primary' : 'border-border'
              )}>
                {form.challenges.includes(c.id) && (
                  <CheckCircle2 size={13} className="text-white" strokeWidth={3} />
                )}
              </div>
              <input
                type="checkbox" className="sr-only"
                checked={form.challenges.includes(c.id)}
                onChange={() => toggleChallenge(c.id)}
              />
              <span className="text-sm font-medium">{c.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* ── Section 4: Service Interest ── */}
      <div>
        <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">
          {isFr ? '04 — Quel service vous intéresse?' : '04 — Which Service Interests You Most?'}
        </p>
        <p className="text-textTertiary text-xs mb-4">
          {isFr ? 'Choisissez une option' : 'Choose one'}
        </p>
        <div className="space-y-2.5">
          {SERVICES.map(s => (
            <label
              key={s.id}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-btn border-2 cursor-pointer transition-all duration-200 select-none',
                form.service === s.id
                  ? 'border-accent bg-accent/5 text-accent'
                  : 'border-border bg-white text-textSecondary hover:border-accent/40'
              )}
            >
              <div className={cn(
                'w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all',
                form.service === s.id ? 'border-accent' : 'border-border'
              )}>
                {form.service === s.id && (
                  <div className="w-2.5 h-2.5 rounded-full bg-accent" />
                )}
              </div>
              <input
                type="radio" name="service" className="sr-only"
                checked={form.service === s.id}
                onChange={() => setRadio('service')(s.id)}
              />
              <span className="text-sm font-medium">{s.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* ── Section 5: Timeline ── */}
      <div>
        <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">
          {isFr ? '05 — Quand souhaitez-vous démarrer?' : '05 — When Do You Want to Get Started?'}
        </p>
        <p className="text-textTertiary text-xs mb-4">
          {isFr ? 'Choisissez une option' : 'Choose one'}
        </p>
        <div className="space-y-2.5">
          {TIMELINES.map(t => (
            <label
              key={t.id}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-btn border-2 cursor-pointer transition-all duration-200 select-none',
                form.timeline === t.id
                  ? 'border-secondary bg-secondary/5 text-secondary'
                  : 'border-border bg-white text-textSecondary hover:border-secondary/40'
              )}
            >
              <div className={cn(
                'w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all',
                form.timeline === t.id ? 'border-secondary' : 'border-border'
              )}>
                {form.timeline === t.id && (
                  <div className="w-2.5 h-2.5 rounded-full bg-secondary" />
                )}
              </div>
              <input
                type="radio" name="timeline" className="sr-only"
                checked={form.timeline === t.id}
                onChange={() => setRadio('timeline')(t.id)}
              />
              <span className="text-sm font-medium">{t.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* ── CASL Consent ── */}
      <label className="flex items-start gap-3 cursor-pointer group">
        <div
          onClick={() => setForm(f => ({ ...f, casl: !f.casl }))}
          className={cn(
            'w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all cursor-pointer',
            form.casl ? 'bg-primary border-primary' : 'border-border group-hover:border-primary/60'
          )}
        >
          {form.casl && <CheckCircle2 size={13} className="text-white" strokeWidth={3} />}
        </div>
        <p className="text-xs text-textSecondary leading-relaxed">
          {isFr
            ? 'Je consens à recevoir des messages électroniques commerciaux de Dabrily concernant ses services d\'automatisation IA pour les petites entreprises. Je peux me désabonner à tout moment.'
            : 'I consent to receiving commercial electronic messages from Dabrily about AI automation services for small businesses. I can unsubscribe at any time.'}
          {' '}
          <span className="text-secondary font-semibold">*</span>
        </p>
      </label>

      {/* ── Error message ── */}
      {error && (
        <div className="flex items-start gap-3 p-4 bg-secondary/5 border border-secondary/30 rounded-btn">
          <AlertCircle size={16} className="text-secondary flex-shrink-0 mt-0.5" />
          <p className="text-sm text-secondary">{error}</p>
        </div>
      )}

      {/* ── Submit ── */}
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
            {isFr ? 'Soumettre & choisir mon heure' : 'Submit & Choose My Time'}
          </>
        )}
      </button>

      <p className="text-center text-textTertiary text-xs">
        {isFr
          ? 'Prend environ 2 minutes · Aucune carte de crédit requise'
          : 'Takes about 2 minutes · No credit card required'}
      </p>
    </form>
  )
}
