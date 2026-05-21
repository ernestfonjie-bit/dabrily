import Link from 'next/link'
import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { ShieldCheck } from 'lucide-react'
import LanguageToggle from '@/components/shared/LanguageToggle'

export default function Footer() {
  const locale = useLocale()
  const t = useTranslations('footer')
  const tc = useTranslations('compliance')

  const serviceLinks = [
    { href: `/${locale}/services#ai-receptionist`, label: t('services.0') },
    { href: `/${locale}/services#marketing-automation`, label: t('services.1') },
    { href: `/${locale}/services#social-media`, label: t('services.2') },
    { href: `/${locale}/services#seo`, label: t('services.3') },
  ]

  const companyLinks = [
    { href: `/${locale}/about`,        label: t('company.0') },
    { href: `/${locale}/case-studies`, label: t('company.1') },
    { href: `/${locale}/blog`,         label: t('company.2') },
    { href: `/${locale}/contact`,      label: t('company.3') },
  ]

  const legalLinks = [
    { href: `/${locale}/privacy`, label: t('legal.0') },
    { href: `/${locale}/terms`,   label: t('legal.1') },
    { href: `/${locale}/cookies`, label: t('legal.2') },
  ]

  const badges = [tc('pipeda'), tc('law25'), tc('casl'), tc('phipa')]

  return (
    <footer className="bg-bgGray border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Col 1: Brand */}
          <div className="lg:col-span-1">
            <Link href={`/${locale}`}>
              <Image src="/logo.svg" alt="Dabrily" width={140} height={34} className="mb-4" />
            </Link>
            <p className="text-textSecondary text-sm leading-relaxed mb-6">
              {t('tagline')}
            </p>
            <div className="flex flex-wrap gap-2">
              {badges.map(badge => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-pill bg-white text-primary text-xs font-semibold border border-primary/20"
                >
                  <ShieldCheck size={10} />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h3 className="font-heading font-bold text-textPrimary text-sm uppercase tracking-wider mb-5">
              {t('servicesTitle')}
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-textSecondary hover:text-primary text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Company */}
          <div>
            <h3 className="font-heading font-bold text-textPrimary text-sm uppercase tracking-wider mb-5">
              {t('companyTitle')}
            </h3>
            <ul className="space-y-3">
              {companyLinks.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-textSecondary hover:text-primary text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Legal + language toggle */}
          <div>
            <h3 className="font-heading font-bold text-textPrimary text-sm uppercase tracking-wider mb-5">
              {t('legalTitle')}
            </h3>
            <ul className="space-y-3 mb-8">
              {legalLinks.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-textSecondary hover:text-primary text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <LanguageToggle />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-textTertiary text-sm">{t('copyright')}</p>
          <a
            href="https://dabrily.com"
            className="text-textTertiary text-sm hover:text-primary transition-colors"
          >
            dabrily.com
          </a>
        </div>
      </div>
    </footer>
  )
}
