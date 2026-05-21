import type { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import AnimateIn from '@/components/shared/AnimateIn'

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'termsPage' })
  return { title: t('title') }
}

export default function TermsPage({ params: { locale } }: { params: { locale: string } }) {
  const t = useTranslations('termsPage')
  const isFr = locale === 'fr'

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <AnimateIn>
        <h1 className="font-heading text-4xl font-extrabold text-textPrimary mb-2">{t('title')}</h1>
        <p className="text-textTertiary mb-12">{t('lastUpdated')}</p>
      </AnimateIn>

      <AnimateIn delay={0.1}>
        <div className="prose prose-slate max-w-none prose-headings:font-heading prose-headings:text-textPrimary prose-a:text-primary">
          {isFr ? <TermsContentFr /> : <TermsContentEn />}
        </div>
      </AnimateIn>
    </div>
  )
}

function TermsContentEn() {
  return (
    <>
      <h2>1. Acceptance of Terms</h2>
      <p>By accessing or using dabrily.com (the &ldquo;Website&rdquo;), you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree to these terms, please do not use this Website.</p>

      <h2>2. Description of Services</h2>
      <p>Dabrily provides AI-powered automation services for small and medium-sized businesses, including AI Receptionist, Marketing Automation, Social Media Management, and SEO &amp; Local Search services (collectively, the &ldquo;Services&rdquo;). Service terms are set out in individual service agreements.</p>

      <h2>3. Use of the Website</h2>
      <p>You may use this Website for lawful purposes only. You agree not to:</p>
      <ul>
        <li>Use the Website in any way that violates applicable federal, provincial, or local laws</li>
        <li>Transmit any unsolicited commercial communications</li>
        <li>Attempt to gain unauthorised access to any portion of the Website or its related systems</li>
        <li>Use automated means to access or scrape content from the Website</li>
      </ul>

      <h2>4. Intellectual Property</h2>
      <p>All content on this Website — including text, graphics, logos, and software — is the property of Dabrily or its licensors and is protected by Canadian copyright law. You may not reproduce, distribute, or create derivative works without our express written permission.</p>

      <h2>5. Disclaimer of Warranties</h2>
      <p>The Website and its content are provided &ldquo;as is&rdquo; without warranties of any kind, express or implied. Dabrily does not warrant that the Website will be uninterrupted, error-free, or free of viruses or other harmful components.</p>

      <h2>6. Limitation of Liability</h2>
      <p>To the maximum extent permitted by law, Dabrily shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Website or Services, even if we have been advised of the possibility of such damages.</p>

      <h2>7. Governing Law</h2>
      <p>These Terms of Service are governed by and construed in accordance with the laws of the Province of Ontario and the federal laws of Canada applicable therein. Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts of Ontario.</p>

      <h2>8. Changes to Terms</h2>
      <p>We reserve the right to modify these Terms of Service at any time. Changes take effect immediately upon posting. Your continued use of the Website constitutes acceptance of the revised terms.</p>

      <h2>9. Contact</h2>
      <p>For questions about these terms: <a href="mailto:hello@dabrily.com">hello@dabrily.com</a></p>
    </>
  )
}

function TermsContentFr() {
  return (
    <>
      <h2>1. Acceptation des conditions</h2>
      <p>En accédant au site dabrily.com, vous acceptez les présentes Conditions d&rsquo;utilisation et notre Politique de confidentialité.</p>

      <h2>2. Description des services</h2>
      <p>Dabrily fournit des services d&rsquo;automatisation IA aux PME, notamment la Réceptionniste IA, l&rsquo;Automatisation marketing, la Gestion des réseaux sociaux et le Référencement local.</p>

      <h2>3. Utilisation du site</h2>
      <p>Vous vous engagez à utiliser ce site uniquement à des fins légales et conformément aux lois fédérales et provinciales applicables.</p>

      <h2>4. Propriété intellectuelle</h2>
      <p>Tout le contenu de ce site est la propriété de Dabrily ou de ses concédants et est protégé par le droit d&rsquo;auteur canadien.</p>

      <h2>5. Limitation de responsabilité</h2>
      <p>Dans toute la mesure permise par la loi, Dabrily ne sera pas responsable des dommages indirects, consécutifs ou punitifs résultant de l&rsquo;utilisation du site.</p>

      <h2>6. Droit applicable</h2>
      <p>Les présentes conditions sont régies par les lois de la Province d&rsquo;Ontario et les lois fédérales du Canada.</p>

      <h2>7. Contact</h2>
      <p><a href="mailto:hello@dabrily.com">hello@dabrily.com</a></p>
    </>
  )
}
