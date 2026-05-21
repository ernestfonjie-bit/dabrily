import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog')

export interface PostMeta {
  slug: string
  title: string
  excerpt: string
  date: string
  category: string
  locale: string
  readTime: string
}

export interface Post extends PostMeta {
  content: string
}

export function getAllPosts(locale: string): PostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return []

  const files = fs.readdirSync(BLOG_DIR).filter(f => f.endsWith('.mdx'))

  const posts = files
    .map(filename => {
      const filePath = path.join(BLOG_DIR, filename)
      const raw = fs.readFileSync(filePath, 'utf-8')
      const { data } = matter(raw)

      if (data.locale && data.locale !== locale) return null

      return {
        slug: filename.replace('.mdx', ''),
        title: data.title ?? '',
        excerpt: data.excerpt ?? '',
        date: data.date ?? '',
        category: data.category ?? 'General',
        locale: data.locale ?? 'en',
        readTime: data.readTime ?? '5 min read',
      }
    })
    .filter(Boolean) as PostMeta[]

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPost(slug: string): Post | null {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`)
  if (!fs.existsSync(filePath)) return null

  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)

  return {
    slug,
    title: data.title ?? '',
    excerpt: data.excerpt ?? '',
    date: data.date ?? '',
    category: data.category ?? 'General',
    locale: data.locale ?? 'en',
    readTime: data.readTime ?? '5 min read',
    content,
  }
}
