import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import home from '@/content/homepage.json'
import { HomepageText } from '@/components/homepage-copy'

const MAN = 'var(--font-manrope), sans-serif'
const H2: React.CSSProperties = {
  margin: 0,
  fontFamily: MAN,
  fontWeight: 800,
  fontSize: 'clamp(34px, 4.4vw, 60px)',
  letterSpacing: '-0.035em',
  lineHeight: 1.02,
}
const EYEBROW: React.CSSProperties = {
  fontSize: '14px',
  fontWeight: 600,
  color: '#33589A',
  letterSpacing: '.1em',
  textTransform: 'uppercase',
}

const CLIENTS = [
  { name: 'Aditi Consulting', src: '/clients/aditi.webp', width: 377, height: 134 },
  { name: 'Alphastream.ai', src: '/clients/alphastream.webp', width: 500, height: 112 },
  { name: 'Infodrive India', src: '/clients/infodrive.png', width: 200, height: 78 },
  { name: 'Motherhood', src: '/clients/motherhood.png', width: 865, height: 288 },
  { name: 'Netradyne', src: '/clients/netradyne.png', width: 707, height: 127 },
  { name: 'Sunrise Systems', src: '/clients/sunrise.png', width: 200, height: 108 },
  { name: 'Sycomp', src: '/clients/sycomp.png', width: 444, height: 113 },
]

export function HomeLogos() {
  return (
    <section
      style={{ padding: '72px 0 24px', display: 'flex', flexDirection: 'column', gap: '28px' }}
    >
      <span style={{ ...EYEBROW, textAlign: 'center' }}>Trusted by teams at</span>
      <div style={{ overflow: 'hidden' }}>
        <div
          style={{
            display: 'flex',
            width: 'max-content',
            animation: 'c-slide 32s linear infinite',
          }}
        >
          {[0, 1].map((pass) => (
            <div
              key={pass}
              aria-hidden={pass === 1}
              style={{ display: 'flex', alignItems: 'center', gap: '72px', paddingRight: '72px' }}
            >
              {CLIENTS.map((c) => (
                <Image
                  key={c.name}
                  src={c.src}
                  alt={pass === 1 ? '' : c.name}
                  width={c.width}
                  height={c.height}
                  loading="lazy"
                  sizes="160px"
                  style={{ height: '40px', width: 'auto', display: 'block' }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HomeTakeaways() {
  return (
    <section
      aria-labelledby="homepage-takeaways-heading"
      style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '96px 24px 0',
        display: 'flex',
        flexDirection: 'column',
        gap: '32px',
      }}
    >
      <h2 id="homepage-takeaways-heading" className="c-rev" style={H2}>
        Key takeaways
      </h2>
      <ul
        style={{
          listStyle: 'none',
          margin: 0,
          padding: 0,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '16px',
        }}
      >
        {home.keyTakeaways.map(({ claim, text }, i) => (
          <li
            key={claim}
            className="c-tile"
            style={{
              background: '#FFFFFF',
              border: '1px solid #D3DDF0',
              borderRadius: '22px',
              padding: '26px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <span
              aria-hidden="true"
              style={{ fontFamily: MAN, fontWeight: 800, fontSize: '14px', color: '#33589A' }}
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <strong
              style={{
                fontFamily: MAN,
                fontWeight: 800,
                fontSize: '20px',
                lineHeight: 1.25,
                color: '#14244A',
              }}
            >
              {claim}.
            </strong>
            <span style={{ fontSize: '16px', lineHeight: 1.6, color: '#44537A' }}>{text}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function HomeReasons() {
  const [lead, ...items] = home.sections['Why companies come to us']
  return (
    <section
      aria-labelledby="homepage-reasons"
      style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '96px 24px 0',
        display: 'flex',
        flexDirection: 'column',
        gap: '32px',
      }}
    >
      <div
        className="c-rev"
        style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '760px' }}
      >
        <h2 id="homepage-reasons" style={H2}>
          Why companies come to us
        </h2>
        <p style={{ margin: 0, fontSize: '18px', lineHeight: 1.65, color: '#44537A' }}>{lead}</p>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '16px',
        }}
      >
        {items.map((text, i) => {
          const split = text.indexOf('. ')
          const tone =
            i === 1
              ? { bg: '#33589A', fg: '#FFFFFF', sub: '#E6EEFB', line: '#33589A' }
              : { bg: '#FFFFFF', fg: '#14244A', sub: '#44537A', line: '#33589A' }
          return (
            <div
              key={text}
              className="c-tile"
              style={{
                background: tone.bg,
                color: tone.fg,
                border: `2px solid ${tone.line}`,
                borderRadius: '24px',
                padding: '30px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                boxShadow: '10px 10px 0 #CFE0FB',
              }}
            >
              <h3
                style={{
                  margin: 0,
                  fontFamily: MAN,
                  fontWeight: 800,
                  fontSize: '24px',
                  lineHeight: 1.2,
                  letterSpacing: '-0.02em',
                }}
              >
                {text.slice(0, split + 1)}
              </h3>
              <p style={{ margin: 0, fontSize: '16px', lineHeight: 1.65, color: tone.sub }}>
                {text.slice(split + 2)}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

const BARS = Array.from({ length: 14 }, (_, i) => ({
  c: i % 4 === 0 ? '#6F97DB' : '#33589A',
  t: (0.7 + (i % 5) * 0.16).toFixed(2) + 's',
  d: (i * 0.09).toFixed(2) + 's',
}))
const PRACTICES = [
  { title: 'Cybersecurity', href: '/cybersecurity', cta: 'Explore cybersecurity' },
  { title: 'Compliance and audit readiness', href: '/compliance', cta: 'Explore compliance' },
  { title: 'Managed IT services', href: '/it-managed-services', cta: 'Explore managed IT' },
] as const

const PRACTICE_TONES = [
  { bg: '#33589A', fg: '#FFFFFF', sub: '#E6EEFB', btnBg: '#FFFFFF', btnFg: '#14244A' },
  { bg: '#14244A', fg: '#FFFFFF', sub: '#D6E0F3', btnBg: '#FFFFFF', btnFg: '#14244A' },
  { bg: '#CFE0FB', fg: '#14244A', sub: '#22345F', btnBg: '#14244A', btnFg: '#FFFFFF' },
] as const

/** Small looping graphic in each practice header: monitoring bars, an audit checklist, an uptime line. */
function PracticeGraphic({ kind }: { kind: number }) {
  if (kind === 0)
    return (
      <div
        aria-hidden="true"
        style={{ height: '56px', display: 'flex', alignItems: 'flex-end', gap: '6px' }}
      >
        {[0.9, 1.2, 0.8, 1.1, 1, 0.85, 1.15].map((t, i) => (
          <span
            key={i}
            style={{
              width: '9px',
              height: '56px',
              borderRadius: '4px',
              background: 'currentColor',
              transformOrigin: 'bottom',
              animation: `c-eq ${t}s ease-in-out ${(i * 0.12).toFixed(2)}s infinite alternate`,
            }}
          />
        ))}
      </div>
    )
  if (kind === 1)
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 56 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ width: '50px', height: '56px', flex: 'none' }}
      >
        <rect x="6" y="4" width="44" height="56" rx="7" />
        <polyline points="15,20 19,24 26,16" style={{ animation: 'c-tick 4.5s infinite' }} />
        <polyline points="15,34 19,38 26,30" style={{ animation: 'c-tick 4.5s .9s infinite' }} />
        <polyline points="15,48 19,52 26,44" style={{ animation: 'c-tick 4.5s 1.8s infinite' }} />
        <line x1="32" y1="20" x2="42" y2="20" opacity=".5" />
        <line x1="32" y1="34" x2="42" y2="34" opacity=".5" />
        <line x1="32" y1="48" x2="42" y2="48" opacity=".5" />
      </svg>
    )
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 56"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ width: '120px', height: '56px', flex: 'none' }}
    >
      <polyline
        points="2,34 30,34 40,10 52,50 62,34 84,34 92,22 100,42 106,34 118,34"
        pathLength={520}
        strokeDasharray="520"
        style={{ animation: 'c-draw 2.8s linear infinite' }}
      />
    </svg>
  )
}

export function HomeServices() {
  const bars = BARS
  return (
    <section
      id="services"
      style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '96px 24px 88px',
        display: 'flex',
        flexDirection: 'column',
        gap: '36px',
      }}
    >
      <div
        className="c-rev"
        style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '640px' }}
      >
        <h2
          style={{
            margin: '0',
            fontFamily: MAN,
            fontWeight: '800',
            fontSize: 'clamp(34px, 4.4vw, 60px)',
            letterSpacing: '-0.03em',
          }}
        >
          What we do
        </h2>
        <p style={{ margin: '0', fontSize: '17px', lineHeight: '1.6', color: '#44537A' }}>
          Three practices, one team accountable for all of them.
        </p>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '16px',
        }}
      >
        <Link
          className="c-tile"
          href="/cybersecurity/managed-soc"
          style={{
            background: '#F5F8FD',
            border: '1px solid #D3DDF0',
            borderRadius: '22px',
            padding: '26px',
            minHeight: '230px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            textDecoration: 'none',
            color: '#14244A',
          }}
        >
          <div
            aria-hidden="true"
            style={{ height: '64px', display: 'flex', alignItems: 'flex-end', gap: '6px' }}
          >
            {bars.map((b, i) => (
              <React.Fragment key={i}>
                <span
                  style={{
                    width: '10px',
                    height: '64px',
                    borderRadius: '4px',
                    background: b.c,
                    transformOrigin: 'bottom',
                    animation: `c-eq ${b.t} ease-in-out ${b.d} infinite alternate`,
                  }}
                ></span>
              </React.Fragment>
            ))}
          </div>
          <span style={{ fontFamily: MAN, fontWeight: '800', fontSize: '22px' }}>Managed SOC</span>
          <span style={{ fontSize: '15px', lineHeight: '1.55', color: '#44537A' }}>
            24/7 monitoring by our analysts across endpoints, network, identity and cloud.
          </span>
        </Link>

        <Link
          className="c-tile"
          href="/cybersecurity/vapt"
          style={{
            background: '#F5F8FD',
            border: '1px solid #D3DDF0',
            borderRadius: '22px',
            padding: '26px',
            minHeight: '230px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            textDecoration: 'none',
            color: '#14244A',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'relative',
              height: '64px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              overflow: 'hidden',
            }}
          >
            <span
              style={{ height: '8px', width: '80%', background: '#D3DDF0', borderRadius: '4px' }}
            ></span>
            <span
              style={{ height: '8px', width: '55%', background: '#D3DDF0', borderRadius: '4px' }}
            ></span>
            <span
              style={{ height: '8px', width: '68%', background: '#E0A040', borderRadius: '4px' }}
            ></span>
            <span
              style={{ height: '8px', width: '40%', background: '#D3DDF0', borderRadius: '4px' }}
            ></span>
            <div
              style={{
                position: 'absolute',
                inset: '0',
                animation: 'c-sweep 2.6s ease-in-out infinite alternate',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  left: '0',
                  top: '0',
                  bottom: '0',
                  width: '3px',
                  background: '#33589A',
                }}
              ></span>
            </div>
          </div>
          <span style={{ fontFamily: MAN, fontWeight: '800', fontSize: '22px' }}>
            VAPT and penetration testing
          </span>
          <span style={{ fontSize: '15px', lineHeight: '1.55', color: '#44537A' }}>
            Every finding comes with a risk rating, remediation guidance and a retest.
          </span>
        </Link>

        <Link
          className="c-tile"
          href="/compliance"
          style={{
            background: '#33589A',
            border: '1px solid #33589A',
            borderRadius: '22px',
            padding: '26px',
            minHeight: '230px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            textDecoration: 'none',
            color: '#FFFFFF',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              height: '64px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              fontSize: '14px',
              fontWeight: '600',
            }}
          >
            <span style={{ animation: 'c-tick 4.5s infinite' }}>✓ Scope and risk assessment</span>
            <span style={{ animation: 'c-tick 4.5s .9s infinite' }}>✓ Controls implemented</span>
            <span style={{ animation: 'c-tick 4.5s 1.8s infinite' }}>✓ Evidence collected</span>
          </div>
          <span style={{ fontFamily: MAN, fontWeight: '800', fontSize: '22px' }}>
            Compliance and audit readiness
          </span>
          <span style={{ fontSize: '15px', lineHeight: '1.55', color: '#E6EEFB' }}>
            ISO 27001, SOC 2, PCI DSS, HIPAA, GDPR and the DPDP Act, through the audit.
          </span>
        </Link>

        <Link
          className="c-tile"
          href="/it-managed-services"
          style={{
            background: '#F5F8FD',
            border: '1px solid #D3DDF0',
            borderRadius: '22px',
            padding: '26px',
            minHeight: '230px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            textDecoration: 'none',
            color: '#14244A',
          }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 300 64"
            preserveAspectRatio="none"
            style={{ width: '100%', height: '64px' }}
          >
            <polyline
              points="0,40 60,40 80,12 100,56 120,40 180,40 200,20 216,50 232,40 300,40"
              fill="none"
              stroke="#33589A"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeDasharray="520"
              style={{ animation: 'c-draw 2.8s linear infinite' }}
            ></polyline>
          </svg>
          <span style={{ fontFamily: MAN, fontWeight: '800', fontSize: '22px' }}>
            Managed IT services
          </span>
          <span style={{ fontSize: '15px', lineHeight: '1.55', color: '#44537A' }}>
            Monitoring, patching, help desk and cloud, for a predictable monthly fee.
          </span>
        </Link>

        <Link
          className="c-tile"
          href="/cybersecurity/incident-response"
          style={{
            background: '#F5F8FD',
            border: '1px solid #D3DDF0',
            borderRadius: '22px',
            padding: '26px',
            minHeight: '230px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            textDecoration: 'none',
            color: '#14244A',
          }}
        >
          <div
            aria-hidden="true"
            style={{ height: '64px', display: 'flex', alignItems: 'center', gap: '14px' }}
          >
            <svg viewBox="0 0 64 64" style={{ width: '64px', height: '64px' }}>
              <circle cx="32" cy="32" r="27" fill="none" stroke="#D3DDF0" strokeWidth="6"></circle>
              <circle
                cx="32"
                cy="32"
                r="27"
                fill="none"
                stroke="#33589A"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray="520"
                transform="rotate(-90 32 32)"
                style={{ animation: 'c-draw 9s linear infinite' }}
              ></circle>
            </svg>
            <span style={{ fontSize: '14px', fontWeight: '600', color: '#33589A' }}>
              Contain → root cause → recover
            </span>
          </div>
          <span style={{ fontFamily: MAN, fontWeight: '800', fontSize: '22px' }}>
            Incident response
          </span>
          <span style={{ fontSize: '15px', lineHeight: '1.55', color: '#44537A' }}>
            Containment, root cause, recovery and the reporting obligations that follow.
          </span>
        </Link>

        <Link
          className="c-tile"
          href="/compliance/dpdp-act"
          style={{
            background: '#14244A',
            border: '1px solid #14244A',
            borderRadius: '22px',
            padding: '26px',
            minHeight: '230px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            textDecoration: 'none',
            color: '#FFFFFF',
          }}
        >
          <div
            aria-hidden="true"
            style={{ height: '64px', display: 'flex', alignItems: 'center', gap: '12px' }}
          >
            <span style={{ position: 'relative', width: '14px', height: '14px' }}>
              <span
                style={{
                  position: 'absolute',
                  inset: '0',
                  borderRadius: '50%',
                  background: '#8FB3F0',
                  animation: 'c-ping 1.8s infinite',
                }}
              ></span>
              <span
                style={{
                  position: 'absolute',
                  inset: '0',
                  borderRadius: '50%',
                  background: '#8FB3F0',
                }}
              ></span>
            </span>
            <span style={{ fontSize: '14px', fontWeight: '600', color: '#CFE0FB' }}>
              New service
            </span>
          </div>
          <span style={{ fontFamily: MAN, fontWeight: '800', fontSize: '22px' }}>DPDP Act</span>
          <span style={{ fontSize: '15px', lineHeight: '1.55', color: '#D6E0F3' }}>
            Data inventory, consent flows, notices and grievance handling, ready before enforcement.
          </span>
        </Link>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', paddingTop: '32px' }}>
        {PRACTICES.map((p, n) => {
          const copy = home.sections[p.title]
          const closing = p.title === 'Compliance and audit readiness' ? copy.at(-1) : undefined
          const bullets = closing ? copy.slice(1, -1) : copy.slice(1)
          const tone = PRACTICE_TONES[n]
          return (
            <div
              key={p.title}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'stretch' }}
            >
              <div
                style={{
                  flex: '1 1 300px',
                  minWidth: 0,
                  background: tone.bg,
                  color: tone.fg,
                  borderRadius: '28px',
                  padding: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '18px',
                  boxShadow: '12px 12px 0 #CFE0FB',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '16px',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      fontFamily: MAN,
                      fontWeight: 800,
                      fontSize: '64px',
                      lineHeight: 1,
                      letterSpacing: '-0.04em',
                      opacity: 0.35,
                    }}
                  >
                    {String(n + 1).padStart(2, '0')}
                  </span>
                  <PracticeGraphic kind={n} />
                </div>
                <h3
                  style={{
                    margin: 0,
                    fontFamily: MAN,
                    fontWeight: 800,
                    fontSize: 'clamp(28px, 2.6vw, 36px)',
                    lineHeight: 1.05,
                    letterSpacing: '-0.03em',
                  }}
                >
                  {p.title}
                </h3>
                <p style={{ margin: 0, fontSize: '17px', lineHeight: 1.6, color: tone.sub }}>
                  {copy[0]}
                </p>
                <Link
                  className="c-btn"
                  href={p.href}
                  style={{
                    marginTop: 'auto',
                    alignSelf: 'flex-start',
                    background: tone.btnBg,
                    color: tone.btnFg,
                    fontWeight: 600,
                    fontSize: '15px',
                    padding: '14px 22px',
                    borderRadius: '999px',
                    textDecoration: 'none',
                  }}
                >
                  {p.cta} →<span className="sr-only"> services</span>
                </Link>
              </div>

              <div
                style={{
                  flex: '3 1 560px',
                  minWidth: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <ul
                  style={{
                    listStyle: 'none',
                    margin: 0,
                    padding: 0,
                    flex: 1,
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '12px',
                  }}
                >
                  {bullets.map((text, i) => {
                    const cut = text.indexOf(' — ')
                    return (
                      <li
                        key={text}
                        className="c-svc"
                        style={{
                          background: '#FFFFFF',
                          border: '1px solid #D3DDF0',
                          borderRadius: '20px',
                          padding: '22px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '10px',
                        }}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            width: '34px',
                            height: '34px',
                            borderRadius: '10px',
                            background: '#EEF3FB',
                            color: '#33589A',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontFamily: MAN,
                            fontWeight: 800,
                            fontSize: '13px',
                          }}
                        >
                          {n + 1}.{i + 1}
                        </span>
                        <h4
                          className="c-svc-t"
                          style={{
                            margin: 0,
                            fontFamily: MAN,
                            fontWeight: 800,
                            fontSize: '18px',
                            lineHeight: 1.3,
                            color: '#14244A',
                          }}
                        >
                          <HomepageText text={text.slice(0, cut)} />
                        </h4>
                        <span className="sr-only"> — </span>
                        <p
                          className="c-svc-d"
                          style={{ margin: 0, fontSize: '15px', lineHeight: 1.6, color: '#44537A' }}
                        >
                          <HomepageText text={text.slice(cut + 3)} />
                        </p>
                      </li>
                    )
                  })}
                </ul>
                {closing && (
                  <p
                    style={{
                      margin: 0,
                      background: '#EEF3FB',
                      borderRadius: '16px',
                      padding: '16px 22px',
                      fontSize: '15px',
                      lineHeight: 1.6,
                      color: '#14244A',
                      fontWeight: 500,
                    }}
                  >
                    <HomepageText text={closing} />
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function HomePartner() {
  const partner = home.sections['Why one partner for all three']
  return (
    <section aria-labelledby="homepage-partner" style={{ background: '#EEF3FB' }}>
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '96px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '36px',
        }}
      >
        <div
          className="c-rev"
          style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '860px' }}
        >
          <span
            id="homepage-partner"
            style={{
              fontSize: '14px',
              fontWeight: '600',
              color: '#33589A',
              letterSpacing: '.1em',
              textTransform: 'uppercase',
            }}
          >
            Why one partner for all three
          </span>
          <p
            style={{
              margin: '0',
              fontFamily: MAN,
              fontWeight: '800',
              fontSize: 'clamp(34px, 4.4vw, 60px)',
              letterSpacing: '-0.035em',
              lineHeight: '1.02',
            }}
          >
            The gaps between three vendors are where incidents happen.
          </p>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px 40px',
          }}
        >
          {partner.map((text) => (
            <p
              key={text}
              style={{ margin: 0, fontSize: '17px', lineHeight: '1.7', color: '#44537A' }}
            >
              {text}
            </p>
          ))}
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            rowGap: '20px',
            justifyContent: 'center',
            background: '#FFFFFF',
            border: '2px solid #33589A',
            borderRadius: '26px',
            padding: 'clamp(20px, 3vw, 36px)',
            boxShadow: '14px 14px 0 #CFE0FB',
          }}
        >
          <div style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div
              className="c-tile"
              style={{
                background: '#FFFFFF',
                border: '1px solid #D3DDF0',
                borderRadius: '14px',
                padding: '16px 18px',
                fontSize: '15px',
                fontWeight: '600',
                lineHeight: '1.4',
              }}
            >
              Cybersecurity
            </div>
            <div
              className="c-tile"
              style={{
                background: '#FFFFFF',
                border: '1px solid #D3DDF0',
                borderRadius: '14px',
                padding: '16px 18px',
                fontSize: '15px',
                fontWeight: '600',
                lineHeight: '1.4',
              }}
            >
              Compliance and audit readiness
            </div>
            <div
              className="c-tile"
              style={{
                background: '#FFFFFF',
                border: '1px solid #D3DDF0',
                borderRadius: '14px',
                padding: '16px 18px',
                fontSize: '15px',
                fontWeight: '600',
                lineHeight: '1.4',
              }}
            >
              Managed IT services
            </div>
          </div>
          <svg
            className="c-flow"
            aria-hidden="true"
            viewBox="0 0 100 200"
            preserveAspectRatio="none"
            style={{ flex: '1 1 90px', height: '200px', minWidth: '60px' }}
          >
            <path d="M0 30 C50 30 50 100 100 100"></path>
            <path d="M0 100 L100 100"></path>
            <path d="M0 170 C50 170 50 100 100 100"></path>
          </svg>
          <div
            style={{
              flex: '0 0 auto',
              position: 'relative',
              width: '200px',
              height: '200px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '0',
                borderRadius: '50%',
                background: '#33589A',
                opacity: '.2',
                animation: 'c-ping 2.4s ease-out infinite',
              }}
            ></span>
            <span
              style={{
                position: 'relative',
                width: '168px',
                height: '168px',
                borderRadius: '50%',
                background: '#33589A',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '18px',
                boxSizing: 'border-box',
                fontFamily: MAN,
                fontWeight: '800',
                fontSize: '20px',
                lineHeight: '1.2',
              }}
            >
              One accountable team
            </span>
          </div>
          <svg
            className="c-flow"
            aria-hidden="true"
            viewBox="0 0 100 200"
            preserveAspectRatio="none"
            style={{ flex: '1 1 90px', height: '200px', minWidth: '60px' }}
          >
            <path d="M0 100 C50 100 50 30 100 30"></path>
            <path d="M0 100 L100 100"></path>
            <path d="M0 100 C50 100 50 170 100 170"></path>
          </svg>
          <div style={{ flex: '1 1 260px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div
              className="c-tile"
              style={{
                background: '#FFFFFF',
                border: '1px solid #D3DDF0',
                borderRadius: '14px',
                padding: '16px 18px',
                fontSize: '15px',
                fontWeight: '600',
                lineHeight: '1.4',
              }}
            >
              Audit evidence comes out of the monitoring you already pay for
            </div>
            <div
              className="c-tile"
              style={{
                background: '#FFFFFF',
                border: '1px solid #D3DDF0',
                borderRadius: '14px',
                padding: '16px 18px',
                fontSize: '15px',
                fontWeight: '600',
                lineHeight: '1.4',
              }}
            >
              The controls on paper are the controls actually running
            </div>
            <div
              className="c-tile"
              style={{
                background: '#FFFFFF',
                border: '1px solid #D3DDF0',
                borderRadius: '14px',
                padding: '16px 18px',
                fontSize: '15px',
                fontWeight: '600',
                lineHeight: '1.4',
              }}
            >
              One number to call when something breaks
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function HomeIndustries() {
  const ind = home.sections['Who we work with'].map((text) => {
    const [title, ...rest] = text.split(' — ')
    return { title, desc: rest.join(' — ') }
  })
  return (
    <section
      id="industries"
      aria-labelledby="homepage-industries"
      style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '96px 24px 48px',
        display: 'flex',
        flexDirection: 'column',
        gap: '36px',
      }}
    >
      <h2
        id="homepage-industries"
        className="c-rev"
        style={{
          margin: '0',
          fontFamily: MAN,
          fontWeight: '800',
          fontSize: 'clamp(34px, 4.4vw, 60px)',
          letterSpacing: '-0.035em',
          lineHeight: '1.02',
        }}
      >
        Who we work with
      </h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '16px',
        }}
      >
        <Link
          className="c-tile"
          href="/industries/startups"
          style={{
            background: '#FFFFFF',
            border: '1px solid #D3DDF0',
            borderRadius: '22px',
            padding: '30px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            textDecoration: 'none',
            color: '#14244A',
          }}
        >
          <div
            aria-hidden="true"
            style={{ height: '64px', display: 'flex', alignItems: 'flex-end', gap: '7px' }}
          >
            <span
              style={{
                width: '12px',
                height: '18px',
                borderRadius: '4px',
                background: '#6F97DB',
                transformOrigin: 'bottom',
                animation: 'c-eq 1.1s ease-in-out infinite alternate',
              }}
            ></span>
            <span
              style={{
                width: '12px',
                height: '28px',
                borderRadius: '4px',
                background: '#33589A',
                transformOrigin: 'bottom',
                animation: 'c-eq 1.1s ease-in-out .12s infinite alternate',
              }}
            ></span>
            <span
              style={{
                width: '12px',
                height: '40px',
                borderRadius: '4px',
                background: '#33589A',
                transformOrigin: 'bottom',
                animation: 'c-eq 1.1s ease-in-out .24s infinite alternate',
              }}
            ></span>
            <span
              style={{
                width: '12px',
                height: '52px',
                borderRadius: '4px',
                background: '#33589A',
                transformOrigin: 'bottom',
                animation: 'c-eq 1.1s ease-in-out .36s infinite alternate',
              }}
            ></span>
            <span
              style={{
                width: '12px',
                height: '64px',
                borderRadius: '4px',
                background: '#14244A',
                transformOrigin: 'bottom',
                animation: 'c-eq 1.1s ease-in-out .48s infinite alternate',
              }}
            ></span>
          </div>
          <span
            style={{
              fontFamily: MAN,
              fontWeight: '800',
              fontSize: '24px',
              letterSpacing: '-0.02em',
            }}
          >
            {ind[0].title}
          </span>
          <span style={{ fontSize: '16px', lineHeight: '1.6', color: '#44537A' }}>
            {ind[0].desc}
          </span>
          <span
            style={{ marginTop: 'auto', fontSize: '15px', fontWeight: '600', color: '#33589A' }}
          >
            See how we help →
          </span>
        </Link>
        <Link
          className="c-tile"
          href="/industries/healthcare"
          style={{
            background: '#FFFFFF',
            border: '1px solid #D3DDF0',
            borderRadius: '22px',
            padding: '30px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            textDecoration: 'none',
            color: '#14244A',
          }}
        >
          <div
            aria-hidden="true"
            style={{ height: '64px', display: 'flex', alignItems: 'center', gap: '14px' }}
          >
            <svg viewBox="0 0 64 64" style={{ width: '64px', height: '64px', flex: 'none' }}>
              <rect x="6" y="6" width="52" height="52" rx="14" fill="#33589A"></rect>
              <path
                d="M32 20v24M20 32h24"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="6"
                strokeLinecap="round"
              ></path>
            </svg>
            <svg
              viewBox="0 0 200 64"
              preserveAspectRatio="none"
              style={{ flex: '1', minWidth: '0', height: '64px' }}
            >
              <polyline
                points="0,36 50,36 66,10 82,56 98,36 140,36 152,22 164,46 174,36 200,36"
                pathLength="520"
                fill="none"
                stroke="#33589A"
                strokeWidth="3"
                strokeLinejoin="round"
                strokeDasharray="520"
                style={{ animation: 'c-draw 2.8s linear infinite' }}
              ></polyline>
            </svg>
          </div>
          <span
            style={{
              fontFamily: MAN,
              fontWeight: '800',
              fontSize: '24px',
              letterSpacing: '-0.02em',
            }}
          >
            {ind[1].title}
          </span>
          <span style={{ fontSize: '16px', lineHeight: '1.6', color: '#44537A' }}>
            {ind[1].desc}
          </span>
          <span
            style={{ marginTop: 'auto', fontSize: '15px', fontWeight: '600', color: '#33589A' }}
          >
            See how we help →
          </span>
        </Link>
        <Link
          className="c-tile"
          href="/industries/ecommerce-fintech"
          style={{
            background: '#FFFFFF',
            border: '1px solid #D3DDF0',
            borderRadius: '22px',
            padding: '30px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            textDecoration: 'none',
            color: '#14244A',
          }}
        >
          <div
            aria-hidden="true"
            style={{ height: '64px', display: 'flex', alignItems: 'center', color: '#33589A' }}
          >
            <svg viewBox="0 0 96 64" style={{ width: '96px', height: '64px', flex: 'none' }}>
              <rect
                x="4"
                y="6"
                width="88"
                height="52"
                rx="8"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              ></rect>
              <rect x="4" y="18" width="88" height="10" fill="currentColor"></rect>
              <circle
                cx="18"
                cy="44"
                r="4"
                fill="currentColor"
                style={{ animation: 'c-tick 1.8s infinite' }}
              ></circle>
              <circle
                cx="32"
                cy="44"
                r="4"
                fill="currentColor"
                style={{ animation: 'c-tick 1.8s .3s infinite' }}
              ></circle>
              <circle
                cx="46"
                cy="44"
                r="4"
                fill="currentColor"
                style={{ animation: 'c-tick 1.8s .6s infinite' }}
              ></circle>
              <circle
                cx="60"
                cy="44"
                r="4"
                fill="currentColor"
                style={{ animation: 'c-tick 1.8s .9s infinite' }}
              ></circle>
            </svg>
          </div>
          <span
            style={{
              fontFamily: MAN,
              fontWeight: '800',
              fontSize: '24px',
              letterSpacing: '-0.02em',
            }}
          >
            {ind[2].title}
          </span>
          <span style={{ fontSize: '16px', lineHeight: '1.6', color: '#44537A' }}>
            {ind[2].desc}
          </span>
          <span
            style={{ marginTop: 'auto', fontSize: '15px', fontWeight: '600', color: '#33589A' }}
          >
            See how we help →
          </span>
        </Link>
        <Link
          className="c-tile"
          href="/industries/bfsi"
          style={{
            background: '#FFFFFF',
            border: '1px solid #D3DDF0',
            borderRadius: '22px',
            padding: '30px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            textDecoration: 'none',
            color: '#14244A',
          }}
        >
          <div
            aria-hidden="true"
            style={{ height: '64px', display: 'flex', alignItems: 'center', color: '#33589A' }}
          >
            <svg
              viewBox="0 0 72 64"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ width: '72px', height: '64px', flex: 'none' }}
            >
              <path d="M6 24 L36 6 L66 24 Z"></path>
              <line
                x1="16"
                y1="32"
                x2="16"
                y2="50"
                strokeWidth="5"
                style={{ animation: 'c-tick 3.6s infinite' }}
              ></line>
              <line
                x1="29"
                y1="32"
                x2="29"
                y2="50"
                strokeWidth="5"
                style={{ animation: 'c-tick 3.6s .5s infinite' }}
              ></line>
              <line
                x1="43"
                y1="32"
                x2="43"
                y2="50"
                strokeWidth="5"
                style={{ animation: 'c-tick 3.6s 1s infinite' }}
              ></line>
              <line
                x1="56"
                y1="32"
                x2="56"
                y2="50"
                strokeWidth="5"
                style={{ animation: 'c-tick 3.6s 1.5s infinite' }}
              ></line>
              <line x1="6" y1="59" x2="66" y2="59"></line>
            </svg>
          </div>
          <span
            style={{
              fontFamily: MAN,
              fontWeight: '800',
              fontSize: '24px',
              letterSpacing: '-0.02em',
            }}
          >
            {ind[3].title}
          </span>
          <span style={{ fontSize: '16px', lineHeight: '1.6', color: '#44537A' }}>
            {ind[3].desc}
          </span>
          <span
            style={{ marginTop: 'auto', fontSize: '15px', fontWeight: '600', color: '#33589A' }}
          >
            See how we help →
          </span>
        </Link>
        <Link
          className="c-tile"
          href="/industries/saas-technology"
          style={{
            background: '#FFFFFF',
            border: '1px solid #D3DDF0',
            borderRadius: '22px',
            padding: '30px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            textDecoration: 'none',
            color: '#14244A',
          }}
        >
          <div
            aria-hidden="true"
            style={{ height: '64px', display: 'flex', alignItems: 'center', color: '#33589A' }}
          >
            <svg
              viewBox="0 0 96 64"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ width: '96px', height: '64px', flex: 'none' }}
            >
              <rect x="4" y="4" width="88" height="56" rx="8"></rect>
              <line x1="4" y1="20" x2="92" y2="20"></line>
              <circle cx="15" cy="12" r="2.5" fill="currentColor" stroke="none"></circle>
              <circle cx="25" cy="12" r="2.5" fill="currentColor" stroke="none"></circle>
              <polyline
                points="34,40 44,50 64,30"
                pathLength="520"
                strokeWidth="5"
                strokeDasharray="520"
                style={{ animation: 'c-draw 2.8s linear infinite' }}
              ></polyline>
            </svg>
          </div>
          <span
            style={{
              fontFamily: MAN,
              fontWeight: '800',
              fontSize: '24px',
              letterSpacing: '-0.02em',
            }}
          >
            {ind[4].title}
          </span>
          <span style={{ fontSize: '16px', lineHeight: '1.6', color: '#44537A' }}>
            {ind[4].desc}
          </span>
          <span
            style={{ marginTop: 'auto', fontSize: '15px', fontWeight: '600', color: '#33589A' }}
          >
            See how we help →
          </span>
        </Link>
        <Link
          className="c-tile"
          href="/industries/mid-sized-businesses"
          style={{
            background: '#FFFFFF',
            border: '1px solid #D3DDF0',
            borderRadius: '22px',
            padding: '30px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            textDecoration: 'none',
            color: '#14244A',
          }}
        >
          <div
            aria-hidden="true"
            style={{ height: '64px', display: 'flex', alignItems: 'center', color: '#33589A' }}
          >
            <svg viewBox="0 0 96 64" style={{ width: '96px', height: '64px', flex: 'none' }}>
              <g fill="none" stroke="#9DB1DA" strokeWidth="2">
                <line x1="48" y1="32" x2="14" y2="12"></line>
                <line x1="48" y1="32" x2="82" y2="12"></line>
                <line x1="48" y1="32" x2="14" y2="52"></line>
                <line x1="48" y1="32" x2="82" y2="52"></line>
              </g>
              <circle
                cx="14"
                cy="12"
                r="6"
                fill="currentColor"
                style={{ animation: 'c-tick 3.6s infinite' }}
              ></circle>
              <circle
                cx="82"
                cy="12"
                r="6"
                fill="currentColor"
                style={{ animation: 'c-tick 3.6s .5s infinite' }}
              ></circle>
              <circle
                cx="82"
                cy="52"
                r="6"
                fill="currentColor"
                style={{ animation: 'c-tick 3.6s 1s infinite' }}
              ></circle>
              <circle
                cx="14"
                cy="52"
                r="6"
                fill="currentColor"
                style={{ animation: 'c-tick 3.6s 1.5s infinite' }}
              ></circle>
              <circle cx="48" cy="32" r="10" fill="#14244A"></circle>
            </svg>
          </div>
          <span
            style={{
              fontFamily: MAN,
              fontWeight: '800',
              fontSize: '24px',
              letterSpacing: '-0.02em',
            }}
          >
            {ind[5].title}
          </span>
          <span style={{ fontSize: '16px', lineHeight: '1.6', color: '#44537A' }}>
            {ind[5].desc}
          </span>
          <span
            style={{ marginTop: 'auto', fontSize: '15px', fontWeight: '600', color: '#33589A' }}
          >
            See how we help →
          </span>
        </Link>
      </div>
    </section>
  )
}

export function HomeFaq() {
  const updated = new Date(`${home.updatedAt}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
  return (
    <section id="faq" aria-labelledby="homepage-faq" style={{ background: '#F5F8FD' }}>
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '96px 24px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          gap: '56px',
        }}
      >
        <div
          className="c-rev"
          style={{
            flex: '1 1 340px',
            minWidth: '0',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          <h2
            id="homepage-faq"
            style={{
              margin: '0',
              fontFamily: MAN,
              fontWeight: '800',
              fontSize: 'clamp(34px, 4.4vw, 60px)',
              letterSpacing: '-0.035em',
              lineHeight: '1.02',
            }}
          >
            Frequently asked questions
          </h2>
          <p style={{ margin: '0', fontSize: '18px', lineHeight: '1.65', color: '#44537A' }}>
            Short answers, before the first call.
          </p>
          <div
            style={{
              marginTop: '10px',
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
            <span style={{ fontFamily: MAN, fontWeight: '800', fontSize: '20px' }}>
              Question not here?
            </span>
            <span style={{ fontSize: '15px', lineHeight: '1.55', color: '#44537A' }}>
              Ask it on a call. If an incident is active, phone us instead of using the form.
            </span>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '10px 18px',
                paddingTop: '4px',
              }}
            >
              <Link
                className="c-btn"
                href="/contact"
                style={{
                  background: '#33589A',
                  color: '#FFFFFF',
                  fontWeight: '600',
                  fontSize: '15px',
                  padding: '14px 22px',
                  borderRadius: '999px',
                  textDecoration: 'none',
                }}
              >
                Book an assessment →
              </Link>
              <Link
                href="tel:+919663445445"
                style={{ fontSize: '15px', fontWeight: '600', color: '#33589A', padding: '12px 0' }}
              >
                +91 96634 45445
              </Link>
            </div>
          </div>
        </div>
        <div
          style={{
            flex: '1 1 560px',
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          {home.faqs.map(({ question, answer }, i) => (
            <details
              key={question}
              className="c-faq"
              name="homepage-faq"
              open={i === 0}
              style={{ background: '#FFFFFF', borderRadius: '20px', padding: '8px 24px' }}
            >
              <summary
                style={{
                  minHeight: '68px',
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
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: MAN,
                      fontWeight: 800,
                      fontSize: '19px',
                      lineHeight: 1.3,
                      color: '#14244A',
                    }}
                  >
                    {question}
                  </h3>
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
                style={{
                  margin: 0,
                  padding: '0 52px 20px 38px',
                  fontSize: '16px',
                  lineHeight: 1.65,
                  color: '#44537A',
                }}
              >
                {answer}
              </p>
            </details>
          ))}
          <p style={{ margin: '8px 0 0', fontSize: '14px', color: '#44537A' }}>
            Last updated: <time dateTime={home.updatedAt}>{updated}</time>
          </p>
        </div>
      </div>
    </section>
  )
}

export function HomeCta() {
  return (
    <section id="contact" style={{ maxWidth: '1200px', margin: '0 auto', padding: '96px 24px' }}>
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
          gap: '24px',
          boxShadow: '14px 14px 0 #CFE0FB',
        }}
      >
        <div aria-hidden="true" style={{ display: 'flex', gap: '10px' }}>
          <span
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '50%',
              background: '#FFFFFF',
              animation: 'c-float 1s ease-in-out infinite alternate',
            }}
          ></span>
          <span
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '50%',
              background: '#CFE0FB',
              animation: 'c-float 1s .2s ease-in-out infinite alternate',
            }}
          ></span>
          <span
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '50%',
              background: '#8FB3F0',
              animation: 'c-float 1s .4s ease-in-out infinite alternate',
            }}
          ></span>
        </div>
        <h2
          style={{
            margin: '0',
            fontFamily: MAN,
            fontWeight: '800',
            fontSize: 'clamp(36px, 5vw, 72px)',
            letterSpacing: '-0.04em',
            lineHeight: '1',
            maxWidth: '900px',
          }}
        >
          One number to call when something breaks.
        </h2>
        <p
          style={{
            margin: '0',
            fontSize: '18px',
            lineHeight: '1.6',
            color: '#E6EEFB',
            maxWidth: '600px',
          }}
        >
          Start with a conversation about what triggered this, then an assessment that tells you
          where you actually stand.
        </p>
        <Link
          className="c-btn"
          href="/contact"
          style={{
            background: '#FFFFFF',
            color: '#14244A',
            fontWeight: '600',
            fontSize: '18px',
            padding: '20px 32px',
            borderRadius: '999px',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
          }}
        >
          Book an assessment →
        </Link>
      </div>
    </section>
  )
}
