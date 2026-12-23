/**
 * Certifications Aadit holds. Use the exact wording from each certificate and
 * add nothing that cannot be evidenced with a current certificate.
 *
 * `status` and `nextSurveillance` stay null until the certification body
 * confirms the current revision; their rows are not rendered while null.
 */
export interface Certification {
  id: string
  heading: string
  standard: string
  entity: string
  certificateNumber: string
  body: string
  accreditation: string
  originalIssueDate: string
  status: string | null
  nextSurveillance: string | null
  recertificationDue: string
  statementOfApplicability: string
  scope: string
  image?: string
  imageCaption?: string
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'iso-27001',
    heading: 'ISO/IEC 27001:2022',
    standard: 'ISO/IEC 27001:2022 — Information Security Management Systems',
    entity: 'Aadit Technologies Private Limited',
    certificateNumber: 'AMER27161',
    body: 'Americo Quality Standards Registech Pvt. Ltd.',
    accreditation: 'United Accreditation Foundation (UAF), IAF MLA signatory',
    originalIssueDate: '16 May 2025',
    status: 'Active',
    nextSurveillance: null,
    recertificationDue: '15 May 2028',
    statementOfApplicability: 'Version 1.0',
    scope:
      'Information Security Management System for cloud services, security services, managed services, licensing and SharePoint development.',
    image: '/certificates/aadit-iso-27001-2022-certificate.jpg',
    imageCaption:
      'Certificate AMER27161 as issued on 16 May 2025. The surveillance audit due after that date has been completed; the current copy is available on request.',
  },
]

export const CERTIFICATION_FAQS = [
  {
    question: 'Is Aadit Technologies ISO 27001 certified?',
    answer:
      'Yes. Aadit Technologies Private Limited holds ISO/IEC 27001:2022 certification, certificate number AMER27161, issued by Americo Quality Standards Registech Pvt. Ltd.',
  },
  {
    question: 'Which version of ISO 27001 is Aadit certified to?',
    answer:
      'ISO/IEC 27001:2022, the current version of the standard. Certificates issued against the superseded 2013 edition expired on 31 October 2025.',
  },
  {
    question: 'Who issued the certificate and are they accredited?',
    answer:
      'Americo Quality Standards Registech Pvt. Ltd. issued the certificate. Americo is accredited by the United Accreditation Foundation, a signatory to the IAF Multilateral Recognition Arrangement, which is what gives the certificate international recognition.',
  },
  {
    question: 'What is the certified scope?',
    answer:
      'The information security management system covering cloud services, security services, managed services, licensing and SharePoint development.',
  },
  {
    question: 'Can I get a copy of the certificate for our supplier assessment?',
    answer:
      'Yes. Contact us and we will provide the current certificate, along with written confirmation of status if your procurement process requires it.',
  },
  {
    question: 'Does ISO 27001 certification mean Aadit’s services are certified?',
    answer:
      'No, and this distinction matters. ISO 27001 certifies the management system an organisation operates, not individual products or services. It means Aadit’s own information security is independently assessed against the standard.',
  },
  {
    question: 'How often is the certification reassessed?',
    answer:
      'Annually through surveillance audits, with a full recertification assessment every three years.',
  },
]
