import React from "react"
import Link from "next/link"
import Image from "next/image"
import { Linkedin } from "lucide-react"

const COLUMNS: { heading: string; links: { label: string; href: string }[] }[] = [
  {
    heading: "Cybersecurity",
    links: [
      { label: "Managed SOC Services", href: "/cybersecurity/managed-soc" },
      { label: "SOC as a Service", href: "/cybersecurity/soc-as-a-service" },
      { label: "VAPT Services", href: "/cybersecurity/vapt" },
      { label: "Endpoint Security", href: "/cybersecurity/endpoint-security" },
      { label: "Firewall & Network Security", href: "/cybersecurity/firewall-network-security" },
      { label: "Email Security", href: "/cybersecurity/email-security" },
      { label: "Cybersecurity Consulting", href: "/cybersecurity/consulting" },
    ],
  },
  {
    heading: "Compliance & Audits",
    links: [
      { label: "ISO 27001", href: "/compliance/iso-27001" },
      { label: "ISO 42001 (AI)", href: "/compliance/iso-42001" },
      { label: "ISO 9001", href: "/compliance/iso-9001" },
      { label: "SOC 2", href: "/compliance/soc2" },
      { label: "HIPAA", href: "/compliance/hipaa" },
      { label: "GDPR", href: "/compliance/gdpr" },
      { label: "PCI DSS", href: "/compliance/pci-dss" },
    ],
  },
  {
    heading: "IT Managed Services",
    links: [
      { label: "Managed IT Services", href: "/it-managed-services/managed-it-services" },
      { label: "Help Desk & Support", href: "/it-managed-services/helpdesk-support" },
      { label: "Cloud Infrastructure", href: "/it-managed-services/cloud-infrastructure" },
      { label: "Cloud Migration", href: "/it-managed-services/cloud-migration" },
      { label: "Cloud Optimization", href: "/it-managed-services/cloud-optimization" },
      { label: "Backup & Disaster Recovery", href: "/it-managed-services/backup-disaster-recovery" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Glossary", href: "/glossary" },
      { label: "Whitepapers", href: "/whitepapers" },
        { label: "Case Studies", href: "/case-studies" },
    ],
  },
  {
    heading: "Industries",
    links: [
      { label: "Startups & Scaleups", href: "/industries/startups" },
      { label: "Healthcare & Life Sciences", href: "/industries/healthcare" },
      { label: "E-commerce & Fintech", href: "/industries/ecommerce-fintech" },
      { label: "BFSI", href: "/industries/bfsi" },
      { label: "SaaS & Technology", href: "/industries/saas-technology" },
      { label: "Mid-sized Businesses", href: "/industries/mid-sized-businesses" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Certifications", href: "/certifications" },
        { label: "Our Team", href: "/team" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
]

/** `variant="light"` is the logo-blue-on-white footer used under the homepage. */
export function Footer({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const year = new Date().getFullYear()
  const light = variant === "light"

  return (
    <footer className={light ? "relative overflow-hidden border-t border-[#D3DDF0] bg-[#F5F8FD] text-[#14244A]" : "relative overflow-hidden bg-midnight text-midnight-foreground"}>
      {!light && <div className="grid-lines mask-radial pointer-events-none absolute inset-0 opacity-60" />}
      {!light && (
        <div
          className="glow-blob absolute -left-20 top-0 h-64 w-64 opacity-25"
          style={{ background: "oklch(0.53 0.22 262)" }}
        />
      )}

      <div className="container relative mx-auto max-w-7xl px-4 py-16 md:px-6">
        {/* Main footer body: brand left, nav columns right */}
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-8">

          {/* Brand column */}
          <div className="shrink-0 lg:w-56">
            <Link href="/" className="mb-5 inline-flex items-center">
              <Image
                src={light ? "/logo.png" : "/logo-white.png"}
                alt="Aadit Technologies"
                width={light ? 200 : 222}
                height={light ? 89 : 90}
                className="h-9 w-auto"
              />
            </Link>
            <p className={light ? "text-sm leading-relaxed text-[#44537A]" : "text-sm leading-relaxed text-white/75"}>
              The security partner you trust before regulators knock. Cybersecurity, compliance &amp;
              managed IT for the modern enterprise.
            </p>
            <div className="mt-6 flex gap-3">
              <Link
                href="https://www.linkedin.com/company/aadit-technologies/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aadit Technologies on LinkedIn"
                className={light ? "flex h-10 w-10 items-center justify-center rounded-lg border border-[#9DB1DA] bg-white text-[#33589A] transition-colors hover:border-[#33589A] hover:bg-[#33589A] hover:text-white" : "flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-primary/50 hover:bg-primary/20 hover:text-white"}
              >
                <Linkedin className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Nav columns — all 6 in one row on desktop */}
          <div className="grid flex-1 grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
            {COLUMNS.map((col) => (
              <div key={col.heading}>
                <h2 className={light ? "mb-4 text-sm font-semibold text-[#14244A]" : "mb-4 text-sm font-semibold text-white"}>{col.heading}</h2>
                <ul className={light ? "flex flex-col gap-1 text-sm text-[#44537A]" : "flex flex-col gap-1 text-sm text-white/70"}>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className={light ? "inline-block py-1 transition-colors hover:text-[#33589A]" : "inline-block py-1 transition-colors hover:text-primary"}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom bar */}
        <div className={light ? "mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#D3DDF0] pt-8 text-sm text-[#44537A] md:flex-row" : "mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/70 md:flex-row"}>
          <p>
            © {year} Aadit Technologies Pvt. Ltd. · CIN: U72900KA2017PTC099151 · All
            rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <span className={light ? "inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-600" : "inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-400"} />
            Systems operational · Bangalore, India
          </p>
        </div>
      </div>
    </footer>
  )
}
