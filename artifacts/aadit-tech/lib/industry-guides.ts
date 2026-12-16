import type { EditorialSection } from "@/components/editorial-sections"

export const INDUSTRY_GUIDES: Record<string, EditorialSection[]> = {
  startups: [
    { heading: "Begin with customer requirements and product risk", paragraphs: [
      "A startup's first security programme should reflect the product it operates and the customers it hopes to serve. Collect the assurance requests from priority buyers and identify which are contractual requirements, which are preferences and which ask for evidence you can already provide. A customer may need a SOC 2 report, an ISO 27001 certificate or answers to a focused questionnaire; those requests should not be treated as interchangeable.",
      "Map the production environment, customer data, privileged accounts and suppliers that support the product. Identify how development and deployment changes are approved and who can access sensitive information. This establishes a practical boundary for testing and readiness work. The objective is to make honest, evidence-backed commitments, not to promise a mature enterprise programme before the team has the capacity to operate one.",
    ] },
    { heading: "Build controls into the way the team works", paragraphs: [
      "Assign owners for access reviews, onboarding and offboarding, vulnerability remediation and incident decisions. These responsibilities may sit with existing staff rather than a dedicated security department, but they still need time and clear authority. Connect security checks to release and infrastructure processes so that they do not depend on somebody remembering an informal task. Keep evidence of actual work where customer assurance or an audit requires it.",
      "Prioritise changes that address meaningful product risk. A testing engagement needs agreed boundaries and a plan for fixing findings. Monitoring needs usable logs and somebody who can respond to escalation. A backup needs a restoration test and a decision about acceptable data loss. Document any deferred improvement with an owner and review date, avoiding unsupported claims that a tool purchase has resolved every exposure.",
    ] },
    { heading: "Choose an assurance sequence that the business can sustain", paragraphs: [
      "Discuss report or certification scope before signing a readiness contract. A narrow product boundary and a company-wide programme have different evidence needs. Distinguish the readiness provider's work from the independent auditor's role and ensure the team understands ongoing obligations. The programme should continue after the procurement deadline, not stop when a customer receives a document.",
      "Where several frameworks are requested, reuse operational evidence where appropriate without assuming that one outcome grants another. Compare customer demand, scope and team capacity before deciding which to pursue first. Our SOC 2 and ISO 27001 comparison explains that decision in more detail. Cost and timing depend on maturity and the work required; they should be scoped rather than promised from a generic checklist.",
    ], links: [{ href: "/compare/soc-2-vs-iso-27001", label: "Compare SOC 2 and ISO 27001" }] },
    { heading: "What to bring to an initial discussion", paragraphs: [
      "Bring a product and infrastructure overview, important customer assurance requests, a list of data categories and current support arrangements. Identify the internal contact who can approve access and the person responsible for business risk decisions. Useful engagement outputs include a scoped gap assessment, a prioritised remediation plan and evidence or monitoring responsibilities that the team can maintain. These are planning examples, not claims about a particular customer's results. Review the plan after new funding, market entry, an important product launch or a significant change in suppliers.",
      "Set an internal review date for outstanding findings and procurement commitments. Confirm that any assurance statement used in sales describes the actual product scope and the evidence available. If coverage or staffing changes, update the commitment before repeating it to another customer.",
    ], links: [{ href: "/compliance/soc2", label: "SOC 2 readiness" }, { href: "/cybersecurity/vapt", label: "Product security testing" }, { href: "/contact", label: "Discuss your startup's scope" }] },
  ],
  "healthcare": [
    {
      heading: "Distinguish the service, the data and the obligation",
      paragraphs: [
        "Healthcare and life sciences organisations should begin with the services they deliver and the information they handle. A clinical system, a laboratory platform and a back-office support application have different dependencies and risks. Map critical workflows and the consequences of downtime before choosing security controls. Protecting confidentiality matters, but availability and the integrity of records can be equally important to safe, reliable operation.",
        "Identify actual legal, contractual and sector requirements with the relevant specialists. HIPAA applicability depends on covered-entity or business-associate roles and the relevant US healthcare information; it should not be assumed for every Indian healthcare business. India's DPDP Act applies to the personal data you process as a data fiduciary. A broad industry label does not establish that one compliance package addresses every obligation."
      ]
    },
    {
      heading: "Plan changes around operational continuity",
      paragraphs: [
        "Testing, patching and monitoring need agreed boundaries for systems supporting care. Legacy equipment and specialist applications may have limitations that standard endpoint controls do not address. Consult operational owners before scanning, deploying an agent or isolating a system. Record exclusions and compensating controls so that important risk is visible rather than hidden by a dashboard that only shows supported devices.",
        "Recovery planning should identify the applications that must return first, the dependencies needed for restoration and acceptable data loss. Test the process with appropriate safeguards and keep records of failures and follow-up actions. A successful backup job does not prove that the complete service can be recovered. Supplier support, administrative access and communication routes need to be available when an incident occurs."
      ]
    },
    {
      heading: "Make incident and evidence ownership explicit",
      paragraphs: [
        "A security event may require coordinated technical, legal and operational decisions. Establish who investigates, who approves containment and who assesses any notification obligations. Logs and incident records can help reconstruct activity, but access to them must respect sensitive information. Managed monitoring should have a documented escalation path and a clear distinction between analyst recommendations and actions the internal team must perform.",
        "Readiness and audit work should reflect those operating arrangements. Assign owners for access reviews, vendor assessments, change approval and incident processes according to the applicable framework. Independent certification or examination remains separate from consulting. Review the scope after changes to systems, outsourcing or service delivery so that controls and evidence continue to describe the actual environment."
      ]
    },
    {
      heading: "What to prepare for a scoped review",
      paragraphs: [
        "An initial discussion is more useful with a service inventory, data-flow overview, supplier list and the specific requirements that customers or regulators have raised. Include operational restrictions, critical maintenance windows and existing recovery arrangements. A review can then distinguish urgent technical remediation, governance gaps and work requiring legal or specialist audit input. Do not share patient records merely to illustrate a requirement; sanitised descriptions are usually enough for initial scoping. Outcomes and schedules depend on the agreed boundary and findings, not on an assumed sector-wide result.",
        "Agree how findings will reach the teams able to implement them. A clinical application owner and an infrastructure administrator may need different information from the same assessment. Reports should preserve necessary technical evidence while limiting disclosure of sensitive records. Escalate unresolved risks to the authorised business owner and record the decision. Check that proposed maintenance or containment actions remain appropriate to the current operating environment."
      ],
      links: [
        {
          href: "/compliance/hipaa",
          label: "HIPAA readiness scope"
        },
        {
          href: "/compliance/dpdp-act",
          label: "DPDP Act compliance"
        },
        {
          href: "/it-managed-services/backup-disaster-recovery",
          label: "Backup and recovery planning"
        }
      ]
    }
  ],
  "ecommerce-fintech": [
    { heading: "Map the complete transaction and data journey", paragraphs: [
      "E-commerce and fintech teams should map how a customer moves from account creation to payment, fulfilment and support. Identify the systems, APIs and suppliers involved at each stage. Card information, personal data, identity credentials and transaction records can have different protection requirements. Check whether sensitive data also appears in logs, analytics, test systems or support tickets, where ownership may be less clear than in the primary application.",
      "Use that map to establish applicable payment-security and privacy obligations. An external payment provider can reduce some responsibilities without eliminating every requirement around integration and the systems affecting it. GDPR and India's DPDP framework need separate applicability assessment. Security monitoring is also distinct from fraud management: a suspicious transaction can need business analysis and controls beyond a conventional infrastructure alert.",
    ] },
    { heading: "Test applications without disrupting customers", paragraphs: [
      "Plan VAPT around the actual web, mobile and API surfaces. Agree test accounts, authorised environments, rate limits and prohibited actions, especially where a test could initiate a real transaction. Assess authentication, authorisation and business logic rather than relying solely on a scanner. Assign remediation owners and validate fixes. Important releases and changes to payment integrations should prompt a review of whether previous testing still covers the relevant paths.",
      "Access controls need to cover customer accounts and administrative tools. Privileged actions, supplier access and account recovery can create different attack routes. Record who approves access and how it is removed when work ends. Coordinate application teams with operations and monitoring so that investigated activity can be understood in the context of product behaviour and approved changes.",
    ] },
    { heading: "Prepare for peaks, failures and recovery", paragraphs: [
      "Availability decisions should reflect transaction demand and the consequences of interruption. Review cloud dependencies, capacity, configuration and the way changes are tested. Optimisation can improve resource use, but reducing capacity without validating application requirements can create avoidable risk. Define which team receives alerts and who can authorise urgent changes during a traffic spike or supplier outage.",
      "Document recovery priorities, acceptable data loss and restoration dependencies. Test the process, including the permissions and supplier contacts needed to restore service. Logs can help investigation and reconciliation, but retention and access must be appropriate to the data involved. Review the plan after architecture changes rather than assuming the original backup setup protects every new component of the transaction journey.",
    ] },
    { heading: "Define useful engagement outcomes", paragraphs: [
      "Bring a transaction-flow overview, payment-provider arrangements, application inventory and existing monitoring or recovery scope to an initial review. Identify specific customer requirements and the people responsible for engineering, operations and risk decisions. Potential outputs include a payment-scope assessment, prioritised application findings and an agreed monitoring or recovery plan. These are examples of scoping deliverables, not claimed customer results. Keep security, privacy, independent validation and commercial fraud decisions distinct while coordinating the teams responsible for them. Service coverage, project timing and expected improvements must be agreed for the actual environment.",
      "Define acceptance criteria for each improvement before closing the work. A remediated API issue should be validated within the authorised test scope; a recovery change should be checked against the intended service dependency. Keep evidence of those decisions and review outstanding exceptions. Notify relevant teams when a supplier or payment integration changes, because the change can affect security, operational ownership and validation requirements at the same time. Reassess the boundary instead of extending an earlier assurance statement without checking its applicability.",
    ], links: [{ href: "/compliance/pci-dss", label: "PCI DSS readiness" }, { href: "/cybersecurity/vapt", label: "Application and API testing" }, { href: "/it-managed-services/cloud-infrastructure", label: "Cloud operations support" }] },
  ],
  "bfsi": [
    {
      heading: "Establish which requirements actually apply",
      paragraphs: [
        "Financial services is not one regulatory category. A bank, an NBFC, a payment operator, an insurer and a market intermediary answer to different regulators and different directions. Begin with the organisation's licence and role, the services it delivers and the information it handles, then identify the applicable requirements with the relevant specialists. PCI DSS concerns applicable payment-card environments. RBI and SEBI expectations depend on the type of regulated entity. A broad industry label does not establish that one compliance package addresses every obligation.",
        "Map the systems that support regulated activity: core processing, payment channels, customer-facing applications, and the third parties connected to them. Record where customer and transaction data is stored and who holds privileged access. This establishes a practical boundary for testing, monitoring and readiness work, and it shows where an outsourced service carries part of the obligation."
      ]
    },
    {
      heading: "Plan testing and change around transaction processing",
      paragraphs: [
        "Testing, patching and monitoring need agreed boundaries for systems that process transactions. Scope testing carefully where an action could initiate a real payment or alter a customer record, and agree maintenance windows with operational owners before scanning or deploying an agent. Record exclusions and compensating controls so that important risk is visible rather than hidden by a dashboard that only shows supported systems.",
        "Where a regulation specifies who may perform an assessment or how often it must be done, confirm that before commissioning the work. A test that does not meet the applicable requirement may need to be repeated. Every finding should carry a risk rating, remediation guidance and a retest to confirm closure, because regulators and auditors ask for evidence that issues were fixed, not only that they were found."
      ],
      links: [
        {
          href: "/blog/sebi-cscrf-vapt-requirements-deadlines",
          label: "SEBI CSCRF VAPT requirements"
        },
        {
          href: "/cybersecurity/vapt",
          label: "VAPT services"
        }
      ]
    },
    {
      heading: "Make detection and reporting ownership explicit",
      paragraphs: [
        "Incident reporting timelines in this sector are short, which makes detection the binding constraint. An organisation that monitors only during business hours may discover an incident after the reporting window has already narrowed. Establish who investigates, who approves containment and who assesses notification obligations before an incident occurs. Managed monitoring should have a documented escalation path and a clear distinction between analyst recommendations and actions the internal team must perform.",
        "Logs and incident records help reconstruct activity and support reporting, so agree what is collected, how long it is retained and who can access it. Readiness and audit work should reflect those operating arrangements. Assign owners for access reviews, vendor assessments, change approval and incident processes according to the applicable framework. Independent certification or examination remains separate from consulting."
      ],
      links: [
        {
          href: "/blog/cert-in-incident-reporting-6-hour-rule",
          label: "CERT-In incident reporting"
        },
        {
          href: "/cybersecurity/managed-soc",
          label: "Managed SOC services"
        }
      ]
    },
    {
      heading: "What to prepare for a scoped review",
      paragraphs: [
        "An initial discussion is more useful with a service inventory, data-flow overview, supplier list and the specific requirements that regulators, auditors or customers have raised. Include operational restrictions, critical maintenance windows and existing monitoring and recovery arrangements. A review can then distinguish urgent technical remediation, governance gaps and work requiring legal or specialist audit input. Do not share customer or transaction records merely to illustrate a requirement; sanitised descriptions are usually enough for initial scoping.",
        "Agree how findings will reach the teams able to implement them. A payment operations lead, an application owner and an infrastructure administrator may need different information from the same assessment. Escalate unresolved risks to the authorised business owner and record the decision. Outcomes and schedules depend on the agreed boundary and findings, not on an assumed sector-wide result. Review the scope after changes to systems, outsourcing or service delivery."
      ],
      links: [
        {
          href: "/blog/rbi-cybersecurity-directions-2026-compliance",
          label: "RBI Cybersecurity Directions"
        },
        {
          href: "/compliance/pci-dss",
          label: "Payment security readiness"
        },
        {
          href: "/compliance/iso-27001",
          label: "ISO 27001 certification"
        }
      ]
    }
  ],
  "saas-technology": [
    {
      heading: "Start from what buyers are actually asking for",
      paragraphs: [
        "Collect the security questionnaires and contract clauses from the customers that matter most and sort the requests. Some are contractual requirements, some are preferences, and some ask for evidence the team can already provide. A customer may need a SOC 2 report, an ISO 27001 certificate or answers to a focused questionnaire; those requests should not be treated as interchangeable, and pursuing the wrong one costs months.",
        "Define the product boundary before any readiness work starts. Identify the production environment, the customer data it holds, the people and services with privileged access, and the suppliers the product depends on. A narrow product scope and a company-wide programme have different evidence needs. The objective is to make honest, evidence-backed commitments that describe the product as it is actually operated."
      ],
      links: [
        {
          href: "/compare/soc-2-vs-iso-27001",
          label: "Compare SOC 2 and ISO 27001"
        },
        {
          href: "/resources/soc-2-checklist",
          label: "SOC 2 readiness checklist"
        }
      ]
    },
    {
      heading: "Test the product the way a customer's security team would",
      paragraphs: [
        "Customers ask for a recent penetration test because automated scanning does not show whether one user can reach another user's data. Authorisation testing across roles and tenants is where multi-tenant applications most often fail, and it is manual work. Scope the test around the application, its APIs and any mobile clients, and state the number of user roles honestly, because each role is effectively a separate test pass.",
        "Agree how findings will be fixed before the test begins. Every finding should carry a risk rating and remediation guidance written for your stack, followed by a retest to confirm closure. Decide when testing is repeated, for example after a significant release or an architectural change, so the report a customer receives describes the product they are buying and not an earlier version of it."
      ],
      links: [
        {
          href: "/cybersecurity/vapt",
          label: "VAPT and penetration testing"
        },
        {
          href: "/resources/vapt-report-sample",
          label: "What a VAPT report contains"
        }
      ]
    },
    {
      heading: "Build evidence into how the team ships",
      paragraphs: [
        "Assign owners for access reviews, onboarding and offboarding, change approval, vulnerability remediation and incident decisions. These responsibilities may sit with existing engineers rather than a dedicated security department, but they still need time and clear authority. Connect security checks to release and infrastructure processes so that they do not depend on somebody remembering an informal task, and keep evidence of the work where an audit or a customer requires it.",
        "Review cloud configuration regularly, because the environment changes with every deployment. Monitoring needs usable logs and somebody who can respond to an escalation. Where the product includes AI features, record how they are built, monitored and controlled; customers have started asking, and ISO 42001 gives that work a structure. Document any deferred improvement with an owner and a review date."
      ],
      links: [
        {
          href: "/blog/cloud-security-posture-management-india",
          label: "Cloud security posture management"
        },
        {
          href: "/compliance/iso-42001",
          label: "ISO 42001 for AI governance"
        }
      ]
    },
    {
      heading: "What to bring to an initial discussion",
      paragraphs: [
        "Bring a product and infrastructure overview, the customer assurance requests that are blocking or slowing deals, a list of data categories and your current support arrangements. Identify the internal contact who can approve access and the person responsible for business risk decisions. Useful engagement outputs include a scoped gap assessment, a prioritised remediation plan, a test report and evidence responsibilities the team can maintain. These are planning examples, not claims about a particular customer's results.",
        "Distinguish the readiness provider's work from the independent auditor's role, and make sure the team understands the ongoing obligations. The programme should continue after the procurement deadline, not stop when a customer receives a document. Confirm that any assurance statement used in sales describes the actual product scope and the evidence available, and update it when coverage changes."
      ],
      links: [
        {
          href: "/compliance/soc2",
          label: "SOC 2 readiness"
        },
        {
          href: "/compliance/iso-27001",
          label: "ISO 27001 certification"
        },
        {
          href: "/contact",
          label: "Discuss your product's scope"
        }
      ]
    }
  ],
  "mid-sized-businesses": [
    {
      heading: "Recognise when IT has outgrown its structure",
      paragraphs: [
        "Growth changes IT gradually and then all at once. Arrangements that worked at 40 people, such as one capable generalist, informal approvals and a shared admin password, stop working somewhere on the way to 200. The signs are familiar: support tickets pile up, patching slips, onboarding takes days, and nobody can say who owns the cloud bill. None of these is a failure of the people involved; the workload has outgrown the structure.",
        "Begin with an honest inventory. List the devices, servers, cloud accounts, applications and suppliers the business depends on, and who administers each. Identify which systems would stop the business if they failed and what recovery currently depends on. This gives a practical boundary for a managed service and shows where a single person has become a single point of failure."
      ]
    },
    {
      heading: "Decide what to hand over and what to keep",
      paragraphs: [
        "Managed IT does not mean giving up control. Routine operations, such as monitoring, patching, asset management, help desk and vendor coordination, can run under defined service levels, while the internal team keeps the decisions that need business context. Agree response targets that are measured rather than promised, the hours of coverage, and what sits outside the recurring fee, such as project work or after-hours support.",
        "Cloud deserves its own ownership. Moving to AWS, Azure or Google Cloud is the easier half; running it without the bill growing unchecked requires somebody to review usage and configuration regularly. Backups need the same discipline. A successful backup job does not prove that the service can be recovered, so restores should be tested and recovery priorities agreed in advance."
      ],
      links: [
        {
          href: "/it-managed-services/managed-it-services",
          label: "Managed IT services"
        },
        {
          href: "/it-managed-services/helpdesk-support",
          label: "Help desk and support"
        },
        {
          href: "/it-managed-services/cloud-optimization",
          label: "Cloud optimization"
        }
      ]
    },
    {
      heading: "Add security and compliance in step with the business",
      paragraphs: [
        "Mid-sized businesses are usually asked for security evidence by a customer before they have a security team. Treat the first request as the start of a programme and not a one-off. Establish which controls stop most attacks, such as endpoint, email and network security, and make sure they are deployed and maintained rather than bought and forgotten. Monitoring needs usable logs and somebody who can respond to an escalation at any hour.",
        "Where a customer asks for a certificate or report, confirm which one before starting. ISO 27001 and SOC 2 have different outcomes, and India's DPDP Act applies to personal data regardless of company size. Security awareness matters too, because most incidents begin with a person. Scope the work to the capacity the team actually has, and document deferred improvements with an owner and a review date."
      ],
      links: [
        {
          href: "/cybersecurity/managed-soc",
          label: "Managed SOC services"
        },
        {
          href: "/blog/vciso-services-india",
          label: "When a virtual CISO makes sense"
        },
        {
          href: "/blog/security-awareness-training-phishing-simulation-india",
          label: "Security awareness training"
        }
      ]
    },
    {
      heading: "What to bring to an initial discussion",
      paragraphs: [
        "Bring an overview of the IT estate, current support arrangements, the suppliers involved and the problems that prompted the conversation, whether that is ticket volume, an audit request, an incident or a cloud bill. Identify who can approve access and changes and who is responsible for business risk decisions. Sanitised descriptions are enough for initial scoping.",
        "A useful next step is an assessment that tells you where you actually stand, followed by a scoped proposal with what is included, what it costs and how long it takes. Coverage hours, availability targets and specialist responsibilities are agreed for each engagement rather than inferred from company size. Review the arrangement after significant growth, an acquisition, a new office or a change in suppliers."
      ],
      links: [
        {
          href: "/it-managed-services",
          label: "IT managed services"
        },
        {
          href: "/it-managed-services/backup-disaster-recovery",
          label: "Backup and disaster recovery"
        },
        {
          href: "/contact",
          label: "Discuss your IT scope"
        }
      ]
    }
  ],
}
