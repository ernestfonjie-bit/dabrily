import type { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import AnimateIn from '@/components/shared/AnimateIn'

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'privacyPage' })
  return { title: t('title') }
}

export default function PrivacyPage({ params: { locale } }: { params: { locale: string } }) {
  const t = useTranslations('privacyPage')
  const isFr = locale === 'fr'

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <AnimateIn>
        <h1 className="font-heading text-4xl font-extrabold text-textPrimary mb-2">{t('title')}</h1>
        <p className="text-textTertiary mb-12">{t('lastUpdated')}</p>
      </AnimateIn>

      <AnimateIn delay={0.1}>
        <div className="prose prose-slate max-w-none prose-headings:font-heading prose-headings:text-textPrimary prose-a:text-primary">
          {isFr ? <PrivacyContentFr /> : <PrivacyContentEn />}
        </div>
      </AnimateIn>
    </div>
  )
}

function PrivacyContentEn() {
  return (
    <>
      <h2>1. Introduction</h2>
      <p>Dabrily (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is committed to protecting the personal information of our website visitors and clients. This Privacy Policy describes how we collect, use, disclose, and safeguard personal information in accordance with Canada&rsquo;s <strong>Personal Information Protection and Electronic Documents Act (PIPEDA)</strong>, <strong>Québec&rsquo;s Law 25 (Act respecting the protection of personal information in the private sector)</strong>, the <strong>Canadian Anti-Spam Legislation (CASL)</strong>, and Ontario&rsquo;s <strong>Personal Health Information Protection Act (PHIPA)</strong> for applicable healthcare clients.</p>
      <p>By visiting dabrily.com or using our services, you agree to the terms of this Privacy Policy.</p>

      <h2>2. Privacy Officer</h2>
      <p>Dabrily has designated a Privacy Officer responsible for compliance with applicable privacy laws:</p>
      <p><strong>Ernest Fonjie</strong><br />Privacy Officer, Dabrily<br />Email: <a href="mailto:info@dabrily.com">info@dabrily.com</a><br />Location: Ontario, Canada</p>

      <h2>3. Information We Collect</h2>
      <p>We collect personal information that you voluntarily provide when you:</p>
      <ul>
        <li>Complete our sign-up or contact forms</li>
        <li>Book a discovery call through Zoho Bookings</li>
        <li>Subscribe to our blog or email list</li>
        <li>Communicate with us by email or phone</li>
      </ul>
      <p>The types of personal information we may collect include: name, business name, email address, phone number, province, industry, and service interests. We collect only the minimum information necessary for the stated purpose (<em>data minimisation</em>).</p>
      <p>We do not collect sensitive personal information (such as financial data or health information) through our standard website forms. Healthcare clients who engage Dabrily for AI Receptionist services are subject to a separate PHIPA data-handling agreement.</p>

      <h2>4. Cookies and Tracking Technologies</h2>
      <p>We use cookies and similar technologies to operate and improve our website. You may manage your cookie preferences through the consent banner on your first visit. See our <a href="/en/cookies">Cookie Policy</a> for full details.</p>
      <p>We do not currently use analytics tools on this website. If you accept marketing cookies, the Meta Pixel measures visits from our Facebook and Instagram ads. We will update this policy before adding any other tracking tool.</p>

      <h2>5. How We Use Your Information</h2>
      <p>We use your personal information to:</p>
      <ul>
        <li>Respond to your inquiries and provide our services</li>
        <li>Send commercial electronic messages you have consented to receive (CASL)</li>
        <li>Improve our website and services</li>
        <li>Comply with legal obligations</li>
      </ul>
      <p>We will not use your personal information for any purpose other than those described above without your consent.</p>

      <h2>6. CASL Consent</h2>
      <p>Before sending commercial electronic messages (email or SMS), we obtain your express or implied consent as required by CASL. Every commercial message includes an unsubscribe mechanism. Consent is timestamped and stored in our CRM. You may withdraw consent at any time by clicking &ldquo;Unsubscribe&rdquo; in any email or by contacting us at info@dabrily.com.</p>

      <h2>7. Disclosure of Personal Information</h2>
      <p>We do not sell your personal information. We may disclose your information to:</p>
      <ul>
        <li><strong>Zoho Corporation</strong> — our CRM, forms, bookings, and email platform provider, acting as a service provider under our instructions</li>
        <li><strong>Vercel Inc.</strong> — hosts this website; its servers may be located outside Canada</li>
        <li><strong>Calendly</strong> and <strong>Web3Forms</strong> — process demo bookings and form submissions you send us</li>
        <li><strong>Meta Platforms</strong> — only if you accept marketing cookies (Meta Pixel)</li>
        <li>Government authorities, where required by law</li>
      </ul>
      <p>These providers process data under their own privacy terms and our instructions. Some may store or process information outside Canada or Québec.</p>

      <h2>8. Retention</h2>
      <p>We retain personal information only as long as necessary for the purposes described or as required by law. Lead and client records are retained for a maximum of 7 years for tax and legal compliance purposes. Upon request, records will be deleted within 30 days.</p>

      <h2>9. Your Rights</h2>
      <p>Under PIPEDA and Québec Law 25, you have the right to:</p>
      <ul>
        <li>Access the personal information we hold about you</li>
        <li>Request correction of inaccurate information</li>
        <li>Request deletion of your personal information</li>
        <li>Withdraw consent to processing at any time</li>
        <li>File a complaint with the Office of the Privacy Commissioner of Canada</li>
      </ul>
      <p>Québec residents have additional rights under Law 25, including the right to data portability and the right to be informed of automated decision-making.</p>
      <p>To exercise any of these rights, contact: <a href="mailto:info@dabrily.com">info@dabrily.com</a></p>

      <h2>10. Security</h2>
      <p>We implement technical and organisational measures to protect your personal information against unauthorised access, disclosure, alteration, or destruction. These include encrypted data transmission (HTTPS), access controls, and regular security assessments.</p>

      <h2>11. Breach Notification</h2>
      <p>In the event of a privacy breach involving a real risk of significant harm, we will notify affected individuals and the Office of the Privacy Commissioner as required by PIPEDA. For Québec residents, we will also notify the Commission d&rsquo;accès à l&rsquo;information (CAI) within 72 hours as required by Law 25.</p>

      <h2>12. Privacy Impact Assessments (Québec Law 25)</h2>
      <p>Before implementing projects involving personal information that may pose privacy risks, Dabrily conducts Privacy Impact Assessments (PIAs) as required by Québec Law 25.</p>

      <h2>13. Changes to This Policy</h2>
      <p>We may update this Privacy Policy from time to time. We will post the updated policy on this page with a revised date. Continued use of our website after changes constitutes your acceptance of the updated policy.</p>

      <h2>14. Contact Us</h2>
      <p>For any privacy-related questions or requests, please contact our Privacy Officer:<br /><a href="mailto:info@dabrily.com">info@dabrily.com</a></p>
    </>
  )
}

function PrivacyContentFr() {
  return (
    <>
      <h2>1. Introduction</h2>
      <p>Dabrily (&laquo;&nbsp;nous&nbsp;&raquo;, &laquo;&nbsp;notre&nbsp;&raquo;) s&rsquo;engage à protéger les renseignements personnels de ses visiteurs et clients. La présente politique de confidentialité décrit comment nous recueillons, utilisons, divulguons et protégeons les renseignements personnels conformément à la <strong>Loi sur la protection des renseignements personnels et les documents électroniques (LPRPDE)</strong> du Canada, à la <strong>Loi 25 du Québec</strong>, à la <strong>Loi canadienne anti-pourriel (LCAP)</strong> et à la <strong>Loi sur la protection des renseignements personnels sur la santé (LPRPS)</strong> de l&rsquo;Ontario pour les clients du secteur de la santé.</p>

      <h2>2. Responsable de la protection des renseignements personnels</h2>
      <p>Dabrily a désigné un responsable de la protection des renseignements personnels :</p>
      <p><strong>Ernest Fonjie</strong><br />Responsable, Protection des renseignements personnels<br />Courriel : <a href="mailto:info@dabrily.com">info@dabrily.com</a><br />Lieu : Ontario, Canada</p>

      <h2>3. Renseignements que nous recueillons</h2>
      <p>Nous recueillons uniquement les renseignements nécessaires à la finalité déclarée (minimisation des données). Cela peut inclure : nom, nom de l&rsquo;entreprise, adresse courriel, numéro de téléphone, province, secteur d&rsquo;activité et services d&rsquo;intérêt.</p>

      <h2>4. Vos droits (Loi 25)</h2>
      <p>En vertu de la Loi 25, vous avez le droit d&rsquo;accéder à vos renseignements, de les faire corriger, de demander leur suppression, de retirer votre consentement et de déposer une plainte auprès de la Commission d&rsquo;accès à l&rsquo;information (CAI).</p>

      <h2>5. Notification des incidents</h2>
      <p>En cas d&rsquo;incident de confidentialité, nous informerons la CAI dans un délai de 72 heures conformément à la Loi 25, ainsi que les personnes concernées si le risque de préjudice grave est réel.</p>

      <h2>6. Nous contacter</h2>
      <p><a href="mailto:info@dabrily.com">info@dabrily.com</a></p>
    </>
  )
}
