import Link from 'next/link'
import { useLocale } from 'next-intl'
import AnimateIn from '@/components/shared/AnimateIn'
import { ArrowRight, Calendar } from 'lucide-react'

export default function SignUpStrip() {
  const locale = useLocale()
  const isFr = locale === 'fr'

  return (
    <section className="py-16 bg-primary/5 border-y border-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateIn className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-card bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Calendar size={22} className="text-primary" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl text-textPrimary">
                {isFr ? 'Prêt à voir Dabrily en action?' : 'Ready to see Dabrily in action?'}
              </h3>
              <p className="text-textSecondary text-sm mt-0.5">
                {isFr
                  ? 'Démo gratuite de 20 min · Aucun engagement · Disponible EN & FR'
                  : 'Free 20-min demo · No commitment · Available in EN & FR'}
              </p>
            </div>
          </div>
          <Link
            href={`/${locale}/book-demo`}
            className="flex-shrink-0 inline-flex items-center gap-2 px-7 py-4 bg-primary text-white font-semibold rounded-btn shadow-btn hover:bg-blue-600 hover:shadow-card-hover transition-all duration-300 group"
          >
            {isFr ? 'Réserver ma démo gratuite' : 'Book My Free Demo'}
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </AnimateIn>
      </div>
    </section>
  )
}
