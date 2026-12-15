'use client'

import React, { useEffect, useRef, useState } from 'react'

const MAN = 'var(--font-manrope), sans-serif'

/** Stats band. Server-renders the real figures; counts up once when scrolled into view. */
export function HomeStats() {
  const ref = useRef<HTMLElement>(null)
  const [e, setE] = useState(1)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        const tick = (now: number) => {
          const p = Math.min((now - t0) / 1400, 1)
          setE(1 - Math.pow(1 - p, 3))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.3 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])
  const n50 = Math.round(50 * e),
    n2017 = Math.round(1990 + 27 * e)
  return (
    <section ref={ref} style={{ maxWidth: '1200px', margin: '0 auto', padding: '56px 24px 0' }}>
      <div
        className="c-rev"
        style={{
          background: '#33589A',
          color: '#FFFFFF',
          borderRadius: '32px',
          padding: '52px 48px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '32px',
        }}
      >
        <div>
          <div
            style={{
              fontFamily: MAN,
              fontWeight: '800',
              fontSize: 'clamp(48px, 5.4vw, 80px)',
              letterSpacing: '-0.04em',
              lineHeight: '1',
            }}
          >
            {n2017}
          </div>
          <div style={{ marginTop: '8px', fontSize: '16px', color: '#E6EEFB' }}>
            Founded in Bengaluru
          </div>
        </div>
        <div>
          <div
            style={{
              fontFamily: MAN,
              fontWeight: '800',
              fontSize: 'clamp(48px, 5.4vw, 80px)',
              letterSpacing: '-0.04em',
              lineHeight: '1',
            }}
          >
            {n50}+
          </div>
          <div style={{ marginTop: '8px', fontSize: '16px', color: '#E6EEFB' }}>
            Organisations protected
          </div>
        </div>
        <div>
          <div
            style={{
              fontFamily: MAN,
              fontWeight: '800',
              fontSize: 'clamp(48px, 5.4vw, 80px)',
              letterSpacing: '-0.04em',
              lineHeight: '1',
            }}
          >
            3
          </div>
          <div style={{ marginTop: '8px', fontSize: '16px', color: '#E6EEFB' }}>
            Countries: India, the US and the UAE
          </div>
        </div>
        <div>
          <div
            style={{
              fontFamily: MAN,
              fontWeight: '800',
              fontSize: 'clamp(48px, 5.4vw, 80px)',
              letterSpacing: '-0.04em',
              lineHeight: '1',
            }}
          >
            24/7
          </div>
          <div style={{ marginTop: '8px', fontSize: '16px', color: '#E6EEFB' }}>
            Monitoring by our own analysts
          </div>
        </div>
      </div>
    </section>
  )
}

/** "How an engagement starts": the four steps light up in turn. */
export function HomeSteps() {
  const [st, setSt] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => setSt((v) => (v + 1) % 4), 2600)
    return () => clearInterval(timer)
  }, [])
  const sc = (i: number) =>
    st === i
      ? { bg: '#33589A', fg: '#FFFFFF', sub: '#FFFFFF', num: '#FFFFFF', tf: 'translateY(-8px)' }
      : { bg: '#FFFFFF', fg: '#14244A', sub: '#44537A', num: '#33589A', tf: 'none' }
  const c0 = sc(0),
    c1 = sc(1),
    c2 = sc(2),
    c3 = sc(3)
  const stepW = (st + 1) * 25 + '%'
  return (
    <section
      id="steps"
      aria-labelledby="homepage-steps"
      style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '48px 24px 96px',
        display: 'flex',
        flexDirection: 'column',
        gap: '32px',
      }}
    >
      <h2
        id="homepage-steps"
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
        How an engagement starts
      </h2>
      <div
        aria-hidden="true"
        style={{
          position: 'relative',
          height: '6px',
          background: '#E1E8F5',
          borderRadius: '999px',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '0',
            top: '0',
            bottom: '0',
            width: stepW,
            background: '#33589A',
            borderRadius: '999px',
            transition: 'width .8s cubic-bezier(.22,1,.36,1)',
          }}
        ></div>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '16px',
        }}
      >
        <div
          style={{
            background: c0.bg,
            color: c0.fg,
            border: '1px solid #D3DDF0',
            borderRadius: '22px',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            transform: c0.tf,
            transition: 'background .5s, color .5s, transform .5s',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
              color: c0.num,
              transition: 'color .5s',
            }}
          >
            <span style={{ fontFamily: MAN, fontWeight: '800', fontSize: '56px', lineHeight: '1' }}>
              1
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 80 64"
              style={{ width: '80px', height: '64px', flex: 'none' }}
            >
              <path
                d="M12 6h56a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8H34L20 58V44h-8a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinejoin="round"
              ></path>
              <circle
                cx="26"
                cy="25"
                r="4"
                fill="currentColor"
                style={{ animation: 'c-tick 1.8s infinite' }}
              ></circle>
              <circle
                cx="40"
                cy="25"
                r="4"
                fill="currentColor"
                style={{ animation: 'c-tick 1.8s .3s infinite' }}
              ></circle>
              <circle
                cx="54"
                cy="25"
                r="4"
                fill="currentColor"
                style={{ animation: 'c-tick 1.8s .6s infinite' }}
              ></circle>
            </svg>
          </div>
          <span style={{ fontFamily: MAN, fontWeight: '800', fontSize: '22px' }}>Conversation</span>
          <p
            style={{
              margin: '0',
              fontSize: '16px',
              lineHeight: '1.55',
              color: c0.sub,
              transition: 'color .5s',
            }}
          >
            A conversation about what triggered this — a customer requirement, an incident, a
            deadline, or growth.
          </p>
        </div>
        <div
          style={{
            background: c1.bg,
            color: c1.fg,
            border: '1px solid #D3DDF0',
            borderRadius: '22px',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            transform: c1.tf,
            transition: 'background .5s, color .5s, transform .5s',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
              color: c1.num,
              transition: 'color .5s',
            }}
          >
            <span style={{ fontFamily: MAN, fontWeight: '800', fontSize: '56px', lineHeight: '1' }}>
              2
            </span>
            <div
              aria-hidden="true"
              style={{
                height: '64px',
                display: 'flex',
                alignItems: 'flex-end',
                gap: '6px',
                flex: 'none',
              }}
            >
              <span
                style={{
                  width: '9px',
                  height: '64px',
                  borderRadius: '4px',
                  background: 'currentColor',
                  transformOrigin: 'bottom',
                  animation: 'c-eq .9s ease-in-out infinite alternate',
                }}
              ></span>
              <span
                style={{
                  width: '9px',
                  height: '64px',
                  borderRadius: '4px',
                  background: 'currentColor',
                  transformOrigin: 'bottom',
                  animation: 'c-eq 1.2s ease-in-out .15s infinite alternate',
                }}
              ></span>
              <span
                style={{
                  width: '9px',
                  height: '64px',
                  borderRadius: '4px',
                  background: 'currentColor',
                  transformOrigin: 'bottom',
                  animation: 'c-eq .8s ease-in-out .3s infinite alternate',
                }}
              ></span>
              <span
                style={{
                  width: '9px',
                  height: '64px',
                  borderRadius: '4px',
                  background: 'currentColor',
                  transformOrigin: 'bottom',
                  animation: 'c-eq 1.1s ease-in-out .45s infinite alternate',
                }}
              ></span>
              <span
                style={{
                  width: '9px',
                  height: '64px',
                  borderRadius: '4px',
                  background: 'currentColor',
                  transformOrigin: 'bottom',
                  animation: 'c-eq 1s ease-in-out .6s infinite alternate',
                }}
              ></span>
            </div>
          </div>
          <span style={{ fontFamily: MAN, fontWeight: '800', fontSize: '22px' }}>Assessment</span>
          <p
            style={{
              margin: '0',
              fontSize: '16px',
              lineHeight: '1.55',
              color: c1.sub,
              transition: 'color .5s',
            }}
          >
            An assessment that tells you where you actually stand, not where a brochure says you
            should be.
          </p>
        </div>
        <div
          style={{
            background: c2.bg,
            color: c2.fg,
            border: '1px solid #D3DDF0',
            borderRadius: '22px',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            transform: c2.tf,
            transition: 'background .5s, color .5s, transform .5s',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
              color: c2.num,
              transition: 'color .5s',
            }}
          >
            <span style={{ fontFamily: MAN, fontWeight: '800', fontSize: '56px', lineHeight: '1' }}>
              3
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 56 64"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              style={{ width: '56px', height: '64px', flex: 'none' }}
            >
              <rect x="6" y="4" width="44" height="56" rx="7"></rect>
              <line
                x1="16"
                y1="20"
                x2="40"
                y2="20"
                style={{ animation: 'c-tick 4.5s infinite' }}
              ></line>
              <line
                x1="16"
                y1="32"
                x2="40"
                y2="32"
                style={{ animation: 'c-tick 4.5s .9s infinite' }}
              ></line>
              <line
                x1="16"
                y1="44"
                x2="30"
                y2="44"
                style={{ animation: 'c-tick 4.5s 1.8s infinite' }}
              ></line>
            </svg>
          </div>
          <span style={{ fontFamily: MAN, fontWeight: '800', fontSize: '22px' }}>
            Scoped proposal
          </span>
          <p
            style={{
              margin: '0',
              fontSize: '16px',
              lineHeight: '1.55',
              color: c2.sub,
              transition: 'color .5s',
            }}
          >
            A scoped proposal with what is included, what it costs, and how long it takes.
          </p>
        </div>
        <div
          style={{
            background: c3.bg,
            color: c3.fg,
            border: '1px solid #D3DDF0',
            borderRadius: '22px',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            transform: c3.tf,
            transition: 'background .5s, color .5s, transform .5s',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
              color: c3.num,
              transition: 'color .5s',
            }}
          >
            <span style={{ fontFamily: MAN, fontWeight: '800', fontSize: '56px', lineHeight: '1' }}>
              4
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 96 64"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ width: '96px', height: '64px', flex: 'none' }}
            >
              <line x1="2" y1="60" x2="94" y2="60" opacity=".35"></line>
              <polyline
                points="2,48 22,44 34,30 48,38 62,18 76,24 94,6"
                pathLength="520"
                strokeDasharray="520"
                style={{ animation: 'c-draw 2.8s linear infinite' }}
              ></polyline>
            </svg>
          </div>
          <span style={{ fontFamily: MAN, fontWeight: '800', fontSize: '22px' }}>Delivery</span>
          <p
            style={{
              margin: '0',
              fontSize: '16px',
              lineHeight: '1.55',
              color: c3.sub,
              transition: 'color .5s',
            }}
          >
            Delivery, with a named point of contact and reporting you can take to your board.
          </p>
        </div>
      </div>
    </section>
  )
}
