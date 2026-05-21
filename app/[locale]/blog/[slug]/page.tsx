import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import { getPost, getAllPosts } from '@/lib/blog'
import { Calendar, Clock, ArrowLeft } from 'lucide-react'

interface BlogPostParams {
  params: { locale: string; slug: string }
}

export async function generateMetadata({ params }: BlogPostParams): Promise<Metadata> {
  const post = getPost(params.slug)
  if (!post) return { title: 'Post Not Found' }
  return { title: post.title, description: post.excerpt }
}

export async function generateStaticParams({ params: { locale } }: { params: { locale: string } }) {
  const posts = getAllPosts(locale)
  return posts.map(p => ({ slug: p.slug }))
}

export default function BlogPostPage({ params }: BlogPostParams) {
  const post = getPost(params.slug)
  if (!post) notFound()

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Back link */}
      <Link
        href={`/${params.locale}/blog`}
        className="inline-flex items-center gap-2 text-sm text-textSecondary hover:text-primary transition-colors mb-10 group"
      >
        <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
        Back to Blog
      </Link>

      {/* Header */}
      <header className="mb-12">
        <div className="flex items-center gap-4 mb-6">
          <span className="px-3 py-1 rounded-pill text-xs font-semibold bg-primary/10 text-primary">
            {post.category}
          </span>
          <span className="flex items-center gap-1 text-xs text-textTertiary">
            <Calendar size={12} />
            {new Date(post.date).toLocaleDateString(params.locale, { year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
          <span className="flex items-center gap-1 text-xs text-textTertiary">
            <Clock size={12} />
            {post.readTime}
          </span>
        </div>
        <h1 className="font-heading text-[clamp(2rem,4vw,3rem)] font-extrabold text-textPrimary leading-tight mb-6">
          {post.title}
        </h1>
        <p className="text-textSecondary text-xl leading-relaxed">{post.excerpt}</p>
        <div className="mt-8 h-1 rounded-full bg-hero-gradient" />
      </header>

      {/* Content */}
      <div className="prose prose-lg prose-slate max-w-none prose-headings:font-heading prose-headings:text-textPrimary prose-a:text-primary prose-strong:text-textPrimary">
        <MDXRemote
          source={post.content}
          options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
        />
      </div>
    </article>
  )
}
