import type { Metadata } from 'next'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { getAllPosts } from '@/lib/blog'
import { Calendar, Clock, ArrowRight } from 'lucide-react'
import AnimateIn from '@/components/shared/AnimateIn'
import ZohoEmbed from '@/components/zoho/ZohoEmbed'

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'blogPage.hero' })
  return { title: t('heading'), description: t('subheading') }
}

const CATEGORY_COLORS: Record<string, string> = {
  'AI Receptionist':     'bg-primary/10 text-primary',
  'Réceptionniste IA':   'bg-primary/10 text-primary',
  'Marketing Automation':'bg-accent/10 text-accent',
  'Automatisation marketing': 'bg-accent/10 text-accent',
  'SEO':                 'bg-purple/10 text-purple',
  'Référencement':       'bg-purple/10 text-purple',
  'Ontario Business':    'bg-secondary/10 text-secondary',
  'Entreprises ontariennes': 'bg-secondary/10 text-secondary',
  'Québec Business':     'bg-gold/10 text-gold',
  'Entreprises québécoises': 'bg-gold/10 text-gold',
}

export default async function BlogPage({ params: { locale } }: { params: { locale: string } }) {
  const posts = getAllPosts(locale)
  const t = await getTranslations({ locale, namespace: 'blogPage' })

  return (
    <>
      {/* Hero */}
      <section className="py-24 bg-bgSoft">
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
        <div className="grid lg:grid-cols-[1fr_320px] gap-12">
          {/* Posts */}
          <div>
            {posts.length === 0 ? (
              <AnimateIn>
                <div className="text-center py-20 bg-bgSoft rounded-card border border-border">
                  <p className="text-textTertiary text-lg">Articles coming soon.</p>
                </div>
              </AnimateIn>
            ) : (
              <div className="space-y-8">
                {posts.map((post, i) => (
                  <AnimateIn key={post.slug} delay={i * 0.08}>
                    <article className="bg-white rounded-card border border-border shadow-card hover:shadow-card-hover transition-all duration-300 p-6 group">
                      <div className="flex items-center gap-3 mb-4">
                        <span className={`px-3 py-1 rounded-pill text-xs font-semibold ${CATEGORY_COLORS[post.category] ?? 'bg-bgSoft text-textSecondary'}`}>
                          {post.category}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-textTertiary">
                          <Calendar size={12} />
                          {new Date(post.date).toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' })}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-textTertiary">
                          <Clock size={12} />
                          {post.readTime}
                        </span>
                      </div>
                      <h2 className="font-heading font-bold text-xl text-textPrimary mb-3 group-hover:text-primary transition-colors">
                        {post.title}
                      </h2>
                      <p className="text-textSecondary leading-relaxed mb-5">{post.excerpt}</p>
                      <Link
                        href={`/${locale}/blog/${post.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all duration-200"
                      >
                        {t('readMore')}
                        <ArrowRight size={14} />
                      </Link>
                    </article>
                  </AnimateIn>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside>
            <AnimateIn delay={0.2}>
              <div className="bg-white rounded-card border border-border p-6 shadow-card sticky top-24">
                <h3 className="font-heading font-bold text-lg text-textPrimary mb-2">
                  {t('subscribe.heading')}
                </h3>
                <p className="text-textSecondary text-sm mb-5">{t('subscribe.subheading')}</p>
                <ZohoEmbed
                  src={process.env.ZOHO_BLOG_CAPTURE_URL}
                  title="Blog Email Capture"
                  height={240}
                />
              </div>
            </AnimateIn>
          </aside>
        </div>
      </div>
    </>
  )
}
