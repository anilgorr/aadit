import Link from 'next/link'
import { formatDate } from '@/lib/blog'
import type { Post } from '@/.velite'

const MAN = 'var(--font-manrope), inherit'

/** Article card. Self-contained (no page-level CSS needed) because author pages use it too. */
export function BlogCard({
  post,
  titleAs: TitleTag = 'h3',
  featured = false,
}: {
  post: Post
  titleAs?: 'h2' | 'h3'
  featured?: boolean
}) {
  const minutes = Math.max(1, Math.ceil(post.metadata.readingTime))
  const dark = featured
  return (
    <Link
      href={post.permalink}
      className={`group flex h-full flex-col gap-4 rounded-[22px] border p-7 no-underline transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-[#33589A] hover:shadow-[0_22px_44px_-24px_#33589A] ${
        dark
          ? 'border-[#33589A] bg-[#33589A] text-white shadow-[12px_12px_0_#CFE0FB]'
          : 'border-[#D3DDF0] bg-white text-[#14244A]'
      }`}
    >
      {post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {post.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${dark ? 'bg-white text-[#14244A]' : 'bg-[#EEF3FB] text-[#33589A]'}`}
            >
              {tag}
            </span>
          ))}
        </div>
      )}
      <TitleTag
        className="m-0 leading-tight font-extrabold tracking-tight"
        style={{ fontFamily: MAN, fontSize: featured ? 'clamp(26px, 3vw, 40px)' : '21px' }}
      >
        {post.title}
      </TitleTag>
      <p
        className={`m-0 flex-1 leading-relaxed ${featured ? 'text-base' : 'line-clamp-3 text-sm'} ${dark ? 'text-[#E6EEFB]' : 'text-[#44537A]'}`}
      >
        {post.description}
      </p>
      <div
        className={`mt-auto flex flex-wrap items-center justify-between gap-3 text-xs font-medium ${dark ? 'text-[#E6EEFB]' : 'text-[#44537A]'}`}
      >
        <span>
          {formatDate(post.publishedAt)} · {minutes} min read
        </span>
        <span
          className={`text-sm font-semibold transition-transform duration-300 group-hover:translate-x-1 ${dark ? 'text-white' : 'text-[#33589A]'}`}
          aria-hidden="true"
        >
          Read →
        </span>
      </div>
    </Link>
  )
}
