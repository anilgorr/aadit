import React from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPost, getRelatedPosts, getAllPosts, formatDate } from '@/lib/blog'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { MDXContent } from '@/components/mdx-content'
import { TableOfContents } from '@/components/table-of-contents'
import { BlogCard } from '@/components/blog-card'
import { JsonLd } from '@/components/json-ld'
import { buildMetadata, articleSchema, faqSchema, webPageSchema } from '@/lib/seo'
import { getAuthorForPost } from '@/lib/authors'
import postFaqs from '@/content/post-faqs.json'
import { manrope } from '@/lib/fonts'
import '../../../styles/home.css'
import '../../../styles/service.css'

interface PageParams {
  params: Promise<{ slug: string }>
}

// The article body is styled by `.svc-prose` in styles/service.css.
const proseComponents = {}
const MAN = 'var(--font-manrope), sans-serif'
const CHIP: React.CSSProperties = {
  background: '#FFFFFF',
  border: '1.5px solid #9DB1DA',
  borderRadius: '999px',
  padding: '9px 16px',
  fontSize: '14px',
  fontWeight: 600,
  color: '#14244A',
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  const author = getAuthorForPost(post)
  return buildMetadata({
    path: post.permalink,
    title: post.title,
    absoluteTitle: post.seoTitle,
    description: post.description,
    type: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt ?? post.publishedAt,
    authors: [author.name],
    images: [
      ...(post.cover ? [{ url: post.cover.src }] : []),
      {
        url: `${post.permalink}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `${post.title} from Aadit Technologies`,
      },
    ],
  })
}

export default async function BlogPostPage({ params }: PageParams) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const related = getRelatedPosts(post)
  const readingTime = Math.max(1, Math.ceil(post.metadata.readingTime))
  const author = getAuthorForPost(post)
  const reviewer =
    author.slug === 'srinivas-gadicherla'
      ? { name: 'Anil Gorraladaku', url: '/authors/anil-gorraladaku' }
      : { name: 'Srinivas Gadicherla', url: '/authors/srinivas-gadicherla' }
  const visibleFaqs = (postFaqs as Record<string, { question: string; answer: string }[]>)[
    post.slug
  ]

  const schemas = [
    webPageSchema({
      path: post.permalink,
      name: post.title,
      description: post.description,
    }),
    articleSchema({
      title: post.title,
      description: post.description,
      path: post.permalink,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      author: { name: author.name, url: `/authors/${author.slug}` },
      reviewedBy: reviewer,
      image: post.cover?.src ?? `${post.permalink}/opengraph-image`,
      wordCount: post.metadata.wordCount,
      articleSection: post.tags[0],
      keywords: post.tags,
    }),
    ...(visibleFaqs?.length ? [faqSchema(visibleFaqs)] : []),
  ]

  return (
    <div className="flex min-h-screen w-full flex-col">
      <div className="blog-progress" aria-hidden="true" />
      <Header />
      <main className={`home-v2 flex-1 ${manrope.variable}`}>
        <JsonLd data={schemas} />

        <section style={{ background: '#EEF3FB', position: 'relative', overflow: 'hidden' }}>
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              right: '-160px',
              top: '-200px',
              width: '460px',
              height: '460px',
              borderRadius: '50%',
              background: '#DCE7F8',
              animation: 'c-breathe 5s ease-in-out infinite alternate',
            }}
          />
          <div
            style={{
              position: 'relative',
              maxWidth: '960px',
              margin: '0 auto',
              padding: '28px 24px 64px',
              display: 'flex',
              flexDirection: 'column',
              gap: '22px',
            }}
          >
            <div className="svc-crumbs">
              <Breadcrumbs
                items={[
                  { label: 'Home', href: '/' },
                  { label: 'Blog', href: '/blog' },
                  { label: post.title, href: post.permalink },
                ]}
              />
            </div>
            {post.tags.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', paddingTop: '8px' }}>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      background: '#33589A',
                      color: '#FFFFFF',
                      borderRadius: '999px',
                      padding: '6px 14px',
                      fontSize: '13px',
                      fontWeight: 600,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <h1
              style={{
                margin: 0,
                fontFamily: MAN,
                fontWeight: 800,
                fontSize: 'clamp(34px, 4.4vw, 60px)',
                lineHeight: 1.04,
                letterSpacing: '-0.04em',
              }}
            >
              {post.title}
            </h1>
            <p style={{ margin: 0, fontSize: '19px', lineHeight: 1.65, color: '#44537A' }}>
              {post.description}
            </p>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '10px',
                paddingTop: '8px',
              }}
            >
              <div
                style={{
                  ...CHIP,
                  border: '2px solid #33589A',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '8px 18px 8px 8px',
                  boxShadow: '6px 6px 0 #CFE0FB',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: '#33589A',
                    color: '#FFFFFF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: MAN,
                    fontWeight: 800,
                  }}
                >
                  {author.name.charAt(0)}
                </span>
                <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.3 }}>
                  <Link
                    href={`/authors/${author.slug}`}
                    style={{ color: '#14244A', fontWeight: 700, textDecoration: 'none' }}
                  >
                    {author.name}
                  </Link>
                  <span style={{ fontSize: '12px', fontWeight: 500, color: '#44537A' }}>
                    {author.jobTitle}
                  </span>
                </span>
              </div>
              <span style={CHIP}>{formatDate(post.publishedAt)}</span>
              {post.updatedAt !== post.publishedAt && (
                <span style={CHIP}>Updated {formatDate(post.updatedAt)}</span>
              )}
              <span style={CHIP}>{readingTime} min read</span>
            </div>
          </div>
        </section>

        <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '64px 24px 0' }}>
          <div className="blog-layout">
            <article
              className="svc-prose blog-table"
              style={{ width: '100%', maxWidth: '800px', margin: '0 auto' }}
            >
              <MDXContent code={post.content} components={proseComponents} />
            </article>
            {post.toc.length >= 3 && (
              <aside className="blog-toc">
                <div style={{ position: 'sticky', top: '104px' }}>
                  <TableOfContents toc={post.toc} />
                </div>
              </aside>
            )}
          </div>
        </section>

        <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 24px 0' }}>
          <div
            style={{
              background: '#33589A',
              color: '#FFFFFF',
              borderRadius: '32px',
              padding: 'clamp(28px, 5vw, 56px)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '24px',
              boxShadow: '14px 14px 0 #CFE0FB',
            }}
          >
            <div
              style={{
                flex: '2 1 420px',
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontFamily: MAN,
                  fontWeight: 800,
                  fontSize: 'clamp(26px, 3.2vw, 42px)',
                  lineHeight: 1.08,
                  letterSpacing: '-0.03em',
                }}
              >
                Want to talk this through for your environment?
              </p>
              <p style={{ margin: 0, fontSize: '17px', lineHeight: 1.6, color: '#E6EEFB' }}>
                Speak with our team to discuss your specific requirements.
              </p>
            </div>
            <Link
              className="c-btn"
              href="/contact"
              style={{
                background: '#FFFFFF',
                color: '#14244A',
                fontWeight: 600,
                fontSize: '17px',
                padding: '18px 28px',
                borderRadius: '999px',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              Talk to our team →
            </Link>
          </div>
        </section>

        {related.length > 0 && (
          <section
            style={{
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '88px 24px 0',
              display: 'flex',
              flexDirection: 'column',
              gap: '28px',
            }}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: MAN,
                fontWeight: 800,
                fontSize: 'clamp(30px, 3.6vw, 48px)',
                letterSpacing: '-0.035em',
                lineHeight: 1.05,
              }}
            >
              Related Articles
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '16px',
              }}
            >
              {related.map((item) => (
                <BlogCard key={item.slug} post={item} />
              ))}
            </div>
          </section>
        )}
        <div style={{ height: '96px' }} />
      </main>
      <Footer variant="light" />
    </div>
  )
}
