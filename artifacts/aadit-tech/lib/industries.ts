export interface IndustryConcern {
  title: string
  description: string
}

export interface IndustryLink {
  label: string
  href: string
}

export interface Industry {
  slug: string
  title: string
  metaDescription: string
  tagline: string
  /** How the sector reads mid-sentence, where lower-casing the title would look wrong. */
  audience?: string
  intro: string[]
  concerns: IndustryConcern[]
  relatedLinks: IndustryLink[]
}

export const INDUSTRIES: Industry[] = [
  {
    slug: "startups",
    title: "Startups & Scaleups",
    audience: "startups and scaleups",
    metaDescription:
      "Security and compliance built for startups — pass enterprise security reviews, achieve SOC 2 and ISO 27001, and win customer trust without slowing down.",
    tagline: "Move fast without breaking trust.",
    intro: [
      "For fast-growing startups, security is no longer a back-office concern — it is a prerequisite for closing enterprise deals, raising capital, and entering regulated markets. Yet most early-stage teams have no dedicated security staff and limited time to spend on frameworks and audits.",
      "We help startups put right-sized security and compliance in place: enough to satisfy customers, investors, and regulators, without the overhead of a large internal team. From your first SOC 2 report to continuous monitoring, we act as your security function so you can stay focused on product and growth.",
    ],
    concerns: [
      {
        title: "Passing enterprise security reviews",
        description:
          "Enterprise buyers send lengthy vendor questionnaires before they sign. We help you answer them credibly and put the controls behind those answers in place.",
      },
      {
        title: "SOC 2 & ISO 27001 to close deals",
        description:
          "Achieve the certifications procurement teams ask for, with a pragmatic path from readiness assessment to audit-ready evidence.",
      },
      {
        title: "Secure-by-design product & cloud",
        description:
          "Catch misconfigurations and insecure defaults early with cloud security reviews and guidance on a secure development lifecycle.",
      },
      {
        title: "Investor & acquisition due diligence",
        description:
          "Demonstrate a mature security posture with independent vulnerability assessments and penetration tests when it matters most.",
      },
      {
        title: "Security without a dedicated team",
        description:
          "Get 24/7 monitoring and expert response through managed services, without hiring and retaining a full in-house security team.",
      },
    ],
    relatedLinks: [
      { label: "What is SOC 2?", href: "/glossary/soc-2" },
      { label: "What is ISO 27001?", href: "/glossary/iso-27001" },
      { label: "What is VAPT?", href: "/glossary/vapt" },
      { label: "Compliance & Audits", href: "/compliance" },
      { label: "Cybersecurity Services", href: "/cybersecurity" },
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare & Life Sciences",
    audience: "healthcare and life sciences organisations",
    metaDescription: "Security and compliance for healthcare and life sciences — HIPAA, ISO 27001 and continuous monitoring of the systems that hold patient data.",
    tagline: "Protect patient data without disrupting care.",
    intro: [
      "Healthcare and life sciences organisations handle some of the most sensitive data that exists — patient health records, diagnostic results and research data. They also depend on clinical and laboratory systems that cannot simply be switched off for maintenance, which makes security work harder to schedule and easier to postpone.",
      "We combine audit-ready compliance with continuous threat detection and response, planned around the systems that support care. The aim is security that satisfies customers and regulators and keeps attackers out, without disrupting critical operations."
    ],
    concerns: [
      {
        title: "Protecting patient data (HIPAA / PHI)",
        description: "Safeguard protected health information with the administrative, physical, and technical controls HIPAA requires, and be ready to respond to breaches."
      },
      {
        title: "Personal data under the DPDP Act",
        description: "Map the patient and employee data you hold, and put consent, notice and breach-response processes in place before enforcement."
      },
      {
        title: "ISO 27001 & audit readiness",
        description: "Implement a certified information security management system and stay continuously prepared for internal and external audits."
      },
      {
        title: "Continuous monitoring of clinical systems",
        description: "Detect and contain threats around the clock with SOC and SIEM-driven monitoring tuned to the systems that hold patient data."
      },
      {
        title: "Recovery for systems that support care",
        description: "Agree which applications must return first, test restoration, and keep supplier and administrative access available when an incident occurs."
      }
    ],
    relatedLinks: [
      {
        label: "What is HIPAA?",
        href: "/glossary/hipaa"
      },
      {
        label: "What is ISO 27001?",
        href: "/glossary/iso-27001"
      },
      {
        label: "HIPAA Compliance",
        href: "/compliance/hipaa"
      },
      {
        label: "Managed SOC Services",
        href: "/cybersecurity/managed-soc"
      },
      {
        label: "Backup & Disaster Recovery",
        href: "/it-managed-services/backup-disaster-recovery"
      }
    ]
  },
  {
    slug: "ecommerce-fintech",
    title: "E-commerce & Fintech",
    audience: "e-commerce and fintech companies",
    metaDescription:
      "Security and compliance for e-commerce and fintech — PCI DSS, GDPR, fraud prevention, application security testing, and resilient cloud infrastructure.",
    tagline: "Secure every transaction, at any scale.",
    intro: [
      "E-commerce and fintech platforms process payments and personal data at high volume, often across web and mobile apps and third-party APIs. That combination makes them attractive targets for fraud and attack, while regulators and payment networks demand strict data protection.",
      "We help these businesses secure the full customer journey — from checkout to back-end infrastructure — with payment-grade compliance, proactive application testing, and monitoring that scales with traffic spikes and rapid growth.",
    ],
    concerns: [
      {
        title: "Securing online payments (PCI DSS)",
        description:
          "Meet Payment Card Industry requirements across your checkout, storage, and processing to protect cardholder data.",
      },
      {
        title: "Protecting customer data & privacy",
        description:
          "Handle personal data lawfully under GDPR and India's DPDP Act, with the right consent, protection, and breach-response controls.",
      },
      {
        title: "Preventing fraud & account takeover",
        description:
          "Detect anomalous activity and respond quickly with SOC and SIEM-driven monitoring built for high-transaction environments.",
      },
      {
        title: "Application & API security testing",
        description:
          "Find and fix vulnerabilities in web, mobile, and API surfaces through regular vulnerability assessment and penetration testing.",
      },
      {
        title: "Resilient, scalable cloud infrastructure",
        description:
          "Keep high-traffic platforms secure and available with managed cloud operations, backup, and disaster recovery.",
      },
    ],
    relatedLinks: [
      { label: "What is PCI DSS?", href: "/glossary/pci-dss" },
      { label: "What is GDPR?", href: "/glossary/gdpr" },
      { label: "What is VAPT?", href: "/glossary/vapt" },
      { label: "Cybersecurity Services", href: "/cybersecurity" },
      { label: "IT Managed Services", href: "/it-managed-services" },
    ],
  },
  {
    slug: "bfsi",
    title: "Banking, Financial Services & Insurance",
    audience: "banks, financial services firms and insurers",
    metaDescription: "Regulatory-grade security for BFSI — RBI cybersecurity guidelines, PCI DSS and ISO 27001 compliance backed by 24/7 threat monitoring.",
    tagline: "Regulatory-grade security for regulated finance.",
    intro: [
      "Banks, NBFCs, insurers and other financial services organisations hold financial transactions and personal identity information, and they are among the most heavily regulated and most frequently targeted sectors. Regulators expect security governance, monitoring and incident reporting to be demonstrable, not assumed.",
      "We bring experience with the frameworks this sector must meet, combining audit-ready compliance with continuous threat detection and response. The result is security that keeps regulators satisfied and attackers out, without disrupting transaction processing."
    ],
    concerns: [
      {
        title: "Meeting RBI cybersecurity guidelines",
        description: "Align BFSI operations with regulatory expectations for security governance, monitoring, and incident reporting."
      },
      {
        title: "PCI DSS for payment data",
        description: "Protect cardholder data across storage, processing, and transmission to meet payment-industry requirements and reduce fraud."
      },
      {
        title: "ISO 27001 & audit readiness",
        description: "Implement a certified information security management system and stay continuously prepared for internal and external audits."
      },
      {
        title: "Continuous monitoring for high-value targets",
        description: "Detect and contain threats around the clock with SOC and SIEM-driven monitoring tuned to the risks this sector faces."
      },
      {
        title: "Security testing regulators will accept",
        description: "Scope vulnerability assessment and penetration testing to the applicable regulatory requirement, with findings rated, remediated and retested."
      }
    ],
    relatedLinks: [
      {
        label: "What is PCI DSS?",
        href: "/glossary/pci-dss"
      },
      {
        label: "What is ISO 27001?",
        href: "/glossary/iso-27001"
      },
      {
        label: "RBI Cybersecurity Directions explained",
        href: "/blog/rbi-cybersecurity-directions-2026-compliance"
      },
      {
        label: "Managed SOC Services",
        href: "/cybersecurity/managed-soc"
      },
      {
        label: "VAPT Services",
        href: "/cybersecurity/vapt"
      }
    ]
  },
  {
    slug: "saas-technology",
    title: "SaaS & Technology Companies",
    audience: "SaaS and technology companies",
    metaDescription: "Security and compliance for SaaS and technology companies — SOC 2, ISO 27001 and penetration testing for teams whose customers send a security review before they sign.",
    tagline: "Answer the security review before it stalls the deal.",
    intro: [
      "SaaS and technology companies sell to customers who send a security review before they sign. The questionnaire asks for a SOC 2 report or an ISO 27001 certificate, a recent penetration test, and evidence of how customer data is separated and protected in a shared cloud environment.",
      "We help product companies put that evidence in place and keep it current: readiness work for the report or certificate buyers ask for, testing of the application and its APIs, and monitoring of the production environment, so the security review stops being the slowest part of the sales cycle."
    ],
    concerns: [
      {
        title: "SOC 2 and ISO 27001 for enterprise buyers",
        description: "Work out which framework your customers actually require, then move from readiness assessment to audit-ready evidence."
      },
      {
        title: "Penetration testing of the product",
        description: "Manual testing alongside automated scanning across the web application, mobile apps and APIs, with a retest to confirm closure."
      },
      {
        title: "Cloud configuration and tenant separation",
        description: "Review how the production environment is configured and how one customer's data is kept apart from another's."
      },
      {
        title: "Customer data and privacy obligations",
        description: "Handle personal data lawfully under GDPR and India's DPDP Act, with the right consent, protection, and breach-response controls."
      },
      {
        title: "Governance for AI features",
        description: "Where the product uses AI, ISO 42001 provides a management system for how those features are built, monitored and controlled."
      }
    ],
    relatedLinks: [
      {
        label: "What is SOC 2?",
        href: "/glossary/soc-2"
      },
      {
        label: "SOC 2 vs ISO 27001",
        href: "/compare/soc-2-vs-iso-27001"
      },
      {
        label: "SOC 2 readiness checklist",
        href: "/resources/soc-2-checklist"
      },
      {
        label: "VAPT Services",
        href: "/cybersecurity/vapt"
      },
      {
        label: "ISO 42001",
        href: "/compliance/iso-42001"
      }
    ]
  },
  {
    slug: "mid-sized-businesses",
    title: "Growing Mid-sized Businesses",
    audience: "growing mid-sized businesses",
    metaDescription: "Managed IT, help desk, cloud and security for growing mid-sized businesses whose IT has outpaced the internal team.",
    tagline: "IT that keeps up with the business.",
    intro: [
      "The team that ran IT at 40 people cannot run it at 200. Support tickets pile up, patching slips, and nobody owns the cloud bill. Security and compliance requests arrive from customers at the same time, and they land on the same few people.",
      "We take over day-to-day IT operations under defined service levels and add the security monitoring and compliance support a growing business is starting to be asked for, so the internal team can go back to work that moves the business."
    ],
    concerns: [
      {
        title: "IT operations that scale",
        description: "Monitoring, patching, asset management and vendor coordination under defined service levels."
      },
      {
        title: "Support for your people",
        description: "24/7 help desk and support, with response targets that are measured rather than promised."
      },
      {
        title: "Cloud without the runaway bill",
        description: "Move to AWS, Azure or Google Cloud with security built in, then run it without the bill growing unchecked."
      },
      {
        title: "Backups that have been tested",
        description: "Backups that run, and restores that have been tested, with agreed recovery priorities."
      },
      {
        title: "Security without a dedicated team",
        description: "Get 24/7 monitoring and expert response through managed services, without hiring and retaining a full in-house security team."
      }
    ],
    relatedLinks: [
      {
        label: "What are managed IT services?",
        href: "/glossary/managed-it-services"
      },
      {
        label: "Managed IT Services",
        href: "/it-managed-services/managed-it-services"
      },
      {
        label: "Help Desk & Support",
        href: "/it-managed-services/helpdesk-support"
      },
      {
        label: "Cloud Optimization",
        href: "/it-managed-services/cloud-optimization"
      },
      {
        label: "Managed SOC Services",
        href: "/cybersecurity/managed-soc"
      }
    ]
  },
]

export function getIndustry(slug: string): Industry | undefined {
  return INDUSTRIES.find((industry) => industry.slug === slug)
}
