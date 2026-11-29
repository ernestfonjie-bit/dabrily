import type { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import AnimateIn from '@/components/shared/AnimateIn'

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'cookiesPage' })
  return { title: t('title') }
}

export default function CookiesPage({ params: { locale } }: { params: { locale: string } }) {
  const t = useTranslations('cookiesPage')
  const isFr = locale === 'fr'

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <AnimateIn>
        <h1 className="font-heading text-4xl font-extrabold text-textPrimary mb-2">{t('title')}</h1>
        <p className="text-textTertiary mb-12">{t('lastUpdated')}</p>
      </AnimateIn>

      <AnimateIn delay={0.1}>
        <div className="prose prose-slate max-w-none prose-headings:font-heading prose-headings:text-textPrimary prose-a:text-primary">
          {isFr ? <CookiesContentFr /> : <CookiesContentEn />}
        </div>
      </AnimateIn>
    </div>
  )
}

function CookiesContentEn() {
  return (
    <>
      <h2>What Are Cookies?</h2>
      <p>Cookies are small text files stored on your device when you visit a website. They help websites remember your preferences and improve your experience.</p>

      <h2>Cookie Categories</h2>

      <h3>Necessary Cookies (Always Active)</h3>
      <p>These cookies are essential for the Website to function correctly. They cannot be disabled.</p>
      <table>
        <thead><tr><th>Cookie</th><th>Purpose</th><th>Duration</th></tr></thead>
        <tbody>
          <tr><td>dabrily-cookie-consent</td><td>Stores your cookie preferences</td><td>1 year</td></tr>
        </tbody>
      </table>

      <h3>Analytics Cookies (Optional)</h3>
      <p>We do not currently use analytics cookies on this website.</p>

      <h3>Marketing Cookies (Optional)</h3>
      <p>If you consent, third-party tools such as Zoho SalesIQ and the Meta Pixel may set cookies for chat, visitor tracking and ad measurement.</p>
      <table>
        <thead><tr><th>Tool</th><th>Purpose</th><th>Provider</th></tr></thead>
        <tbody>
          <tr><td>Zoho SalesIQ</td><td>Live chat and visitor tracking</td><td>Zoho Corporation</td></tr>
          <tr><td>Meta Pixel</td><td>Measuring visits from Facebook and Instagram ads</td><td>Meta Platforms</td></tr>
        </tbody>
      </table>

      <h2>Managing Your Preferences</h2>
      <p>You can manage your cookie preferences at any time by clicking the cookie banner that appears on your first visit, or by clearing your browser storage. You may also control cookies through your browser settings.</p>

      <h2>Contact</h2>
      <p>For questions about our use of cookies: <a href="mailto:info@dabrily.com">info@dabrily.com</a></p>
    </>
  )
}

function CookiesContentFr() {
  return (
    <>
      <h2>Que sont les témoins?</h2>
      <p>Les témoins (cookies) sont de petits fichiers texte stockés sur votre appareil lors de votre visite sur un site web. Ils aident les sites à mémoriser vos préférences et à améliorer votre expérience.</p>

      <h2>Catégories de témoins</h2>

      <h3>Témoins nécessaires (toujours actifs)</h3>
      <p>Ces témoins sont essentiels au fonctionnement du site et ne peuvent pas être désactivés.</p>

      <h3>Témoins analytiques (optionnels)</h3>
      <p>Nous n&rsquo;utilisons actuellement aucun témoin analytique sur ce site.</p>

      <h3>Témoins marketing (optionnels)</h3>
      <p>Si vous y consentez, des outils tiers tels que Zoho SalesIQ et le pixel Meta peuvent définir des témoins pour le clavardage, le suivi des visites et la mesure des publicités.</p>

      <h2>Gérer vos préférences</h2>
      <p>Vous pouvez gérer vos préférences en matière de témoins à tout moment via la bannière de consentement ou en effaçant le stockage de votre navigateur.</p>

      <h2>Contact</h2>
      <p><a href="mailto:info@dabrily.com">info@dabrily.com</a></p>
    </>
  )
}
