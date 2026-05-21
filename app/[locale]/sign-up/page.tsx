import type { Metadata } from 'next'
import { useLocale, useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { CheckCircle2, Shield } from 'lucide-react'
import AnimateIn from '@/components/shared/AnimateIn'
import ZohoEmbed from '@/components/zoho/ZohoEmbed'
import ComplianceBadges from '@/components/shared/ComplianceBadges'
import PaymentSection from '@/components/zoho/PaymentSection'

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'signUpPage.hero' })
  return { title: t('heading'), description: t('subheading') }
}

const BENEFITS = [
  'No credit card required to sign up',
  'Onboarding call within 1 business day',
  'Cancel anytime — no long-term contract',
  'Bilingual service: English & French',
  'PIPEDA, Law 25 & CASL compliant',
]

export default function SignUpPage() {
  const locale = useLocale()
  const t = useTranslations('signUpPage')

  return (
    <>
      {/* Hero */}
      <section className="py-20 bg-bgSoft">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateIn>
            <span className="inline-block px-4 py-1.5 rounded-pill bg-primary/10 text-primary text-sm font-semibold mb-4">
              {t('hero.label')}
            </span>
            <h1 className="font-heading text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold text-textPrimary mb-6 leading-tight">
              {t('hero.heading')}
            </h1>
            <p className="text-textSecondary text-xl leading-relaxed">{t('hero.subheading')}</p>
          </AnimateIn>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-[1fr_380px] gap-16 items-start">
          {/* Left: Form */}
          <AnimateIn>
            <div className="bg-white rounded-card border border-border p-8 shadow-card">
              <ZohoEmbed
                src={process.env.ZOHO_SIGNUP_FORM_URL}
                title="Dabrily Sign-Up Form"
                height={700}
              />

              {/* CASL notice */}
              <div className="mt-6 p-4 bg-bgSoft rounded-2xl border border-border flex gap-3">
                <Shield size={16} className="text-primary flex-shrink-0 mt-0.5" />
                <p className="text-xs text-textSecondary leading-relaxed">
                  {locale === 'fr' ? t('caslFr' as any) : t('caslEn' as any)}
                </p>
              </div>
            </div>

            {/* Payment stub */}
            <PaymentSection />
          </AnimateIn>

          {/* Right: Benefits */}
          <AnimateIn delay={0.15}>
            <div className="space-y-6">
              <div className="bg-white rounded-card border border-border p-6 shadow-card">
                <h2 className="font-heading font-bold text-xl text-textPrimary mb-6">
                  What you get
                </h2>
                <ul className="space-y-4">
                  {BENEFITS.map(benefit => (
                    <li key={benefit} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-textSecondary text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-primary/5 rounded-card border border-primary/20 p-6">
                <h3 className="font-bold text-textPrimary mb-2">Compliance first</h3>
                <p className="text-textSecondary text-sm mb-4 leading-relaxed">
                  Your data is handled in compliance with Canadian privacy law. Full stop.
                </p>
                <ComplianceBadges />
              </div>
            </div>
          </AnimateIn>
        </div>
      </div>
    </>
  )
}
