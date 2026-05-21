'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import LanguageToggle from '@/components/shared/LanguageToggle'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const locale = useLocale()
  const t = useTranslations('nav')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: `/${locale}/services`,     label: t('services') },
    { href: `/${locale}/about`,        label: t('about') },
    { href: `/${locale}/case-studies`, label: t('caseStudies') },
    { href: `/${locale}/blog`,         label: t('blog') },
  ]

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled ? 'bg-white shadow-[0_2px_20px_rgba(0,0,0,0.08)]' : 'bg-white/95 backdrop-blur-sm'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href={`/${locale}`} className="flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md">
              <Image src="/logo.svg" alt="Dabrily" width={160} height={38} priority />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
              {links.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-textSecondary hover:text-primary font-medium text-sm transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full rounded-full" />
                </Link>
              ))}
            </nav>

            {/* Desktop right actions */}
            <div className="hidden lg:flex items-center gap-3">
              <LanguageToggle />
              <Link
                href={`/${locale}/sign-up`}
                className="px-4 py-2 text-sm font-semibold text-primary border-2 border-primary/30 rounded-btn hover:border-primary hover:bg-bgSoft transition-all duration-200"
              >
                {t('signUp')}
              </Link>
              <Link
                href={`/${locale}/book-demo`}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-primary rounded-btn hover:bg-blue-600 shadow-btn hover:shadow-card-hover transition-all duration-200"
              >
                {t('bookDemo')}
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden p-2 rounded-lg text-textPrimary hover:bg-bgSoft transition-colors"
              onClick={() => setOpen(!open)}
              aria-label={open ? t('mobileMenuClose') : t('mobileMenu')}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-white flex flex-col lg:hidden"
          >
            <div className="flex items-center justify-between px-4 h-16 border-b border-border">
              <Image src="/logo.svg" alt="Dabrily" width={140} height={34} />
              <button
                onClick={() => setOpen(false)}
                className="p-2 rounded-lg text-textPrimary hover:bg-bgSoft"
                aria-label={t('mobileMenuClose')}
              >
                <X size={22} />
              </button>
            </div>

            <nav className="flex-1 px-6 py-8 flex flex-col gap-2" aria-label="Mobile navigation">
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 px-4 text-lg font-semibold text-textPrimary hover:text-primary hover:bg-bgSoft rounded-card transition-all"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="px-6 pb-10 flex flex-col gap-3">
              <LanguageToggle className="self-start" />
              <Link
                href={`/${locale}/sign-up`}
                onClick={() => setOpen(false)}
                className="w-full py-3 text-center font-semibold text-primary border-2 border-primary rounded-btn hover:bg-bgSoft transition-all"
              >
                {t('signUp')}
              </Link>
              <Link
                href={`/${locale}/book-demo`}
                onClick={() => setOpen(false)}
                className="w-full py-3 text-center font-semibold text-white bg-primary rounded-btn shadow-btn hover:bg-blue-600 transition-all"
              >
                {t('bookDemo')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer */}
      <div className="h-16 lg:h-20" />
    </>
  )
}
