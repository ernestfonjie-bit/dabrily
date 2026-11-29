import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import Hero from '@/components/home/Hero'
import ProofStrip from '@/components/home/ProofStrip'
import ProblemSolution from '@/components/home/ProblemSolution'
import ServicesGrid from '@/components/home/ServicesGrid'
import HowItWorks from '@/components/home/HowItWorks'
import StatsBar from '@/components/home/StatsBar'
import SignUpStrip from '@/components/home/SignUpStrip'
import CTABanner from '@/components/home/CTABanner'

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'hero' })
  return {
    title: locale === 'fr'
      ? 'Dabrily — Réceptionniste IA bilingue pour les PME de l’Ontario et du Québec'
      : 'Dabrily — Bilingual AI Receptionist for Ontario & Québec Businesses',
    description: t('subheadline'),
  }
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProofStrip />
      <ProblemSolution />
      <ServicesGrid />
      <HowItWorks />
      <StatsBar />
      <SignUpStrip />
      <CTABanner />
    </>
  )
}
