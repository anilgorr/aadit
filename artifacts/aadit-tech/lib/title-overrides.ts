/**
 * Exact <title> overrides (Critical Fix C2). Keyed by canonical path.
 * Applied inside buildMetadata so service, hub, glossary and index pages all pick them up.
 */
export const TITLE_OVERRIDES: Record<string, string> = {
  "/compliance/iso-27001": "ISO 27001 Certification Services in India | Aadit Technologies",
  "/glossary/iso-27001": "What Is ISO 27001? Definition, Controls & Requirements",
  "/compliance/soc2": "SOC 2 Compliance & Audit Readiness Services | Aadit",
  "/glossary/soc-2": "What Is SOC 2? Trust Service Criteria Explained",
  "/cybersecurity/vapt": "VAPT Services in India — Penetration Testing | Aadit",
  "/glossary/vapt": "What Is VAPT? Vulnerability Assessment & Penetration Testing",
  "/cybersecurity/managed-soc": "Managed SOC Services in India — 24/7 Monitoring | Aadit",
  "/glossary/soc": "What Is a Security Operations Center (SOC)?",
  "/cybersecurity/soc-as-a-service": "SOC as a Service in India — SOCaaS Pricing | Aadit",
  "/compliance/pci-dss": "PCI DSS Compliance Services in India | Aadit",
  "/glossary/pci-dss": "What Is PCI DSS? Requirements & Compliance Levels",
  "/compliance/dpdp-act": "DPDP Act Compliance Services India (2027) | Aadit",
  "/compliance/iso-42001": "ISO 42001 AI Management Certification | Aadit",
  "/compliance/iso-9001": "ISO 9001 Certification Consulting India | Aadit",
  "/cybersecurity": "Cybersecurity Services in Bangalore & India | Aadit",
  "/compliance": "Compliance & Audit Services in India | Aadit",
  "/it-managed-services": "Managed IT Services in Bangalore & India | Aadit",
  "/industries": "Industries We Serve — BFSI, Healthcare, Fintech | Aadit"
}
