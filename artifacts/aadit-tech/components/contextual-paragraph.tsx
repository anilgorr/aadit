import { Fragment } from "react"
import Link from "next/link"
import type { LinkPart } from "@/lib/contextual-links"

/** A single running-text paragraph with inline internal links (body links, not a widget). */
export function ContextualParagraph({ parts, className }: { parts: LinkPart[]; className?: string }) {
  return (
    <p className={className}>
      {parts.map((part, i) =>
        typeof part === "string" ? (
          <Fragment key={i}>{part}</Fragment>
        ) : (
          <Link key={i} href={part.href} className="font-medium text-primary underline underline-offset-4">
            {part.text}
          </Link>
        ),
      )}
    </p>
  )
}
