import React from 'react'
import Link from 'next/link'
import '../styles/home.css'
import '../styles/service.css'
import { manrope } from '@/lib/fonts'
import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { MDXContent } from '@/components/mdx-content'
import { JsonLd } from '@/components/json-ld'
import { faqSchema, serviceSchema, webPageSchema } from '@/lib/seo'
import { HUBS, type Hub, type RelatedLink } from '@/lib/services'

const MAN = 'var(--font-manrope), sans-serif'
const H2: React.CSSProperties = {
  margin: 0,
  fontFamily: MAN,
  fontWeight: 800,
  fontSize: 'clamp(30px, 3.6vw, 48px)',
  letterSpacing: '-0.035em',
  lineHeight: 1.05,
}
const EYEBROW: React.CSSProperties = {
  fontSize: '14px',
  fontWeight: 600,
  color: '#33589A',
  letterSpacing: '.1em',
  textTransform: 'uppercase',
}
const WRAP: React.CSSProperties = { maxWidth: '1200px', margin: '0 auto', padding: '88px 24px 0' }
const BTN: React.CSSProperties = {
  fontWeight: 600,
  fontSize: '17px',
  padding: '18px 28px',
  borderRadius: '999px',
  textDecoration: 'none',
}

// The MDX body is styled by `.svc-prose` in styles/service.css, so the elements stay plain.
const mdxComponents = {}

export interface ServicePageData {
  title: string
  heading?: string
  slug: string
  metaDescription: string
  hub: Hub
  content: string
  features: { title: string; description: string; icon?: string }[]
  benefits: { title: string; description: string }[]
  faqs: { question: string; answer: string }[]
  answerFirst?: string
  keyFacts?: { label: string; value: string }[]
}

const bar = (t: number, i: number): React.CSSProperties => ({
  width: '9px',
  height: '56px',
  borderRadius: '4px',
  background: 'currentColor',
  transformOrigin: 'bottom',
  animation: `c-eq ${t}s ease-in-out ${(i * 0.12).toFixed(2)}s infinite alternate`,
})
const SVG = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 3,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

/** Small looping graphic for a feature card, chosen from the feature's icon key. */
function FeatureGraphic({ icon }: { icon?: string }) {
  switch (icon) {
    case 'activity':
    case 'server':
      return (
        <div style={{ height: '56px', display: 'flex', alignItems: 'flex-end', gap: '6px' }}>
          {[0.9, 1.2, 0.8, 1.1, 1, 0.85].map((t, i) => (
            <span key={i} style={bar(t, i)} />
          ))}
        </div>
      )
    case 'search':
      return (
        <div
          style={{
            position: 'relative',
            width: '120px',
            height: '56px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflow: 'hidden',
          }}
        >
          {['85%', '55%', '70%', '40%'].map((w, i) => (
            <span
              key={w}
              style={{
                height: '7px',
                width: w,
                background: i === 2 ? '#E0A040' : '#D3DDF0',
                borderRadius: '4px',
              }}
            />
          ))}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              animation: 'c-sweep 2.6s ease-in-out infinite alternate',
            }}
          >
            <span
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                width: '3px',
                background: '#33589A',
              }}
            />
          </div>
        </div>
      )
    case 'network':
      return (
        <svg viewBox="0 0 96 56" style={{ width: '96px', height: '56px' }}>
          <g fill="none" stroke="#9DB1DA" strokeWidth="2">
            <line x1="48" y1="28" x2="12" y2="10" />
            <line x1="48" y1="28" x2="84" y2="10" />
            <line x1="48" y1="28" x2="12" y2="46" />
            <line x1="48" y1="28" x2="84" y2="46" />
          </g>
          {[
            [12, 10],
            [84, 10],
            [84, 46],
            [12, 46],
          ].map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="6"
              fill="currentColor"
              style={{ animation: `c-tick 3.6s ${i * 0.5}s infinite` }}
            />
          ))}
          <circle cx="48" cy="28" r="9" fill="#14244A" />
        </svg>
      )
    case 'shield':
      return (
        <svg viewBox="0 0 64 64" {...SVG} strokeWidth={4} style={{ width: '56px', height: '56px' }}>
          <path d="M32 5 L55 13 V31 C55 44 46 54 32 59 C18 54 9 44 9 31 V13 Z" />
          <polyline
            points="22,32 29,39 43,25"
            pathLength={520}
            strokeDasharray="520"
            style={{ animation: 'c-draw 2.4s linear infinite' }}
          />
        </svg>
      )
    case 'lock':
    case 'backup':
      return (
        <svg viewBox="0 0 64 64" style={{ width: '56px', height: '56px' }}>
          <circle cx="32" cy="32" r="26" fill="none" stroke="#D3DDF0" strokeWidth="6" />
          <circle
            cx="32"
            cy="32"
            r="26"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            pathLength={520}
            strokeDasharray="520"
            transform="rotate(-90 32 32)"
            style={{ animation: 'c-draw 4s linear infinite' }}
          />
        </svg>
      )
    case 'cloud':
      return (
        <svg viewBox="0 0 120 56" {...SVG} style={{ width: '120px', height: '56px' }}>
          <line x1="2" y1="52" x2="118" y2="52" opacity=".3" />
          <polyline
            points="2,44 24,40 38,28 54,34 70,16 88,22 118,6"
            pathLength={520}
            strokeDasharray="520"
            style={{ animation: 'c-draw 2.8s linear infinite' }}
          />
        </svg>
      )
    case 'support':
      return (
        <svg viewBox="0 0 80 64" style={{ width: '70px', height: '56px' }}>
          <path
            d="M12 6h56a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8H34L20 58V44h-8a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {[26, 40, 54].map((x, i) => (
            <circle
              key={x}
              cx={x}
              cy="25"
              r="4"
              fill="currentColor"
              style={{ animation: `c-tick 1.8s ${i * 0.3}s infinite` }}
            />
          ))}
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 56 64" {...SVG} style={{ width: '49px', height: '56px' }}>
          <rect x="6" y="4" width="44" height="56" rx="7" />
          {[20, 34, 48].map((y, i) => (
            <React.Fragment key={y}>
              <polyline
                points={`15,${y} 19,${y + 4} 26,${y - 4}`}
                style={{ animation: `c-tick 4.5s ${i * 0.9}s infinite` }}
              />
              <line x1="32" y1={y} x2="42" y2={y} opacity=".5" />
            </React.Fragment>
          ))}
        </svg>
      )
  }
}

/** Large looping graphic in the hero panel, one per hub. */
function HubGraphic({ hub }: { hub: Hub }) {
  if (hub === 'compliance')
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 56 64"
        {...SVG}
        style={{ width: '120px', height: '138px', color: '#33589A', flex: 'none' }}
      >
        <rect x="6" y="4" width="44" height="56" rx="7" />
        {[20, 34, 48].map((y, i) => (
          <React.Fragment key={y}>
            <polyline
              points={`15,${y} 19,${y + 4} 26,${y - 4}`}
              style={{ animation: `c-tick 4.5s ${i * 0.9}s infinite` }}
            />
            <line x1="32" y1={y} x2="42" y2={y} opacity=".5" />
          </React.Fragment>
        ))}
      </svg>
    )
  if (hub === 'cybersecurity')
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 420 420"
        style={{ width: '150px', height: '150px', flex: 'none' }}
      >
        <g fill="none" stroke="#B9CBEA" strokeWidth="3">
          <circle cx="210" cy="210" r="60" />
          <circle cx="210" cy="210" r="125" />
          <circle cx="210" cy="210" r="190" />
        </g>
        <g className="c-spin">
          <path d="M210 210 L210 20 A190 190 0 0 1 344 76 Z" fill="#33589A" opacity=".16" />
          <line x1="210" y1="210" x2="210" y2="20" stroke="#33589A" strokeWidth="4" />
        </g>
        <circle className="c-blip" cx="300" cy="130" r="10" fill="#33589A" />
        <circle
          className="c-blip"
          cx="120"
          cy="270"
          r="10"
          fill="#6F97DB"
          style={{ animationDelay: '1.1s' }}
        />
        <circle cx="210" cy="210" r="9" fill="#33589A" />
      </svg>
    )
  return (
    <div
      aria-hidden="true"
      style={{
        flex: 'none',
        width: '150px',
        color: '#33589A',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
      }}
    >
      <svg viewBox="0 0 150 56" {...SVG} style={{ width: '150px', height: '56px' }}>
        <polyline
          points="2,34 36,34 48,10 62,50 74,34 100,34 110,22 120,42 128,34 148,34"
          pathLength={520}
          strokeDasharray="520"
          style={{ animation: 'c-draw 2.8s linear infinite' }}
        />
      </svg>
      <div style={{ height: '56px', display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
        {[0.9, 1.2, 0.8, 1.1, 1, 0.85, 1.15, 0.95].map((t, i) => (
          <span key={i} style={{ ...bar(t, i), width: '11px' }} />
        ))}
      </div>
    </div>
  )
}

export function ServicePageTemplate({
  service,
  related,
}: {
  service: ServicePageData
  related: RelatedLink[]
}) {
  const hub = HUBS[service.hub]
  const path = `/${service.hub}/${service.slug}`
  const structuredData = [
    webPageSchema({
      path,
      name: service.heading ?? service.title,
      description: service.metaDescription,
    }),
    serviceSchema({
      path,
      name: service.title,
      description: service.metaDescription,
      serviceType: service.title,
      audience: 'Organisations seeking cybersecurity, compliance, or managed IT support',
      related: related.map((item) => item.href),
    }),
    ...(service.faqs.length ? [faqSchema(service.faqs)] : []),
  ]
  const sections = [
    service.content ? { id: 'overview', label: 'Overview' } : null,
    service.features.length ? { id: 'included', label: 'What’s included' } : null,
    service.benefits.length ? { id: 'benefits', label: 'Key benefits' } : null,
    { id: 'scope', label: 'Before you engage' },
    service.faqs.length ? { id: 'faq', label: 'FAQ' } : null,
    related.length ? { id: 'related', label: 'Related services' } : null,
  ].filter((s): s is { id: string; label: string } => s !== null)

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <JsonLd data={structuredData} />
      <main className={`home-v2 flex-1 ${manrope.variable}`}>
        {/* 1. Hero */}
        <section style={{ background: '#EEF3FB', position: 'relative', overflow: 'hidden' }}>
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '-140px',
              bottom: '-180px',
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
              padding: '28px 24px 80px',
              display: 'flex',
              flexDirection: 'column',
              gap: '36px',
            }}
          >
            <div className="svc-crumbs">
              <Breadcrumbs
                items={[
                  { label: 'Home', href: '/' },
                  { label: hub.title, href: `/${service.hub}` },
                  { label: service.title, href: `/${service.hub}/${service.slug}` },
                ]}
              />
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '48px' }}>
              <div
                style={{
                  flex: '1.2 1 480px',
                  minWidth: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '22px',
                }}
              >
                <Link
                  href={`/${service.hub}`}
                  style={{
                    alignSelf: 'flex-start',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    background: '#FFFFFF',
                    border: '1.5px solid #33589A',
                    borderRadius: '999px',
                    padding: '8px 16px',
                    fontSize: '14px',
                    fontWeight: 600,
                    color: '#33589A',
                    textDecoration: 'none',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'relative',
                      width: '8px',
                      height: '8px',
                      display: 'inline-block',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: '50%',
                        background: '#33589A',
                        animation: 'c-ping 1.8s infinite',
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: '50%',
                        background: '#33589A',
                      }}
                    />
                  </span>
                  {hub.title}
                </Link>
                <h1
                  style={{
                    margin: 0,
                    fontFamily: MAN,
                    fontWeight: 800,
                    fontSize: 'clamp(38px, 4.6vw, 66px)',
                    lineHeight: 1.02,
                    letterSpacing: '-0.04em',
                  }}
                >
                  {service.heading ?? service.title}
                </h1>
                <p
                  className="answer-first"
                  style={{
                    margin: 0,
                    fontSize: '19px',
                    lineHeight: 1.65,
                    color: '#44537A',
                    maxWidth: '620px',
                  }}
                >
                  {service.answerFirst ?? service.metaDescription}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                  {/* A document navigation keeps this primary contact CTA reliable in embedded previews. */}
                  {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                  <a
                    className="c-btn"
                    href="/contact"
                    style={{ ...BTN, background: '#33589A', color: '#FFFFFF' }}
                  >
                    Get a Free Assessment →
                  </a>
                  <Link
                    className="c-btn"
                    href={`/${service.hub}`}
                    style={{
                      ...BTN,
                      padding: '16px 26px',
                      background: '#FFFFFF',
                      border: '2px solid #14244A',
                      color: '#14244A',
                    }}
                  >
                    All {hub.title}
                  </Link>
                </div>
              </div>

              {service.features.length > 0 && (
                <div
                  style={{
                    flex: '1 1 400px',
                    minWidth: 0,
                    background: '#FFFFFF',
                    border: '2px solid #33589A',
                    borderRadius: '26px',
                    overflow: 'hidden',
                    boxShadow: '14px 14px 0 #CFE0FB',
                  }}
                >
                  <div
                    style={{
                      background: '#33589A',
                      color: '#FFFFFF',
                      padding: '16px 22px',
                      fontFamily: MAN,
                      fontWeight: 800,
                      fontSize: '18px',
                    }}
                  >
                    At a glance
                  </div>
                  <div
                    style={{
                      padding: '22px',
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: '22px',
                    }}
                  >
                    <HubGraphic hub={service.hub} />
                    <ul
                      style={{
                        flex: '1 1 200px',
                        listStyle: 'none',
                        margin: 0,
                        padding: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                      }}
                    >
                      {service.features.slice(0, 4).map((f, i) => (
                        <li
                          key={f.title}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            background: '#F5F8FD',
                            borderRadius: '12px',
                            padding: '11px 14px',
                            fontSize: '14px',
                            fontWeight: 600,
                            color: '#14244A',
                          }}
                        >
                          <span
                            aria-hidden="true"
                            style={{
                              flex: 'none',
                              width: '8px',
                              height: '8px',
                              borderRadius: '50%',
                              background: '#33589A',
                              animation: `c-tick 2.4s ${i * 0.4}s infinite`,
                            }}
                          />
                          {f.title}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {service.keyFacts && service.keyFacts.length > 0 && (
              <dl
                style={{
                  margin: 0,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                  gap: '14px',
                }}
              >
                {service.keyFacts.map((fact) => (
                  <div
                    key={fact.label}
                    style={{
                      background: '#FFFFFF',
                      border: '2px solid #33589A',
                      borderRadius: '18px',
                      padding: '16px 18px',
                      boxShadow: '6px 6px 0 #CFE0FB',
                    }}
                  >
                    <dt
                      style={{
                        fontSize: '13px',
                        fontWeight: 600,
                        color: '#33589A',
                        letterSpacing: '.06em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {fact.label}
                    </dt>
                    <dd
                      style={{
                        margin: '6px 0 0',
                        fontSize: '15px',
                        lineHeight: 1.55,
                        color: '#14244A',
                        fontWeight: 500,
                      }}
                    >
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>

        {/* On this page */}
        <div style={{ borderBottom: '1px solid #D3DDF0', background: '#FFFFFF' }}>
          <nav
            className="svc-nav"
            aria-label="On this page"
            style={{
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '16px 24px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
            }}
          >
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                style={{
                  background: '#FFFFFF',
                  border: '1.5px solid #9DB1DA',
                  color: '#14244A',
                  borderRadius: '999px',
                  padding: '10px 16px',
                  fontSize: '14px',
                  fontWeight: 600,
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                {s.label}
              </a>
            ))}
          </nav>
        </div>

        {/* 2. Explanatory content */}
        {service.content && (
          <section
            id="overview"
            style={{ maxWidth: '880px', margin: '0 auto', padding: '72px 24px 0' }}
          >
            <div className="svc-prose svc-cards">
              <MDXContent code={service.content} components={mdxComponents} />
            </div>
          </section>
        )}

        {/* 3. What's Included */}
        {service.features.length > 0 && (
          <section
            id="included"
            style={{ ...WRAP, display: 'flex', flexDirection: 'column', gap: '32px' }}
          >
            <div
              className="c-rev"
              style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
            >
              <span style={EYEBROW}>Comprehensive coverage for your organization.</span>
              <h2 style={H2}>What&apos;s Included</h2>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '16px',
              }}
            >
              {service.features.map((feature) => (
                <div
                  key={feature.title}
                  className="c-svc"
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #D3DDF0',
                    borderRadius: '22px',
                    padding: '26px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <div
                    aria-hidden="true"
                    style={{
                      height: '56px',
                      display: 'flex',
                      alignItems: 'center',
                      color: '#33589A',
                    }}
                  >
                    <FeatureGraphic icon={feature.icon} />
                  </div>
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: MAN,
                      fontWeight: 800,
                      fontSize: '20px',
                      lineHeight: 1.25,
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.6, color: '#44537A' }}>
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. Benefits */}
        {service.benefits.length > 0 && (
          <section id="benefits" style={WRAP}>
            <div
              style={{
                background: '#33589A',
                color: '#FFFFFF',
                borderRadius: '36px',
                padding: 'clamp(28px, 5vw, 60px)',
                display: 'flex',
                flexDirection: 'column',
                gap: '36px',
                boxShadow: '14px 14px 0 #CFE0FB',
              }}
            >
              <h2 style={H2}>Key Benefits</h2>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '28px 32px',
                }}
              >
                {service.benefits.map((benefit, i) => (
                  <div
                    key={benefit.title}
                    style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        flex: 'none',
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        background: '#FFFFFF',
                        color: '#33589A',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: MAN,
                        fontWeight: 800,
                        fontSize: '15px',
                      }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <h3 style={{ margin: 0, fontFamily: MAN, fontWeight: 800, fontSize: '19px' }}>
                        {benefit.title}
                      </h3>
                      <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.6, color: '#E6EEFB' }}>
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 5. Buyer guidance */}
        <section id="scope" style={{ background: '#EEF3FB', marginTop: '88px' }}>
          <div
            style={{
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '88px 24px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '40px',
              alignItems: 'flex-start',
            }}
          >
            <div
              className="c-rev"
              style={{
                flex: '1 1 360px',
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
              }}
            >
              <span style={EYEBROW}>Scope with confidence</span>
              <h2 style={H2}>Before you engage a {service.title} provider</h2>
              <p style={{ margin: 0, fontSize: '17px', lineHeight: 1.7, color: '#44537A' }}>
                A useful engagement begins with a clear view of the systems, owners, business
                priorities, and evidence that should be in scope. This helps keep the work focused
                on decisions and improvements your team can act on.
              </p>
            </div>
            <ol
              style={{
                flex: '1.3 1 480px',
                minWidth: 0,
                listStyle: 'none',
                margin: 0,
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              {hub.buyerGuide.steps.map((step, index) => (
                <li
                  key={step}
                  className="c-svc"
                  style={{
                    background: '#FFFFFF',
                    border: '2px solid #33589A',
                    borderRadius: '22px',
                    padding: '22px 24px',
                    display: 'flex',
                    gap: '18px',
                    alignItems: 'flex-start',
                    boxShadow: '8px 8px 0 #CFE0FB',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      flex: 'none',
                      fontFamily: MAN,
                      fontWeight: 800,
                      fontSize: '40px',
                      lineHeight: 1,
                      color: '#33589A',
                    }}
                  >
                    {index + 1}
                  </span>
                  <p style={{ margin: 0, fontSize: '16px', lineHeight: 1.65, color: '#44537A' }}>
                    <span style={{ fontWeight: 700, color: '#14244A' }}>
                      Consideration {index + 1}:{' '}
                    </span>
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 6. FAQ */}
        {service.faqs.length > 0 && (
          <section
            id="faq"
            style={{
              ...WRAP,
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-start',
              gap: '48px',
            }}
          >
            <div
              className="c-rev"
              style={{
                flex: '1 1 320px',
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
              }}
            >
              <h2 style={H2}>Frequently Asked Questions</h2>
              <div
                style={{
                  background: '#FFFFFF',
                  border: '2px solid #33589A',
                  borderRadius: '22px',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  boxShadow: '12px 12px 0 #CFE0FB',
                }}
              >
                <span style={{ fontFamily: MAN, fontWeight: 800, fontSize: '20px' }}>
                  Question not here?
                </span>
                <span style={{ fontSize: '15px', lineHeight: 1.55, color: '#44537A' }}>
                  Ask it on a call with our team.
                </span>
                <Link
                  className="c-btn"
                  href="/contact"
                  style={{
                    alignSelf: 'flex-start',
                    background: '#33589A',
                    color: '#FFFFFF',
                    fontWeight: 600,
                    fontSize: '15px',
                    padding: '14px 22px',
                    borderRadius: '999px',
                    textDecoration: 'none',
                  }}
                >
                  Talk to our team →
                </Link>
              </div>
            </div>
            <div
              style={{
                flex: '1.6 1 560px',
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              {service.faqs.map((item, i) => (
                <details
                  key={item.question}
                  className="c-faq"
                  open={i === 0}
                  style={{ background: '#FFFFFF', borderRadius: '20px', padding: '6px 22px' }}
                >
                  <summary
                    style={{
                      minHeight: '64px',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '16px',
                      listStyle: 'none',
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'baseline', gap: '14px' }}>
                      <span
                        aria-hidden="true"
                        style={{
                          flex: 'none',
                          width: '24px',
                          fontFamily: MAN,
                          fontWeight: 800,
                          fontSize: '14px',
                          color: '#33589A',
                        }}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span
                        style={{
                          fontFamily: MAN,
                          fontWeight: 800,
                          fontSize: '18px',
                          lineHeight: 1.3,
                          color: '#14244A',
                        }}
                      >
                        {item.question}
                      </span>
                    </span>
                    <span
                      className="c-faq-i"
                      aria-hidden="true"
                      style={{
                        flex: 'none',
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 600,
                        fontSize: '22px',
                        lineHeight: 1,
                      }}
                    >
                      +
                    </span>
                  </summary>
                  <p
                    className="faq-content"
                    style={{
                      margin: 0,
                      padding: '0 52px 18px 38px',
                      fontSize: '16px',
                      lineHeight: 1.65,
                      color: '#44537A',
                    }}
                  >
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* 7. Related Services */}
        {related.length > 0 && (
          <section
            id="related"
            style={{ ...WRAP, display: 'flex', flexDirection: 'column', gap: '28px' }}
          >
            <h2 style={H2}>Related Services</h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '16px',
              }}
            >
              {related.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="c-tile"
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #D3DDF0',
                    borderRadius: '22px',
                    padding: '28px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    textDecoration: 'none',
                    color: '#14244A',
                  }}
                >
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: MAN,
                      fontWeight: 800,
                      fontSize: '22px',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.6, color: '#44537A' }}>
                    {item.metaDescription}
                  </p>
                  <span
                    style={{
                      marginTop: 'auto',
                      paddingTop: '8px',
                      fontSize: '15px',
                      fontWeight: 600,
                      color: '#33589A',
                    }}
                  >
                    Learn more →<span className="sr-only"> about {item.title}</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 8. Closing CTA */}
        <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '88px 24px 96px' }}>
          <div
            style={{
              background: '#33589A',
              color: '#FFFFFF',
              borderRadius: '36px',
              padding: 'clamp(48px, 7vw, 80px) clamp(20px, 4vw, 40px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: '22px',
              boxShadow: '14px 14px 0 #CFE0FB',
            }}
          >
            <h2
              style={{
                margin: 0,
                fontFamily: MAN,
                fontWeight: 800,
                fontSize: 'clamp(32px, 4.6vw, 64px)',
                letterSpacing: '-0.04em',
                lineHeight: 1.02,
                maxWidth: '900px',
              }}
            >
              Ready to strengthen your {hub.title.toLowerCase()}?
            </h2>
            <p
              style={{
                margin: 0,
                fontSize: '18px',
                lineHeight: 1.6,
                color: '#E6EEFB',
                maxWidth: '600px',
              }}
            >
              Speak with our team to discuss your specific requirements.
            </p>
            <Link
              className="c-btn"
              href="/contact"
              style={{
                background: '#FFFFFF',
                color: '#14244A',
                fontWeight: 600,
                fontSize: '18px',
                padding: '20px 32px',
                borderRadius: '999px',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              Book a Free Consultation →
            </Link>
          </div>
        </section>
      </main>
      <Footer variant="light" />
    </div>
  )
}
