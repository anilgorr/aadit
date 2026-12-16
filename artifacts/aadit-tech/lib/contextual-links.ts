/**
 * Contextual in-body links to the commercial service pages (Critical Fix C1).
 * Anchor text and hrefs are copied verbatim from the developer sheet — do not reword.
 * Each entry renders as ONE running-text paragraph via <ContextualParagraph />.
 */
export type LinkPart = string | { href: string; text: string }

export const GLOSSARY_LEADINS: Record<string, LinkPart[]> = {
  "vapt": [
    "This page explains what VAPT is and how it works. If you are looking for help running an assessment, see our ",
    {
      "href": "/cybersecurity/vapt",
      "text": "VAPT services from Aadit Technologies"
    },
    "."
  ],
  "soc": [
    "This page explains what a security operations center is. If you need one run for you rather than built in-house, see our ",
    {
      "href": "/cybersecurity/managed-soc",
      "text": "managed SOC services"
    },
    "."
  ],
  "iso-27001": [
    "This page explains what ISO 27001 is. If you are working towards certification, see our ",
    {
      "href": "/compliance/iso-27001",
      "text": "ISO 27001 certification and consulting"
    },
    " services."
  ],
  "soc-2": [
    "This page explains what SOC 2 is. If you need to produce a report for a customer or auditor, see our ",
    {
      "href": "/compliance/soc2",
      "text": "SOC 2 compliance services"
    },
    "."
  ],
  "pci-dss": [
    "This page explains what PCI DSS is. If you handle cardholder data and need to validate compliance, see our ",
    {
      "href": "/compliance/pci-dss",
      "text": "PCI DSS compliance services"
    },
    "."
  ],
  "gdpr": [
    "This page explains what GDPR is. If you need to assess and close gaps, see our ",
    {
      "href": "/compliance/gdpr",
      "text": "GDPR compliance services"
    },
    ". Indian organisations should also review the ",
    {
      "href": "/compliance/dpdp-act",
      "text": "DPDP Act compliance"
    },
    " requirements."
  ],
  "hipaa": [
    "This page explains what HIPAA is. If you handle protected health information and need to implement safeguards, see our ",
    {
      "href": "/compliance/hipaa",
      "text": "HIPAA compliance services"
    },
    "."
  ],
  "siem": [
    "This page explains what SIEM is. A SIEM platform only produces value when someone monitors it — see our ",
    {
      "href": "/cybersecurity/managed-soc",
      "text": "managed SOC services"
    },
    " for 24/7 monitoring and response."
  ]
}

export const HUB_LINK_PARAGRAPHS: Record<string, LinkPart[]> = {
  "cybersecurity": [
    "Aadit's cybersecurity practice covers ",
    {
      "href": "/cybersecurity/vapt",
      "text": "VAPT services"
    },
    " for vulnerability assessment and penetration testing, ",
    {
      "href": "/cybersecurity/managed-soc",
      "text": "managed SOC services"
    },
    " for 24/7 monitoring, ",
    {
      "href": "/cybersecurity/soc-as-a-service",
      "text": "SOC as a service"
    },
    ", ",
    {
      "href": "/cybersecurity/incident-response",
      "text": "incident response"
    },
    ", ",
    {
      "href": "/cybersecurity/endpoint-security",
      "text": "endpoint security"
    },
    ", ",
    {
      "href": "/cybersecurity/email-security",
      "text": "email security"
    },
    ", ",
    {
      "href": "/cybersecurity/firewall-network-security",
      "text": "firewall and network security"
    },
    ", ",
    {
      "href": "/cybersecurity/risk-assessment",
      "text": "risk assessment"
    },
    " and ",
    {
      "href": "/cybersecurity/consulting",
      "text": "cybersecurity consulting"
    },
    "."
  ],
  "compliance": [
    "Aadit supports ",
    {
      "href": "/compliance/iso-27001",
      "text": "ISO 27001 certification"
    },
    ", ",
    {
      "href": "/compliance/soc2",
      "text": "SOC 2 compliance"
    },
    ", ",
    {
      "href": "/compliance/dpdp-act",
      "text": "DPDP Act compliance"
    },
    ", ",
    {
      "href": "/compliance/gdpr",
      "text": "GDPR"
    },
    ", ",
    {
      "href": "/compliance/hipaa",
      "text": "HIPAA"
    },
    ", ",
    {
      "href": "/compliance/pci-dss",
      "text": "PCI DSS"
    },
    ", ",
    {
      "href": "/compliance/iso-42001",
      "text": "ISO 42001 for AI management"
    },
    " and ",
    {
      "href": "/compliance/iso-9001",
      "text": "ISO 9001"
    },
    "."
  ],
  "it-managed-services": [
    "Aadit's managed IT practice covers ",
    {
      "href": "/it-managed-services/managed-it-services",
      "text": "managed IT services"
    },
    ", ",
    {
      "href": "/it-managed-services/helpdesk-support",
      "text": "helpdesk support"
    },
    ", ",
    {
      "href": "/it-managed-services/cloud-infrastructure",
      "text": "cloud infrastructure"
    },
    ", ",
    {
      "href": "/it-managed-services/cloud-migration",
      "text": "cloud migration"
    },
    ", ",
    {
      "href": "/it-managed-services/cloud-optimization",
      "text": "cloud cost optimization"
    },
    " and ",
    {
      "href": "/it-managed-services/backup-disaster-recovery",
      "text": "backup and disaster recovery"
    },
    "."
  ]
}

export const INDUSTRY_LINK_PARAGRAPHS: Record<string, LinkPart[]> = {
  "healthcare": [
    "Healthcare and life sciences organisations typically need ",
    {
      "href": "/compliance/hipaa",
      "text": "HIPAA compliance"
    },
    ", ",
    {
      "href": "/compliance/iso-27001",
      "text": "ISO 27001 certification"
    },
    " and a monitored ",
    {
      "href": "/cybersecurity/managed-soc",
      "text": "managed SOC"
    },
    " covering the systems that hold patient data."
  ],
  "bfsi": [
    "BFSI organisations typically need ",
    {
      "href": "/compliance/pci-dss",
      "text": "PCI DSS compliance"
    },
    ", ",
    {
      "href": "/compliance/iso-27001",
      "text": "ISO 27001 certification"
    },
    " and a monitored ",
    {
      "href": "/cybersecurity/managed-soc",
      "text": "managed SOC"
    },
    " to meet RBI and CERT-In reporting obligations."
  ],
  "saas-technology": [
    "SaaS and technology companies are usually asked for ",
    {
      "href": "/compliance/soc2",
      "text": "SOC 2"
    },
    " or ",
    {
      "href": "/compliance/iso-27001",
      "text": "ISO 27001"
    },
    ", supported by a recent ",
    {
      "href": "/cybersecurity/vapt",
      "text": "penetration test"
    },
    " of the product."
  ],
  "mid-sized-businesses": [
    "Growing mid-sized businesses typically start with ",
    {
      "href": "/it-managed-services/managed-it-services",
      "text": "managed IT services"
    },
    " and ",
    {
      "href": "/it-managed-services/helpdesk-support",
      "text": "help desk support"
    },
    ", then add ",
    {
      "href": "/it-managed-services/backup-disaster-recovery",
      "text": "backup and disaster recovery"
    },
    " and security monitoring."
  ],
  "ecommerce-fintech": [
    "E-commerce and fintech businesses handling cardholder data need ",
    {
      "href": "/compliance/pci-dss",
      "text": "PCI DSS compliance"
    },
    ", regular ",
    {
      "href": "/cybersecurity/vapt",
      "text": "VAPT"
    },
    " and ",
    {
      "href": "/compliance/dpdp-act",
      "text": "DPDP Act compliance"
    },
    " for personal data."
  ],
  "startups": [
    "Startups selling to enterprise buyers are usually asked for ",
    {
      "href": "/compliance/soc2",
      "text": "SOC 2"
    },
    " first, then ",
    {
      "href": "/compliance/iso-27001",
      "text": "ISO 27001"
    },
    ". Both begin with a ",
    {
      "href": "/cybersecurity/risk-assessment",
      "text": "risk assessment"
    },
    "."
  ]
}

export const ABOUT_LINK_PARAGRAPH: LinkPart[] = [
  "Aadit Technologies delivers ",
  {
    "href": "/cybersecurity",
    "text": "cybersecurity services"
  },
  ", ",
  {
    "href": "/compliance",
    "text": "compliance and audit support"
  },
  " and ",
  {
    "href": "/it-managed-services",
    "text": "managed IT services"
  },
  " from Bengaluru to clients across India."
]

export const COMPARE_LINK_PARAGRAPH: LinkPart[] = [
  "Aadit provides both: ",
  {
    "href": "/compliance/soc2",
    "text": "SOC 2 compliance"
  },
  " services and ",
  {
    "href": "/compliance/iso-27001",
    "text": "ISO 27001 certification"
  },
  " consulting. Many organisations pursue both, reusing a single control set across the two frameworks."
]
