import type { Post } from '@/.velite'

export function TableOfContents({ toc }: { toc: Post['toc'] }) {
  if (!toc || toc.length < 3) return null

  return (
    <nav
      aria-label="Table of contents"
      style={{
        background: '#FFFFFF',
        border: '2px solid #33589A',
        borderRadius: '22px',
        padding: '22px',
        boxShadow: '10px 10px 0 #CFE0FB',
        maxHeight: 'calc(100vh - 140px)',
        overflowY: 'auto',
      }}
    >
      <p
        style={{
          margin: '0 0 12px',
          fontSize: '13px',
          fontWeight: 600,
          color: '#33589A',
          letterSpacing: '.1em',
          textTransform: 'uppercase',
        }}
      >
        On this page
      </p>
      <ul
        style={{
          listStyle: 'none',
          margin: 0,
          padding: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          fontSize: '14px',
          lineHeight: 1.45,
        }}
      >
        {toc.map((item) => (
          <li key={item.url}>
            <a href={item.url} style={{ fontWeight: 600 }}>
              {item.title}
            </a>
            {item.items && item.items.length > 0 && (
              <ul
                style={{
                  listStyle: 'none',
                  margin: '8px 0 0',
                  padding: '0 0 0 14px',
                  borderLeft: '2px solid #D3DDF0',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                {item.items.map((sub) => (
                  <li key={sub.url}>
                    <a href={sub.url}>{sub.title}</a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
