'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'

const MAN = 'var(--font-manrope), sans-serif'

const HREF: Record<string, string> = {
  'VAPT and penetration testing': '/cybersecurity/vapt',
  'SOC 2': '/compliance/soc2',
  'ISO 27001': '/compliance/iso-27001',
  'Incident response': '/cybersecurity/incident-response',
  'Managed SOC': '/cybersecurity/managed-soc',
  'Endpoint security': '/cybersecurity/endpoint-security',
  'PCI DSS': '/compliance/pci-dss',
  'Managed IT services': '/it-managed-services/managed-it-services',
  'Help desk and support': '/it-managed-services/helpdesk-support',
  'Cloud optimization': '/it-managed-services/cloud-optimization',
  HIPAA: '/compliance/hipaa',
  GDPR: '/compliance/gdpr',
  'DPDP Act': '/compliance/dpdp-act',
  'RBI cybersecurity guidelines': '/industries/healthcare-bfsi',
  'SOC 2 readiness checklist': '/resources/soc-2-checklist',
  'Gap assessment': '/compliance',
  'Auditor coordination': '/compliance',
}
const hrefFor = (label: string) => HREF[label] ?? '/contact'

const WHO = [
  {
    label: 'Startup or scaleup',
    fw: ['SOC 2', 'ISO 27001'],
    note: 'Right-sized security and the certification needed to close enterprise deals and pass investor due diligence.',
  },
  {
    label: 'Healthcare or BFSI',
    fw: ['HIPAA', 'RBI cybersecurity guidelines', 'PCI DSS', 'ISO 27001'],
    note: 'Regulated-sector frameworks, with continuous monitoring.',
  },
  {
    label: 'E-commerce or fintech',
    fw: ['PCI DSS', 'GDPR', 'DPDP Act'],
    note: 'Card and personal-data frameworks, plus application and API security testing.',
  },
]
const TRIG = [
  {
    label: 'A customer security review',
    sv: ['VAPT and penetration testing', 'SOC 2 readiness checklist'],
    first: 'First step: an assessment of where you stand against what the buyer asked for.',
  },
  {
    label: 'An incident',
    sv: ['Incident response', 'Managed SOC'],
    first:
      'First step: containment. If the incident is active, contact us directly rather than through the form.',
  },
  {
    label: 'An audit deadline',
    sv: ['Gap assessment', 'Auditor coordination'],
    first:
      'First step: a gap assessment, then control implementation and evidence collection through the audit.',
  },
  {
    label: 'IT cannot keep up',
    sv: ['Managed IT services', 'Help desk and support', 'Cloud optimization'],
    first: 'First step: a review of monitoring, patching, support load and the cloud bill.',
  },
]
const WHEN = [
  {
    label: 'This month',
    note: 'An initial assessment can usually begin within a week of scoping.',
  },
  {
    label: 'This quarter',
    note: 'Time for a scoped proposal with what is included, what it costs and how long it takes.',
  },
  { label: 'Just exploring', note: 'Start with a conversation about what triggered this.' },
]
const SITS = [
  'A buyer asked for proof',
  'Something happened',
  'An audit is due',
  'IT stopped scaling',
]

function Kicker() {
  const [k, setK] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => setK((v) => (v + 1) % 3), 2600)
    return () => clearInterval(timer)
  }, [])
  const k0 = k === 0,
    k1 = k === 1,
    k2 = k === 2
  return (
    <div
      style={{
        height: '32px',
        overflow: 'hidden',
        fontFamily: MAN,
        fontWeight: '800',
        fontSize: '22px',
        color: '#33589A',
      }}
    >
      {k0 && (
        <>
          <div className="c-pop">Pass the security review.</div>
        </>
      )}
      {k1 && (
        <>
          <div className="c-pop">Contain the incident.</div>
        </>
      )}
      {k2 && (
        <>
          <div className="c-pop">Fix the IT that stopped scaling.</div>
        </>
      )}
    </div>
  )
}

type State = { who?: number; trig?: number; when?: number; flip: number }

/** Hero, framework band and the three-question pathfinder. They share one
 *  piece of state: the hero's "What brought you here?" answer is question 2. */
export function HomeTop({ intro }: { intro: string }) {
  const [s, setS] = useState<State>({ flip: 0 })
  const has = (v: number | undefined): v is number => v !== undefined
  const next = (patch: Partial<State>) => setS((p) => ({ ...p, ...patch, flip: p.flip + 1 }))
  const chip = (on: boolean) => ({
    on,
    bg: on ? '#33589A' : '#FFFFFF',
    fg: on ? '#FFFFFF' : '#14244A',
    line: on ? '#33589A' : '#9DB1DA',
  })
  const who = WHO.map((o, i) => ({
    label: o.label,
    pick: () => next({ who: i }),
    ...chip(s.who === i),
  }))
  const trig = TRIG.map((o, i) => ({
    label: o.label,
    pick: () => next({ trig: i }),
    ...chip(s.trig === i),
  }))
  const when = WHEN.map((o, i) => ({
    label: o.label,
    pick: () => next({ when: i }),
    ...chip(s.when === i),
  }))
  const dot = (v: number | undefined, n: number) => ({
    bg: has(v) ? '#33589A' : '#E1E8F5',
    fg: has(v) ? '#FFFFFF' : '#14244A',
    mark: has(v) ? '✓' : String(n),
  })
  const d0 = dot(s.who, 1),
    d1 = dot(s.trig, 2),
    d2 = dot(s.when, 3)
  const picks: { label: string; bg: string; fg: string }[] = []
  if (has(s.who))
    WHO[s.who].fw.forEach((label) => picks.push({ label, bg: '#FFFFFF', fg: '#14244A' }))
  if (has(s.trig))
    TRIG[s.trig].sv.forEach((label) => picks.push({ label, bg: '#33589A', fg: '#FFFFFF' }))
  const done = [s.who, s.trig, s.when].filter(has).length
  const any = done > 0
  const summary = [has(s.who) ? WHO[s.who].label : '', has(s.when) ? WHEN[s.when].label : '']
    .filter(Boolean)
    .join(' · ')
  const note = [has(s.who) ? WHO[s.who].note : '', has(s.when) ? WHEN[s.when].note : '']
    .filter(Boolean)
    .join(' ')
  const first = has(s.trig)
    ? TRIG[s.trig].first
    : 'Tell us what triggered this and we will show the first step.'
  const seg = (i: number) => (done > i ? '#FFFFFF' : '#6F8BC0')
  const sg0 = seg(0),
    sg1 = seg(1),
    sg2 = seg(2)
  const stepLabel = done === 3 ? 'All set' : done + ' of 3 answered'
  const reset = () => setS({ flip: 0 })
  const empty = !any,
    flipA = any && s.flip % 2 === 0,
    flipB = any && s.flip % 2 === 1
  const sel = has(s.trig) ? s.trig : 0
  const sits = SITS.map((label, i) => ({
    label,
    pick: () => next({ trig: i }),
    ...chip(sel === i),
  }))
  const a0 = sel === 0,
    a1 = sel === 1,
    a2 = sel === 2,
    a3 = sel === 3
  const hot = [1, 0, 1, 2][sel]
  const orb = (i: number) =>
    i === hot ? { bg: '#33589A', fg: '#FFFFFF' } : { bg: '#FFFFFF', fg: '#14244A' }
  const n0 = orb(0),
    n1 = orb(1),
    n2 = orb(2)

  return (
    <>
      <section id="top" style={{ background: '#EEF3FB', position: 'relative', overflow: 'hidden' }}>
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '-140px',
            bottom: '-160px',
            width: '420px',
            height: '420px',
            borderRadius: '50%',
            background: '#DCE7F8',
            animation: 'c-breathe 5s ease-in-out infinite alternate',
          }}
        ></span>
        <div
          style={{
            position: 'relative',
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '56px 24px 104px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '48px',
          }}
        >
          <div
            style={{
              flex: '1 1 500px',
              minWidth: '0',
              display: 'flex',
              flexDirection: 'column',
              gap: '22px',
            }}
          >
            <Kicker />
            <h1
              style={{
                margin: '0',
                fontFamily: MAN,
                fontWeight: '800',
                fontSize: 'clamp(38px, 4.2vw, 60px)',
                lineHeight: '1.04',
                letterSpacing: '-0.04em',
              }}
            >
              Cybersecurity, Compliance and Managed IT —{' '}
              <span style={{ color: '#33589A' }}>Under One Accountable Partner</span>
            </h1>
            <p
              style={{
                margin: '0',
                fontSize: '17px',
                lineHeight: '1.65',
                color: '#44537A',
                maxWidth: '580px',
              }}
            >
              {intro}
            </p>
            <div
              style={{
                background: '#FFFFFF',
                border: '2px solid #33589A',
                borderRadius: '22px',
                padding: '22px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                boxShadow: '12px 12px 0 #CFE0FB',
              }}
            >
              <span style={{ fontFamily: MAN, fontWeight: '800', fontSize: '18px' }}>
                What brought you here?
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {sits.map((o, i) => (
                  <React.Fragment key={i}>
                    <button
                      className="c-chip"
                      onClick={o.pick}
                      aria-pressed={o.on}
                      style={{
                        minHeight: '44px',
                        padding: '0 16px',
                        borderRadius: '999px',
                        border: `1.5px solid ${o.line}`,
                        background: o.bg,
                        color: o.fg,
                        fontWeight: 600,
                        fontSize: '14px',
                        fontFamily: 'inherit',
                        cursor: 'pointer',
                      }}
                    >
                      {o.label}
                    </button>
                  </React.Fragment>
                ))}
              </div>
              {a0 && (
                <>
                  <div
                    className="c-rise"
                    style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
                  >
                    <p
                      style={{ margin: '0', fontSize: '17px', lineHeight: '1.6', color: '#14244A' }}
                    >
                      A customer’s security review arrives before the contract does. We close that
                      gap and keep it closed.
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      <Link
                        className="c-chip"
                        href="/cybersecurity/vapt"
                        style={{
                          background: '#FFFFFF',
                          border: '1.5px solid #33589A',
                          color: '#33589A',
                          borderRadius: '10px',
                          padding: '9px 13px',
                          fontSize: '14px',
                          fontWeight: '600',
                          textDecoration: 'none',
                        }}
                      >
                        VAPT and penetration testing
                      </Link>
                      <Link
                        className="c-chip"
                        href="/compliance/soc2"
                        style={{
                          background: '#FFFFFF',
                          border: '1.5px solid #33589A',
                          color: '#33589A',
                          borderRadius: '10px',
                          padding: '9px 13px',
                          fontSize: '14px',
                          fontWeight: '600',
                          textDecoration: 'none',
                        }}
                      >
                        SOC 2
                      </Link>
                      <Link
                        className="c-chip"
                        href="/compliance/iso-27001"
                        style={{
                          background: '#FFFFFF',
                          border: '1.5px solid #33589A',
                          color: '#33589A',
                          borderRadius: '10px',
                          padding: '9px 13px',
                          fontSize: '14px',
                          fontWeight: '600',
                          textDecoration: 'none',
                        }}
                      >
                        ISO 27001
                      </Link>
                    </div>
                  </div>
                </>
              )}
              {a1 && (
                <>
                  <div
                    className="c-rise"
                    style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
                  >
                    <p
                      style={{ margin: '0', fontSize: '17px', lineHeight: '1.6', color: '#14244A' }}
                    >
                      A breach, a ransomware incident, or an alert nobody could explain. We contain
                      it, find the root cause, and build the monitoring that would have caught it
                      earlier.
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      <Link
                        className="c-chip"
                        href="/cybersecurity/incident-response"
                        style={{
                          background: '#FFFFFF',
                          border: '1.5px solid #33589A',
                          color: '#33589A',
                          borderRadius: '10px',
                          padding: '9px 13px',
                          fontSize: '14px',
                          fontWeight: '600',
                          textDecoration: 'none',
                        }}
                      >
                        Incident response
                      </Link>
                      <Link
                        className="c-chip"
                        href="/cybersecurity/managed-soc"
                        style={{
                          background: '#FFFFFF',
                          border: '1.5px solid #33589A',
                          color: '#33589A',
                          borderRadius: '10px',
                          padding: '9px 13px',
                          fontSize: '14px',
                          fontWeight: '600',
                          textDecoration: 'none',
                        }}
                      >
                        Managed SOC
                      </Link>
                      <Link
                        className="c-chip"
                        href="/cybersecurity/endpoint-security"
                        style={{
                          background: '#FFFFFF',
                          border: '1.5px solid #33589A',
                          color: '#33589A',
                          borderRadius: '10px',
                          padding: '9px 13px',
                          fontSize: '14px',
                          fontWeight: '600',
                          textDecoration: 'none',
                        }}
                      >
                        Endpoint security
                      </Link>
                    </div>
                  </div>
                </>
              )}
              {a2 && (
                <>
                  <div
                    className="c-rise"
                    style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
                  >
                    <p
                      style={{ margin: '0', fontSize: '17px', lineHeight: '1.6', color: '#14244A' }}
                    >
                      We take organisations from no formal programme to a certificate or a clean
                      report, and stay through the audit.
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      <Link
                        className="c-chip"
                        href="/compliance/iso-27001"
                        style={{
                          background: '#FFFFFF',
                          border: '1.5px solid #33589A',
                          color: '#33589A',
                          borderRadius: '10px',
                          padding: '9px 13px',
                          fontSize: '14px',
                          fontWeight: '600',
                          textDecoration: 'none',
                        }}
                      >
                        ISO 27001
                      </Link>
                      <Link
                        className="c-chip"
                        href="/compliance/soc2"
                        style={{
                          background: '#FFFFFF',
                          border: '1.5px solid #33589A',
                          color: '#33589A',
                          borderRadius: '10px',
                          padding: '9px 13px',
                          fontSize: '14px',
                          fontWeight: '600',
                          textDecoration: 'none',
                        }}
                      >
                        SOC 2
                      </Link>
                      <Link
                        className="c-chip"
                        href="/compliance/pci-dss"
                        style={{
                          background: '#FFFFFF',
                          border: '1.5px solid #33589A',
                          color: '#33589A',
                          borderRadius: '10px',
                          padding: '9px 13px',
                          fontSize: '14px',
                          fontWeight: '600',
                          textDecoration: 'none',
                        }}
                      >
                        PCI DSS
                      </Link>
                    </div>
                  </div>
                </>
              )}
              {a3 && (
                <>
                  <div
                    className="c-rise"
                    style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
                  >
                    <p
                      style={{ margin: '0', fontSize: '17px', lineHeight: '1.6', color: '#14244A' }}
                    >
                      The team that ran IT at 40 people cannot run it at 200. We take over
                      operations so the internal team can go back to work that moves the business.
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      <Link
                        className="c-chip"
                        href="/it-managed-services/managed-it-services"
                        style={{
                          background: '#FFFFFF',
                          border: '1.5px solid #33589A',
                          color: '#33589A',
                          borderRadius: '10px',
                          padding: '9px 13px',
                          fontSize: '14px',
                          fontWeight: '600',
                          textDecoration: 'none',
                        }}
                      >
                        Managed IT services
                      </Link>
                      <Link
                        className="c-chip"
                        href="/it-managed-services/helpdesk-support"
                        style={{
                          background: '#FFFFFF',
                          border: '1.5px solid #33589A',
                          color: '#33589A',
                          borderRadius: '10px',
                          padding: '9px 13px',
                          fontSize: '14px',
                          fontWeight: '600',
                          textDecoration: 'none',
                        }}
                      >
                        Help desk and support
                      </Link>
                      <Link
                        className="c-chip"
                        href="/it-managed-services/cloud-optimization"
                        style={{
                          background: '#FFFFFF',
                          border: '1.5px solid #33589A',
                          color: '#33589A',
                          borderRadius: '10px',
                          padding: '9px 13px',
                          fontSize: '14px',
                          fontWeight: '600',
                          textDecoration: 'none',
                        }}
                      >
                        Cloud optimization
                      </Link>
                    </div>
                  </div>
                </>
              )}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '10px 18px',
                }}
              >
                <Link
                  className="c-btn"
                  href="/contact"
                  style={{
                    background: '#33589A',
                    color: '#FFFFFF',
                    fontWeight: '600',
                    fontSize: '16px',
                    padding: '15px 24px',
                    borderRadius: '999px',
                    textDecoration: 'none',
                  }}
                >
                  Book an assessment →
                </Link>
                <Link
                  href="#pathfinder"
                  style={{ fontSize: '15px', fontWeight: '600', color: '#33589A' }}
                >
                  Get my full starting point ↓
                </Link>
              </div>
            </div>
          </div>

          <div
            style={{
              flex: '1 1 440px',
              minWidth: '0',
              display: 'flex',
              justifyContent: 'center',
              padding: '0 clamp(0px, calc(60px - 4vw), 40px)',
            }}
          >
            <div
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '520px',
                aspectRatio: '1 / 1',
              }}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 520 520"
                style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
              >
                <g className="o-dots" fill="none" stroke="#9DB1DA" strokeWidth="2">
                  <circle
                    cx="260"
                    cy="260"
                    r="250"
                    strokeDasharray="3 14"
                    strokeLinecap="round"
                  ></circle>
                  <circle cx="260" cy="260" r="150" stroke="#C6D4EE"></circle>
                  <circle cx="260" cy="10" r="8" fill="#6F97DB" stroke="none"></circle>
                  <circle cx="510" cy="260" r="6" fill="#14244A" stroke="none"></circle>
                  <circle cx="44" cy="385" r="7" fill="#33589A" stroke="none"></circle>
                </g>
                <circle
                  cx="260"
                  cy="260"
                  r="218"
                  fill="none"
                  stroke="#33589A"
                  strokeWidth="2"
                ></circle>
              </svg>
              <div className="o-ring" style={{ position: 'absolute', inset: '0' }}>
                <span
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '8%',
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <span
                    className="o-rev"
                    style={{
                      display: 'block',
                      background: n0.bg,
                      color: n0.fg,
                      border: '2px solid #33589A',
                      borderRadius: '999px',
                      padding: 'clamp(7px, 2vw, 12px) clamp(10px, 3vw, 18px)',
                      fontFamily: MAN,
                      fontWeight: '800',
                      fontSize: 'clamp(12px, 3.2vw, 15px)',
                      whiteSpace: 'nowrap',
                      boxShadow: '6px 6px 0 #CFE0FB',
                      transition: 'background .4s, color .4s',
                    }}
                  >
                    Cybersecurity
                  </span>
                </span>
                <span
                  style={{
                    position: 'absolute',
                    left: '86.4%',
                    top: '71%',
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <span
                    className="o-rev"
                    style={{
                      display: 'block',
                      background: n1.bg,
                      color: n1.fg,
                      border: '2px solid #33589A',
                      borderRadius: '999px',
                      padding: 'clamp(7px, 2vw, 12px) clamp(10px, 3vw, 18px)',
                      fontFamily: MAN,
                      fontWeight: '800',
                      fontSize: 'clamp(12px, 3.2vw, 15px)',
                      whiteSpace: 'nowrap',
                      boxShadow: '6px 6px 0 #CFE0FB',
                      transition: 'background .4s, color .4s',
                    }}
                  >
                    Compliance
                  </span>
                </span>
                <span
                  style={{
                    position: 'absolute',
                    left: '13.6%',
                    top: '71%',
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <span
                    className="o-rev"
                    style={{
                      display: 'block',
                      background: n2.bg,
                      color: n2.fg,
                      border: '2px solid #33589A',
                      borderRadius: '999px',
                      padding: 'clamp(7px, 2vw, 12px) clamp(10px, 3vw, 18px)',
                      fontFamily: MAN,
                      fontWeight: '800',
                      fontSize: 'clamp(12px, 3.2vw, 15px)',
                      whiteSpace: 'nowrap',
                      boxShadow: '6px 6px 0 #CFE0FB',
                      transition: 'background .4s, color .4s',
                    }}
                  >
                    Managed IT
                  </span>
                </span>
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: '38%',
                  aspectRatio: '1 / 1',
                  transform: 'translate(-50%, -50%)',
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
                    opacity: '.22',
                    animation: 'c-ping 2.4s ease-out infinite',
                  }}
                ></span>
                <span
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    background: '#33589A',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '16px',
                    boxSizing: 'border-box',
                    fontFamily: MAN,
                    fontWeight: '800',
                    fontSize: 'clamp(15px, 1.5vw, 21px)',
                    lineHeight: '1.2',
                  }}
                >
                  One accountable team
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div
        aria-hidden="true"
        style={{
          background: '#33589A',
          padding: '20px 0',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'flex',
            width: 'max-content',
            animation: 'c-slide 26s linear infinite',
            fontFamily: MAN,
            fontWeight: '800',
            fontSize: '34px',
            color: '#FFFFFF',
            whiteSpace: 'nowrap',
            letterSpacing: '-0.02em',
          }}
        >
          <span style={{ paddingRight: '40px' }}>
            ISO 27001 ✦ SOC 2 ✦ PCI DSS ✦ HIPAA ✦ GDPR ✦ DPDP Act ✦ VAPT ✦ Managed SOC ✦ Incident
            response ✦ Managed IT ✦
          </span>
          <span style={{ paddingRight: '40px' }}>
            ISO 27001 ✦ SOC 2 ✦ PCI DSS ✦ HIPAA ✦ GDPR ✦ DPDP Act ✦ VAPT ✦ Managed SOC ✦ Incident
            response ✦ Managed IT ✦
          </span>
        </div>
      </div>

      <section
        id="pathfinder"
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '104px 24px 40px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '56px',
        }}
      >
        <div
          className="c-rev"
          style={{
            flex: '1 1 380px',
            minWidth: '0',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          <span
            style={{ fontSize: '14px', fontWeight: '600', color: '#33589A', letterSpacing: '.1em' }}
          >
            GUIDED PATH
          </span>
          <h2
            style={{
              margin: '0',
              fontFamily: MAN,
              fontWeight: '800',
              fontSize: 'clamp(34px, 4.4vw, 60px)',
              letterSpacing: '-0.035em',
              lineHeight: '1.02',
            }}
          >
            Not sure where to start?
          </h2>
          <p style={{ margin: '0', fontSize: '18px', lineHeight: '1.65', color: '#44537A' }}>
            Answer three quick questions and see the frameworks and services most companies in your
            position start with. Your answer from the top of the page is already filled in.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', paddingTop: '6px' }}>
            <Link
              className="c-bob"
              href="/compliance/iso-27001"
              style={{
                animationDelay: '0s',
                background: '#FFFFFF',
                border: '1.5px solid #33589A',
                color: '#33589A',
                borderRadius: '999px',
                padding: '9px 14px',
                fontSize: '13px',
                fontWeight: '600',
                textDecoration: 'none',
              }}
            >
              ISO 27001
            </Link>
            <Link
              className="c-bob"
              href="/compliance/soc2"
              style={{
                animationDelay: '.3s',
                background: '#FFFFFF',
                border: '1.5px solid #33589A',
                color: '#33589A',
                borderRadius: '999px',
                padding: '9px 14px',
                fontSize: '13px',
                fontWeight: '600',
                textDecoration: 'none',
              }}
            >
              SOC 2
            </Link>
            <Link
              className="c-bob"
              href="/compliance/pci-dss"
              style={{
                animationDelay: '.6s',
                background: '#FFFFFF',
                border: '1.5px solid #33589A',
                color: '#33589A',
                borderRadius: '999px',
                padding: '9px 14px',
                fontSize: '13px',
                fontWeight: '600',
                textDecoration: 'none',
              }}
            >
              PCI DSS
            </Link>
            <Link
              className="c-bob"
              href="/compliance/hipaa"
              style={{
                animationDelay: '.9s',
                background: '#FFFFFF',
                border: '1.5px solid #33589A',
                color: '#33589A',
                borderRadius: '999px',
                padding: '9px 14px',
                fontSize: '13px',
                fontWeight: '600',
                textDecoration: 'none',
              }}
            >
              HIPAA
            </Link>
            <Link
              className="c-bob"
              href="/compliance/gdpr"
              style={{
                animationDelay: '1.2s',
                background: '#FFFFFF',
                border: '1.5px solid #33589A',
                color: '#33589A',
                borderRadius: '999px',
                padding: '9px 14px',
                fontSize: '13px',
                fontWeight: '600',
                textDecoration: 'none',
              }}
            >
              GDPR
            </Link>
            <Link
              className="c-bob"
              href="/compliance/dpdp-act"
              style={{
                animationDelay: '1.5s',
                background: '#FFFFFF',
                border: '1.5px solid #33589A',
                color: '#33589A',
                borderRadius: '999px',
                padding: '9px 14px',
                fontSize: '13px',
                fontWeight: '600',
                textDecoration: 'none',
              }}
            >
              DPDP Act
            </Link>
          </div>
        </div>
        <div
          style={{
            flex: '1 1 540px',
            minWidth: '0',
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
              padding: '18px 26px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <span style={{ fontFamily: MAN, fontWeight: '800', fontSize: '20px' }}>
                Find your starting point
              </span>
              <span style={{ fontSize: '14px', fontWeight: '600' }}>{stepLabel}</span>
            </div>
            <div aria-hidden="true" style={{ display: 'flex', gap: '6px' }}>
              <span
                style={{
                  flex: '1',
                  height: '6px',
                  borderRadius: '999px',
                  background: sg0,
                  transition: 'background .4s',
                }}
              ></span>
              <span
                style={{
                  flex: '1',
                  height: '6px',
                  borderRadius: '999px',
                  background: sg1,
                  transition: 'background .4s',
                }}
              ></span>
              <span
                style={{
                  flex: '1',
                  height: '6px',
                  borderRadius: '999px',
                  background: sg2,
                  transition: 'background .4s',
                }}
              ></span>
            </div>
          </div>
          <div
            style={{
              padding: '24px 26px 26px',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <span
                style={{
                  fontFamily: MAN,
                  fontWeight: '800',
                  fontSize: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <span
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    background: d0.bg,
                    color: d0.fg,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '13px',
                    transition: 'background .3s',
                  }}
                >
                  {d0.mark}
                </span>
                Who are you?
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {who.map((o, i) => (
                  <React.Fragment key={i}>
                    <button
                      className="c-chip"
                      onClick={o.pick}
                      aria-pressed={o.on}
                      style={{
                        minHeight: '44px',
                        padding: '0 16px',
                        borderRadius: '999px',
                        border: `1.5px solid ${o.line}`,
                        background: o.bg,
                        color: o.fg,
                        fontWeight: 600,
                        fontSize: '14px',
                        fontFamily: 'inherit',
                        cursor: 'pointer',
                      }}
                    >
                      {o.label}
                    </button>
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <span
                style={{
                  fontFamily: MAN,
                  fontWeight: '800',
                  fontSize: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <span
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    background: d1.bg,
                    color: d1.fg,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '13px',
                    transition: 'background .3s',
                  }}
                >
                  {d1.mark}
                </span>
                What triggered this?
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {trig.map((o, i) => (
                  <React.Fragment key={i}>
                    <button
                      className="c-chip"
                      onClick={o.pick}
                      aria-pressed={o.on}
                      style={{
                        minHeight: '44px',
                        padding: '0 16px',
                        borderRadius: '999px',
                        border: `1.5px solid ${o.line}`,
                        background: o.bg,
                        color: o.fg,
                        fontWeight: 600,
                        fontSize: '14px',
                        fontFamily: 'inherit',
                        cursor: 'pointer',
                      }}
                    >
                      {o.label}
                    </button>
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <span
                style={{
                  fontFamily: MAN,
                  fontWeight: '800',
                  fontSize: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <span
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    background: d2.bg,
                    color: d2.fg,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '13px',
                    transition: 'background .3s',
                  }}
                >
                  {d2.mark}
                </span>
                How soon do you need it?
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {when.map((o, i) => (
                  <React.Fragment key={i}>
                    <button
                      className="c-chip"
                      onClick={o.pick}
                      aria-pressed={o.on}
                      style={{
                        minHeight: '44px',
                        padding: '0 16px',
                        borderRadius: '999px',
                        border: `1.5px solid ${o.line}`,
                        background: o.bg,
                        color: o.fg,
                        fontWeight: 600,
                        fontSize: '14px',
                        fontFamily: 'inherit',
                        cursor: 'pointer',
                      }}
                    >
                      {o.label}
                    </button>
                  </React.Fragment>
                ))}
              </div>
            </div>
            {empty && (
              <>
                <div
                  style={{
                    background: '#F5F8FD',
                    borderRadius: '18px',
                    padding: '20px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: '20px',
                  }}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 420 420"
                    style={{ width: '150px', height: '150px', flex: 'none' }}
                  >
                    <g fill="none" stroke="#B9CBEA" strokeWidth="3">
                      <circle cx="210" cy="210" r="60"></circle>
                      <circle cx="210" cy="210" r="125"></circle>
                      <circle cx="210" cy="210" r="190"></circle>
                    </g>
                    <g className="c-spin">
                      <path
                        d="M210 210 L210 20 A190 190 0 0 1 344 76 Z"
                        fill="#33589A"
                        opacity=".16"
                      ></path>
                      <line
                        x1="210"
                        y1="210"
                        x2="210"
                        y2="20"
                        stroke="#33589A"
                        strokeWidth="4"
                      ></line>
                    </g>
                    <circle className="c-blip" cx="300" cy="130" r="10" fill="#33589A"></circle>
                    <circle
                      className="c-blip"
                      cx="120"
                      cy="270"
                      r="10"
                      fill="#6F97DB"
                      style={{ animationDelay: '1.1s' }}
                    ></circle>
                    <circle cx="210" cy="210" r="9" fill="#33589A"></circle>
                  </svg>
                  <div
                    style={{
                      flex: '1 1 200px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px',
                    }}
                  >
                    <span style={{ fontFamily: MAN, fontWeight: '800', fontSize: '20px' }}>
                      Your starting point appears here
                    </span>
                    <span style={{ fontSize: '15px', lineHeight: '1.55', color: '#44537A' }}>
                      Tap an answer above. It updates as you go.
                    </span>
                  </div>
                </div>
              </>
            )}
            {flipA && (
              <>
                <div
                  className="c-rise"
                  style={{
                    background: '#33589A',
                    color: '#FFFFFF',
                    borderRadius: '18px',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      gap: '8px',
                      fontSize: '13px',
                      fontWeight: '600',
                      letterSpacing: '.08em',
                    }}
                  >
                    <span>YOUR LIKELY STARTING POINT</span>
                    <span style={{ color: '#D6E0F3' }}>{summary}</span>
                  </div>
                  <p
                    style={{
                      margin: '0',
                      fontFamily: MAN,
                      fontWeight: '800',
                      fontSize: '20px',
                      lineHeight: '1.35',
                    }}
                  >
                    {first}
                  </p>
                  <p
                    style={{ margin: '0', fontSize: '15px', lineHeight: '1.55', color: '#E6EEFB' }}
                  >
                    {note}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {picks.map((p, i) => (
                      <React.Fragment key={i}>
                        <Link
                          className="c-chip"
                          href={hrefFor(p.label)}
                          style={{
                            background: p.bg,
                            color: p.fg,
                            border: '1.5px solid #FFFFFF',
                            borderRadius: '10px',
                            padding: '10px 14px',
                            fontSize: '14px',
                            fontWeight: '600',
                            textDecoration: 'none',
                          }}
                        >
                          {p.label}
                        </Link>
                      </React.Fragment>
                    ))}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: '8px 18px',
                    }}
                  >
                    <Link
                      className="c-btn"
                      href="/contact"
                      style={{
                        background: '#FFFFFF',
                        color: '#14244A',
                        fontWeight: '600',
                        fontSize: '15px',
                        padding: '14px 22px',
                        borderRadius: '12px',
                        textDecoration: 'none',
                      }}
                    >
                      Book an assessment for this →
                    </Link>
                    <button
                      onClick={reset}
                      style={{
                        minHeight: '44px',
                        background: 'none',
                        border: '0',
                        padding: '0 4px',
                        color: '#FFFFFF',
                        fontWeight: 600,
                        fontSize: '14px',
                        fontFamily: 'inherit',
                        textDecoration: 'underline',
                        cursor: 'pointer',
                      }}
                    >
                      Start over
                    </button>
                  </div>
                </div>
              </>
            )}
            {flipB && (
              <>
                <div
                  className="c-rise"
                  style={{
                    background: '#33589A',
                    color: '#FFFFFF',
                    borderRadius: '18px',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      gap: '8px',
                      fontSize: '13px',
                      fontWeight: '600',
                      letterSpacing: '.08em',
                    }}
                  >
                    <span>YOUR LIKELY STARTING POINT</span>
                    <span style={{ color: '#D6E0F3' }}>{summary}</span>
                  </div>
                  <p
                    style={{
                      margin: '0',
                      fontFamily: MAN,
                      fontWeight: '800',
                      fontSize: '20px',
                      lineHeight: '1.35',
                    }}
                  >
                    {first}
                  </p>
                  <p
                    style={{ margin: '0', fontSize: '15px', lineHeight: '1.55', color: '#E6EEFB' }}
                  >
                    {note}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {picks.map((p, i) => (
                      <React.Fragment key={i}>
                        <Link
                          className="c-chip"
                          href={hrefFor(p.label)}
                          style={{
                            background: p.bg,
                            color: p.fg,
                            border: '1.5px solid #FFFFFF',
                            borderRadius: '10px',
                            padding: '10px 14px',
                            fontSize: '14px',
                            fontWeight: '600',
                            textDecoration: 'none',
                          }}
                        >
                          {p.label}
                        </Link>
                      </React.Fragment>
                    ))}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: '8px 18px',
                    }}
                  >
                    <Link
                      className="c-btn"
                      href="/contact"
                      style={{
                        background: '#FFFFFF',
                        color: '#14244A',
                        fontWeight: '600',
                        fontSize: '15px',
                        padding: '14px 22px',
                        borderRadius: '12px',
                        textDecoration: 'none',
                      }}
                    >
                      Book an assessment for this →
                    </Link>
                    <button
                      onClick={reset}
                      style={{
                        minHeight: '44px',
                        background: 'none',
                        border: '0',
                        padding: '0 4px',
                        color: '#FFFFFF',
                        fontWeight: 600,
                        fontSize: '14px',
                        fontFamily: 'inherit',
                        textDecoration: 'underline',
                        cursor: 'pointer',
                      }}
                    >
                      Start over
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
