import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import '../../styles/home.css'
import '../../styles/service.css'
import { manrope } from '@/lib/fonts'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { JsonLd } from '@/components/json-ld'
import { buildMetadata, faqSchema, webPageSchema } from '@/lib/seo'
import { CERTIFICATIONS, CERTIFICATION_FAQS } from '@/lib/certifications'

const TITLE = 'Our Certifications — ISO 27001:2022 | Aadit Technologies'
const DESCRIPTION =
  'Aadit Technologies holds ISO/IEC 27001:2022 certification for its information security management system. Certificate details, scope and verification.'

export const metadata: Metadata = buildMetadata({
  path: '/certifications',
  absoluteTitle: TITLE,
  description: DESCRIPTION,
})

const MAN = 'var(--font-manrope), sans-serif'
const H2: React.CSSProperties = {
  margin: 0,
  fontFamily: MAN,
  fontWeight: 800,
  fontSize: 'clamp(30px, 3.6vw, 48px)',
  letterSpacing: '-0.035em',
  lineHeight: 1.05,
}
const H3: React.CSSProperties = {
  margin: 0,
  fontFamily: MAN,
  fontWeight: 800,
  fontSize: '24px',
  letterSpacing: '-0.02em',
  lineHeight: 1.2,
}
const P: React.CSSProperties = { margin: 0, fontSize: '18px', lineHeight: 1.7, color: '#44537A' }
const WRAP: React.CSSProperties = { maxWidth: '1200px', margin: '0 auto', padding: '88px 24px 0' }
const NARROW: React.CSSProperties = {
  maxWidth: '820px',
  display: 'flex',
  flexDirection: 'column',
  gap: '18px',
}
const A: React.CSSProperties = {
  color: '#33589A',
  fontWeight: 600,
  textDecoration: 'underline',
  textUnderlineOffset: '4px',
}
const BTN: React.CSSProperties = {
  fontWeight: 600,
  fontSize: '17px',
  padding: '18px 28px',
  borderRadius: '999px',
  textDecoration: 'none',
}

const TAKEAWAYS = [
  'Aadit Technologies holds ISO/IEC 27001:2022 certification for its information security management system.',
  'The certificate number is AMER27161, issued by Americo Quality Standards Registech Pvt. Ltd.',
  'Americo is accredited by the United Accreditation Foundation, a signatory to the IAF Multilateral Recognition Arrangement, which is what makes the certificate internationally recognised.',
  'The certified scope covers cloud services, security services, managed services, licensing and SharePoint development.',
  'Certification is maintained through annual surveillance audits, with full recertification every three years.',
  'Buyers running a supplier assessment can request a copy of the current certificate directly.',
]

const COVERS = [
  'A documented information security management system with defined scope and boundaries',
  'A risk assessment methodology, applied and reviewed on a defined cycle',
  'A Statement of Applicability recording which Annex A controls apply and why',
  'Access control, cryptography, logging and monitoring, and supplier security controls',
  'An incident management process with defined responsibilities',
  'Internal audits and management reviews at planned intervals',
  'Continual improvement, evidenced and assessed at each surveillance audit',
]

function Tick() {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 22 22"
      style={{ flex: 'none', marginTop: '3px' }}
    >
      <circle cx="11" cy="11" r="11" fill="#CFE0FB" />
      <path
        d="M6.5 11.5l3 3 6-6.5"
        fill="none"
        stroke="#33589A"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function CertificationsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <JsonLd
        data={[
          webPageSchema({
            path: '/certifications',
            name: 'Our Certifications',
            description: DESCRIPTION,
          }),
          faqSchema(CERTIFICATION_FAQS),
        ]}
      />
      <main className={`home-v2 flex-1 ${manrope.variable}`} style={{ color: '#14244A' }}>
        <section style={{ background: '#EEF3FB', position: 'relative', overflow: 'hidden' }}>
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              right: '-140px',
              top: '-180px',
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
                  { label: 'Certifications', href: '/certifications' },
                ]}
              />
            </div>
            <div
              style={{ display: 'flex', flexDirection: 'column', gap: '22px', maxWidth: '860px' }}
            >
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
                Our Certifications
              </h1>
              <p className="answer-first" style={{ ...P, fontSize: '19px' }}>
                Aadit Technologies Private Limited is certified to ISO/IEC 27001:2022, the
                international standard for information security management systems. The certificate
                is issued by Americo Quality Standards Registech Pvt. Ltd., accredited by the United
                Accreditation Foundation under the IAF Multilateral Recognition Arrangement.
              </p>
              <p style={P}>
                We publish our certification details in full because we ask the same of the vendors
                we assess. If you need evidence for a security questionnaire, supplier assessment or
                audit, everything you need is on this page.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a
                  className="c-btn"
                  href="/contact"
                  style={{ ...BTN, background: '#33589A', color: '#FFFFFF' }}
                >
                  Request the certificate →
                </a>
              </div>
            </div>
          </div>
        </section>

        <section style={WRAP} aria-labelledby="cert-takeaways">
          <h2 id="cert-takeaways" style={H2}>
            Key takeaways
          </h2>
          <ul
            style={{
              listStyle: 'none',
              margin: '32px 0 0',
              padding: 0,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              gap: '16px',
            }}
          >
            {TAKEAWAYS.map((item) => (
              <li
                key={item}
                className="c-svc"
                style={{
                  display: 'flex',
                  gap: '14px',
                  background: '#FFFFFF',
                  border: '1px solid #D3DDF0',
                  borderRadius: '20px',
                  padding: '22px',
                  fontSize: '16px',
                  lineHeight: 1.6,
                  color: '#44537A',
                }}
              >
                <Tick />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {CERTIFICATIONS.map((cert) => {
          const rows: [string, string | null][] = [
            ['Standard', cert.standard],
            ['Certified entity', cert.entity],
            ['Certificate number', cert.certificateNumber],
            ['Certification body', cert.body],
            ['Accreditation', cert.accreditation],
            ['Original issue date', cert.originalIssueDate],
            ['Current status', cert.status],
            ['Next surveillance', cert.nextSurveillance],
            ['Recertification due', cert.recertificationDue],
            ['Statement of Applicability', cert.statementOfApplicability],
          ]
          return (
            <section key={cert.id} id={cert.id} style={WRAP}>
              <h2 style={H2}>{cert.heading}</h2>
              <div
                style={{
                  marginTop: '32px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'flex-start',
                  gap: '48px',
                }}
              >
                <dl
                  style={{
                    flex: '1.5 1 520px',
                    minWidth: 0,
                    margin: 0,
                    background: '#FFFFFF',
                    border: '2px solid #33589A',
                    borderRadius: '24px',
                    boxShadow: '14px 14px 0 #CFE0FB',
                    padding: '8px 28px',
                  }}
                >
                  {rows
                    .filter((row): row is [string, string] => Boolean(row[1]))
                    .map(([label, value], i) => (
                      <div
                        key={label}
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '4px 24px',
                          padding: '16px 0',
                          borderTop: i ? '1px solid #D3DDF0' : 'none',
                        }}
                      >
                        <dt
                          style={{
                            flex: '0 0 240px',
                            fontWeight: 600,
                            fontSize: '15px',
                            color: '#33589A',
                          }}
                        >
                          {label}
                        </dt>
                        <dd
                          style={{
                            flex: '1 1 300px',
                            margin: 0,
                            fontSize: '17px',
                            fontWeight: 600,
                          }}
                        >
                          {value}
                        </dd>
                      </div>
                    ))}
                </dl>
                {cert.image && (
                  <figure style={{ flex: '1 1 300px', maxWidth: '380px', margin: 0 }}>
                    <a
                      href={cert.image}
                      target="_blank"
                      rel="noopener"
                      className="c-svc"
                      style={{
                        display: 'block',
                        border: '1px solid #D3DDF0',
                        borderRadius: '16px',
                        overflow: 'hidden',
                        background: '#FFFFFF',
                      }}
                    >
                      <Image
                        src={cert.image}
                        alt={`${cert.heading} certificate ${cert.certificateNumber} issued to ${cert.entity} by ${cert.body}`}
                        width={1048}
                        height={1456}
                        sizes="(max-width: 700px) 100vw, 380px"
                        style={{ display: 'block', width: '100%', height: 'auto' }}
                      />
                    </a>
                    <figcaption
                      style={{
                        marginTop: '12px',
                        fontSize: '14px',
                        lineHeight: 1.55,
                        color: '#44537A',
                      }}
                    >
                      {cert.imageCaption}
                    </figcaption>
                  </figure>
                )}
              </div>

              <div style={{ ...NARROW, marginTop: '56px' }}>
                <h3 style={H3}>Certified scope</h3>
                <p style={P}>{cert.scope}</p>
              </div>

              <div style={{ ...NARROW, marginTop: '48px' }}>
                <h3 style={H3}>What the certification covers</h3>
                <p style={P}>
                  ISO 27001 certifies that an organisation operates a management system for
                  information security — not that any single product or control is secure. In
                  practice, certification means Aadit maintains:
                </p>
                <ul
                  style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '12px' }}
                >
                  {COVERS.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: 'flex',
                        gap: '12px',
                        fontSize: '17px',
                        lineHeight: 1.6,
                        color: '#44537A',
                      }}
                    >
                      <Tick />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ ...NARROW, marginTop: '48px' }}>
                <h3 style={H3}>How certification is maintained</h3>
                <p style={P}>
                  ISO 27001 certificates run on a three-year cycle. The management system is
                  assessed at an initial certification audit, then at annual surveillance audits in
                  years one and two, then re-assessed in full at recertification in year three.
                </p>
                <p style={P}>
                  A certificate is only valid while surveillance is current. If you are assessing
                  Aadit as a supplier and need confirmation of current status,{' '}
                  <Link href="/contact" style={A}>
                    contact us
                  </Link>{' '}
                  and we will provide the current certificate directly.
                </p>
              </div>
            </section>
          )
        })}

        <section style={{ background: '#EEF3FB', marginTop: '88px' }}>
          <div style={{ ...WRAP, padding: '80px 24px' }}>
            <div style={NARROW}>
              <h2 style={H2}>Why this matters for the work we do</h2>
              <p style={{ ...P, marginTop: '10px' }}>
                Aadit advises other organisations on{' '}
                <Link href="/compliance/iso-27001" style={A}>
                  ISO 27001 certification
                </Link>
                ,{' '}
                <Link href="/compliance/soc2" style={A}>
                  SOC 2 compliance
                </Link>{' '}
                and{' '}
                <Link href="/compliance/dpdp-act" style={A}>
                  DPDP Act compliance
                </Link>
                . Holding the certification ourselves is not a marketing claim — it means the
                controls we recommend are controls we operate, and we have been assessed against the
                same standard we help clients meet.
              </p>
              <p style={P}>
                It also matters for the services we deliver. Our{' '}
                <Link href="/cybersecurity/managed-soc" style={A}>
                  managed SOC
                </Link>{' '}
                handles client security telemetry, and our{' '}
                <Link href="/cybersecurity/vapt" style={A}>
                  VAPT services
                </Link>{' '}
                produce findings that describe exactly how a client could be compromised. Both
                require a provider whose own information security is independently assessed.
              </p>
            </div>
          </div>
        </section>

        <section style={WRAP}>
          <div style={NARROW}>
            <h2 style={H2}>Verifying our certification</h2>
            <p style={{ ...P, marginTop: '10px' }}>
              Buyers running a supplier assessment usually need three things:
            </p>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '12px' }}>
              <li
                style={{
                  display: 'flex',
                  gap: '12px',
                  fontSize: '17px',
                  lineHeight: 1.6,
                  color: '#44537A',
                }}
              >
                <Tick />
                <span>
                  A copy of the certificate — available on request through our{' '}
                  <Link href="/contact" style={A}>
                    contact page
                  </Link>
                </span>
              </li>
              <li
                style={{
                  display: 'flex',
                  gap: '12px',
                  fontSize: '17px',
                  lineHeight: 1.6,
                  color: '#44537A',
                }}
              >
                <Tick />
                <span>
                  Confirmation of current status — we can provide written confirmation from the
                  certification body
                </span>
              </li>
              <li
                style={{
                  display: 'flex',
                  gap: '12px',
                  fontSize: '17px',
                  lineHeight: 1.6,
                  color: '#44537A',
                }}
              >
                <Tick />
                <span>
                  The Statement of Applicability or scope statement — available under NDA for active
                  procurement
                </span>
              </li>
            </ul>
            <p style={P}>
              For questions about the certification body or its accreditation, Americo Quality
              Standards Registech Pvt. Ltd. is accredited by the United Accreditation Foundation, a
              signatory to the IAF Multilateral Recognition Arrangement. IAF MLA recognition is the
              mechanism that makes a certificate issued in one country acceptable in another.
            </p>
          </div>
        </section>

        <section style={WRAP}>
          <h2 style={H2}>Frequently asked questions</h2>
          <div
            style={{
              marginTop: '32px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              maxWidth: '900px',
            }}
          >
            {CERTIFICATION_FAQS.map((item, i) => (
              <details
                key={item.question}
                className="c-faq"
                open={i === 0}
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #D3DDF0',
                  borderRadius: '20px',
                  padding: '6px 22px',
                }}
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
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: MAN,
                      fontWeight: 800,
                      fontSize: '18px',
                      lineHeight: 1.3,
                    }}
                  >
                    {item.question}
                  </h3>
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
                    padding: '0 52px 18px 0',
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

        <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '72px 24px 96px' }}>
          <p style={{ ...P, maxWidth: '820px' }}>
            Aadit Technologies provides{' '}
            <Link href="/cybersecurity" style={A}>
              cybersecurity services
            </Link>
            ,{' '}
            <Link href="/compliance" style={A}>
              compliance and audit support
            </Link>{' '}
            and{' '}
            <Link href="/it-managed-services" style={A}>
              managed IT services
            </Link>{' '}
            to organisations across India.
          </p>
        </section>
      </main>
      <Footer variant="light" />
    </div>
  )
}
