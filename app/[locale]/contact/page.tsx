import type { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { Mail, MapPin, Clock } from 'lucide-react'
import AnimateIn from '@/components/shared/AnimateIn'
import ZohoEmbed from '@/components/zoho/ZohoEmbed'

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'contactPage.hero' })
  return { title: t('heading'), description: t('subheading') }
}

export default function ContactPage() {
  const t = useTranslations('contactPage')

  const contactInfo = [
    { icon: Mail,  value: 'info@dabrily.com',  label: 'Email', href: 'mailto:info@dabrily.com' },
    { icon: MapPin, value: t('info.location'), label: 'Location', href: null },
    { icon: Clock, value: t('info.response'),  label: 'Response time', href: null },
  ]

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
        <div className="grid lg:grid-cols-[1fr_360px] gap-16 items-start">
          {/* Left: Form */}
          <AnimateIn>
            <div className="bg-white rounded-card border border-border p-8 shadow-card">
              <h2 className="font-heading font-bold text-xl text-textPrimary mb-6">Send us a message</h2>
              <ZohoEmbed
                src={process.env.ZOHO_CONTACT_FORM_URL}
                title="Contact Form"
                height={580}
              />
            </div>
          </AnimateIn>

          {/* Right: Contact info */}
          <AnimateIn delay={0.15}>
            <div className="space-y-4">
              {contactInfo.map(({ icon: Icon, value, label, href }) => (
                <div key={label} className="bg-white rounded-card border border-border p-5 shadow-card flex gap-4 items-center">
                  <div className="w-11 h-11 rounded-card bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-textTertiary font-medium mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="font-semibold text-primary hover:underline">{value}</a>
                    ) : (
                      <p className="font-semibold text-textPrimary">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </AnimateIn>
        </div>
      </div>
    </>
  )
}
