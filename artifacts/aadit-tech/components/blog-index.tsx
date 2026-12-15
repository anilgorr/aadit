import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { BlogCard } from '@/components/blog-card'
import { BLOG_INTRO } from '@/lib/index-guides'
import { getPostsPage, getTotalPages } from '@/lib/blog'
import { JsonLd } from '@/components/json-ld'
import { webPageSchema } from '@/lib/seo'
import { manrope } from '@/lib/fonts'
import '../styles/home.css'
import '../styles/service.css'

const MAN = 'var(--font-manrope), sans-serif'
const PAGER: React.CSSProperties = {
  background: '#FFFFFF',
  border: '2px solid #14244A',
  color: '#14244A',
  fontWeight: 600,
  fontSize: '16px',
  padding: '14px 24px',
  borderRadius: '999px',
  textDecoration: 'none',
}

function pageHref(page: number): string {
  return page <= 1 ? '/blog' : `/blog/page/${page}`
}

export function BlogIndex({ page }: { page: number }) {
  const totalPages = getTotalPages()
  if (page < 1 || page > totalPages) notFound()

  const posts = getPostsPage(page)

  const [lead, ...rest] = posts
  const featured = page === 1 ? lead : undefined
  const grid = featured ? rest : posts

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className={`home-v2 flex-1 ${manrope.variable}`}>
        {page === 1 && (
          <JsonLd
            data={webPageSchema({
              path: '/blog',
              name: 'Insights & Blog',
              description:
                'Practical perspectives on cybersecurity, compliance, and managed IT from the Aadit Technologies team.',
              type: 'CollectionPage',
            })}
          />
        )}
        <section style={{ background: '#EEF3FB', position: 'relative', overflow: 'hidden' }}>
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '-140px',
              bottom: '-200px',
              width: '420px',
              height: '420px',
              borderRadius: '50%',
              background: '#DCE7F8',
              animation: 'c-breathe 5s ease-in-out infinite alternate',
            }}
          />
          <div
            style={{
              position: 'relative',
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '28px 24px 72px',
              display: 'flex',
              flexDirection: 'column',
              gap: '32px',
            }}
          >
            <div className="svc-crumbs">
              <Breadcrumbs
                items={[
                  { label: 'Home', href: '/' },
                  { label: 'Blog', href: '/blog' },
                ]}
              />
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '40px' }}>
              <div
                style={{
                  flex: '1.6 1 480px',
                  minWidth: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '20px',
                }}
              >
                <h1
                  style={{
                    margin: 0,
                    fontFamily: MAN,
                    fontWeight: 800,
                    fontSize: 'clamp(42px, 5.4vw, 80px)',
                    lineHeight: 1,
                    letterSpacing: '-0.045em',
                  }}
                >
                  Insights &amp; <span style={{ color: '#33589A' }}>Blog</span>
                </h1>
                <p
                  style={{
                    margin: 0,
                    fontSize: '19px',
                    lineHeight: 1.65,
                    color: '#44537A',
                    maxWidth: '620px',
                  }}
                >
                  Practical perspectives on cybersecurity, compliance, and managed IT from the Aadit
                  Technologies team.
                </p>
              </div>
              <div
                aria-hidden="true"
                style={{
                  flex: '1 1 260px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'flex-end',
                  gap: '18px',
                  color: '#33589A',
                }}
              >
                {[0, 1, 2].map((n) => (
                  <svg
                    key={n}
                    className="c-bob"
                    viewBox="0 0 56 64"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    style={{
                      width: n === 1 ? '110px' : '78px',
                      height: 'auto',
                      animationDelay: `${n * 0.35}s`,
                      color: n === 1 ? '#33589A' : '#6F97DB',
                    }}
                  >
                    <rect x="6" y="4" width="44" height="56" rx="7" fill="#FFFFFF" />
                    {[18, 28, 38, 48].map((y, i) => (
                      <line
                        key={y}
                        x1="15"
                        y1={y}
                        x2={i === 3 ? 30 : 41}
                        y2={y}
                        style={{
                          animation: `c-tick 4.5s ${(i * 0.6 + n * 0.3).toFixed(1)}s infinite`,
                        }}
                      />
                    ))}
                  </svg>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '64px 24px 96px',
            display: 'flex',
            flexDirection: 'column',
            gap: '40px',
          }}
        >
          {page === 1 && (
            <p
              style={{
                margin: 0,
                maxWidth: '900px',
                fontSize: '16px',
                lineHeight: 1.75,
                color: '#44537A',
                borderLeft: '4px solid #33589A',
                paddingLeft: '20px',
              }}
            >
              {BLOG_INTRO}
            </p>
          )}
          {posts.length > 0 ? (
            <>
              {featured && <BlogCard post={featured} titleAs="h2" featured />}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                  gap: '16px',
                }}
              >
                {grid.map((post) => (
                  <BlogCard key={post.slug} post={post} titleAs="h2" />
                ))}
              </div>

              {totalPages > 1 && (
                <div
                  className="blog-pager"
                  style={{
                    marginTop: '24px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                  }}
                >
                  {page > 1 ? (
                    <Link href={pageHref(page - 1)} style={PAGER}>
                      ← Previous
                    </Link>
                  ) : (
                    <span />
                  )}
                  <span
                    style={{ fontFamily: MAN, fontWeight: 800, fontSize: '16px', color: '#14244A' }}
                  >
                    Page {page} of {totalPages}
                  </span>
                  {page < totalPages ? (
                    <Link
                      href={pageHref(page + 1)}
                      style={{
                        ...PAGER,
                        background: '#33589A',
                        borderColor: '#33589A',
                        color: '#FFFFFF',
                      }}
                    >
                      Next →
                    </Link>
                  ) : (
                    <span />
                  )}
                </div>
              )}
            </>
          ) : (
            <div style={{ margin: '0 auto', maxWidth: '560px', textAlign: 'center' }}>
              <h2 style={{ margin: 0, fontFamily: MAN, fontWeight: 800, fontSize: '28px' }}>
                No articles yet
              </h2>
              <p style={{ margin: '16px auto 0', maxWidth: '440px', color: '#44537A' }}>
                We&apos;re working on our first articles. Check back soon for insights on security,
                compliance, and managed IT.
              </p>
            </div>
          )}
        </section>
      </main>
      <Footer variant="light" />
    </div>
  )
}
