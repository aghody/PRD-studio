import { CompanyContext, PRDDocument, RawInput } from '../types';

export interface PresetData {
  id: string;
  name: string;
  badge: string;
  companyContext: CompanyContext;
  rawInput: RawInput;
  initialPRD: PRDDocument;
}

export const PRESETS: PresetData[] = [
  {
    id: 'fintech-fraud',
    name: 'FinTech: Real-Time Fraud & Chargeback Gateway',
    badge: 'Compliance & Security',
    companyContext: {
      name: 'ApexPay Technologies',
      mission: 'Democratize zero-fraud borderless enterprise payments and instant settlement.',
      okrs: [
        'Reduce merchant net chargeback loss rate from 0.85% to under 0.15%',
        'Maintain sub-180ms transaction authorization latency SLA at 10,000 TPS',
        'Achieve 100% PCI-DSS Level 1 & SOC-2 Type II continuous audit compliance'
      ],
      techStack: [
        'TypeScript / Node.js',
        'PostgreSQL (AWS Aurora)',
        'Redis Enterprise (Cluster)',
        'AWS ECS / Fargate',
        'Kafka (Event Streaming)',
        'React 19 / Tailwind CSS'
      ],
      techStackPreference: 'strong',
      domain: 'FinTech / Payments & Risk'
    },
    rawInput: {
      title: 'Automated Real-Time Fraud & Chargeback Prevention Gateway',
      inputType: 'problem',
      archetype: 'compliance_security',
      rawText: `Over the past two quarters, merchant disputes and fraudulent card-not-present (CNP) transactions surged by 42%, causing $1.4M in direct chargeback fines and threatening Visa/Mastercard processing tier penalties. 

Our current risk analysis runs asynchronously 15 minutes AFTER transaction settlement via batch SQL scripts on Aurora PostgreSQL. By then, digital goods have been delivered and funds have cleared.

We need an in-line, deterministic and ML-assisted fraud evaluation engine intercepting every payment payload before ledger authorization. The engine must score risk (0-1000), execute velocity checks, enforce geofencing and device fingerprinting, and trigger 3D-Secure 2.0 biometric challenges or immediate decline when risk exceeds critical thresholds.

Latency must never exceed 150ms p99. All audit decision records must be immutably preserved with zero PII stored unencrypted.`,
      constraintsAndTimeline: 'Must deploy to staging within 6 weeks before Q4 holiday volume surge. Zero breaking API changes to existing v2/charge endpoints.'
    },
    initialPRD: {
      id: 'prd-apex-fraud-01',
      version: 'v1.0',
      title: 'Automated Real-Time Fraud & Chargeback Prevention Gateway',
      archetype: 'compliance_security',
      strategicAlignmentScore: 96,
      strategicAlignmentExplanation: 'Directly aligns with ApexPay Key Results on chargeback reduction (<0.15%) and PCI-DSS audit compliance. Calibrated as a Critical Risk Mitigation & Foundational Enabler.',
      foundationalEnablerRationale: 'As a Compliance & Security archetype, success is measured by fine avoidance ($1.4M saved/yr), fraud loss reduction, and zero audit regressions rather than consumer acquisition funnels.',
      createdAt: '2026-08-14T10:00:00.000Z',
      updatedAt: '2026-08-14T10:00:00.000Z',
      companyContext: {
        name: 'ApexPay Technologies',
        mission: 'Democratize zero-fraud borderless enterprise payments and instant settlement.',
        okrs: [
          'Reduce merchant net chargeback loss rate from 0.85% to under 0.15%',
          'Maintain sub-180ms transaction authorization latency SLA at 10,000 TPS',
          'Achieve 100% PCI-DSS Level 1 & SOC-2 Type II continuous audit compliance'
        ],
        techStack: [
          'TypeScript / Node.js',
          'PostgreSQL (AWS Aurora)',
          'Redis Enterprise (Cluster)',
          'AWS ECS / Fargate',
          'Kafka (Event Streaming)',
          'React 19 / Tailwind CSS'
        ],
        techStackPreference: 'strong',
        domain: 'FinTech / Payments & Risk'
      },
      rawInput: {
        title: 'Automated Real-Time Fraud & Chargeback Prevention Gateway',
        inputType: 'problem',
        archetype: 'compliance_security',
        rawText: 'Over the past two quarters, merchant disputes and fraudulent card-not-present (CNP) transactions surged by 42%...',
        constraintsAndTimeline: 'Must deploy to staging within 6 weeks. Zero breaking API changes to v2/charge.'
      },
      stakeholderInvariants: [
        {
          id: 'inv-01',
          persona: 'CISO / Security Officer',
          rule: 'Zero unencrypted Primary Account Numbers (PAN) or PII in memory dumps, logging streams, or cold audit logs',
          rationale: 'Mandated by PCI-DSS Requirement 3.4 to prevent catastrophic compliance certification revocation and regulatory fines.',
          affectedSectionIds: ['sec-9', 'sec-10', 'sec-11'],
          validationMethod: 'Automated CI/CD static security scan with automated tokenization verification test harness.',
          isLocked: true
        },
        {
          id: 'inv-02',
          persona: 'Lead Architect',
          rule: 'Strict p99 transaction authorization budget of 150ms maximum for the fraud evaluation pipeline',
          rationale: 'Payment processing gateways will timeout and drop transactions if total roundtrip latency exceeds 300ms.',
          affectedSectionIds: ['sec-8', 'sec-9', 'sec-10', 'sec-11'],
          validationMethod: 'k6 load test suite executing 10,000 concurrent TPS against mocked card schemes.',
          isLocked: true
        },
        {
          id: 'inv-03',
          persona: 'VP of Engineering',
          rule: 'Zero breaking changes to the /v2/charge public merchant API contract schema',
          rationale: 'Over 4,200 active enterprise merchants integrate with /v2/charge; breaking field signatures will trigger catastrophic outage.',
          affectedSectionIds: ['sec-7', 'sec-9', 'sec-14'],
          validationMethod: 'Spectral API contract linting and backward-compatibility integration regression tests.',
          isLocked: true
        }
      ],
      stakeholderContradictions: [
        {
          id: 'con-01',
          stakeholderA: 'VP of Sales',
          stakeholderB: 'CISO / Security Officer',
          conflictSummary: 'Sales demands zero friction for high-value VIP enterprise shoppers without 3D-Secure 2.0 step-ups, whereas Security mandates 3DS for all risk scores above 450.',
          pmRecommendation: 'Implement Dynamic Step-Up Routing: Authenticated corporate accounts with verified device hardware tokens bypass 3DS if risk < 650, while unverified accounts trigger biometric step-up.',
          arbitrationStatus: 'resolved'
        },
        {
          id: 'con-02',
          stakeholderA: 'Risk Team / Data Science',
          stakeholderB: 'Lead Architect',
          conflictSummary: 'Data Science wants to introduce Python/ONNX real-time inference containers with 200+ feature trees, while Architecture restricts dependencies to Node/TypeScript and in-memory Redis lookup to guarantee 150ms SLA.',
          pmRecommendation: 'Phase 1 leverages pre-computed feature embeddings stored in Redis with a lightweight WebAssembly/TypeScript scoring engine. Quarantined external inference service scheduled for Architecture Spike validation.',
          arbitrationStatus: 'resolved'
        }
      ],
      problemStatement: {
        summary: 'ApexPay experiences a 0.85% chargeback rate resulting in $1.4M quarterly losses due to asynchronous post-settlement batch fraud detection. Merchants suffer chargeback fees while fraudulent goods are shipped before detection.',
        costOfInaction: '$5.6M annual direct chargeback losses, imminent $250k/month Visa Excessive Chargeback Program (ECP) penalty tier, and potential suspension of merchant acquiring privileges.',
        urgencyDriver: 'Q4 peak retail volume starting in 8 weeks where transaction velocity increases 3.8x.'
      },
      userPersonas: [
        {
          name: 'Elena Vance',
          role: 'Head of Merchant Risk & Fraud Ops',
          type: 'primary',
          goals: [
            'Configurable velocity rules and threshold controls without waiting for engineering deployments',
            'Real-time visualization of blocked vs. challenged vs. approved transaction volume',
            'Instant replay simulation of historical transactions against proposed rule adjustments'
          ],
          frustrations: [
            'Manual CSV dispute forensics after funds have already left the banking rail',
            'False positives rejecting legitimate high-spending enterprise accounts'
          ],
          contextOfUse: 'Uses risk console on desktop during live monitoring shifts and active attack mitigation.'
        },
        {
          name: 'Marcus Chen',
          role: 'Enterprise Platform Integration Engineer',
          type: 'secondary',
          goals: [
            'Seamless integration with zero modifications to legacy checkout checkout flows',
            'Clear machine-readable error codes (e.g., FRAUD_VELOCITY_BREACH, 3DS_REQUIRED)'
          ],
          frustrations: [
            'Opaque API timeouts caused by upstream third-party microservice latency'
          ],
          contextOfUse: 'Maintains merchant server-to-server gateway integration with SDKs.'
        }
      ],
      jobsToBeDone: [
        {
          id: 'jtbd-01',
          persona: 'Head of Merchant Risk',
          statement: 'When an incoming payment payload is dispatched, I want to evaluate behavioral velocity and device fingerprinting within 150ms, so I can block fraudulent transactions before funds are captured.',
          functionalJob: 'Evaluate transaction risk deterministically with scoring threshold rules in under 150ms.',
          emotionalJob: 'Feel confident that the business is protected from devastating chargeback fine tiers.',
          socialJob: 'Demonstrate operational excellence to the executive board and acquiring bank partners.'
        }
      ],
      proposedSolution: {
        overview: 'An in-line, event-driven Fraud & Risk Evaluation Gateway intercepting transaction requests between API Gateway and Core Ledger. Evaluates deterministic velocity rules from Redis Cluster, queries device reputation, computes composite risk scores, and routes to Approve, Decline, or 3DS Step-Up.',
        coreCapabilities: [
          'Sub-150ms In-line Risk Evaluation Pipeline with Redis Cluster velocity lookups',
          'Configurable Dynamic Rules Engine supporting IP, Device, BIN, and Geo-anomaly rules',
          '3D-Secure 2.0 Frictionless and Challenge Flow Orchestrator',
          'Immutable Audit Event Emitter to Kafka for audit trail & offline model retraining',
          'Risk Ops Live Incident Telemetry & Rule Override Console'
        ],
        explicitNonGoals: [
          'Full chargeback dispute lifecycle management and representment evidence automation (Phase 2)',
          'Real-time automated chargeback clawback banking wire integration',
          'Direct end-user merchant dashboard billing UI redesign'
        ]
      },
      epics: [
        {
          id: 'epic-01',
          title: 'In-line Risk Evaluation Core & Pipeline Interceptor',
          description: 'Build the low-latency Node/TypeScript evaluation interceptor integrating Redis Enterprise for sliding-window velocity checks.',
          storyPoints: 8,
          priority: 'P0'
        },
        {
          id: 'epic-02',
          title: 'Dynamic Rules Engine & Decision Matrix',
          description: 'Configurable rules evaluator for BIN blacklists, geofencing, IP reputation, and composite risk scoring (0-1000).',
          storyPoints: 5,
          priority: 'P0'
        },
        {
          id: 'epic-03',
          title: '3D-Secure 2.0 Step-Up Orchestrator',
          description: 'Protocol bridge handling 3DS authentication methods, challenge redirects, and cryptographic liability shift validation.',
          storyPoints: 5,
          priority: 'P1'
        },
        {
          id: 'epic-04',
          title: 'Immutable Kafka Audit Stream & PCI Redaction',
          description: 'Event producer streaming tokenized decision records with complete rule triggers for regulatory audit and compliance.',
          storyPoints: 3,
          priority: 'P0'
        }
      ],
      functionalRequirements: [
        {
          id: 'req-01',
          epicId: 'epic-01',
          title: 'Sliding-Window Velocity Evaluation via Redis',
          description: 'Query card, device, and IP velocity over 1m, 5m, 1h, and 24h sliding windows using Redis pipeline commands in < 25ms.',
          priority: 'P0',
          linkedInvariantIds: ['inv-02']
        },
        {
          id: 'req-02',
          epicId: 'epic-02',
          title: 'Composite Risk Scoring & Action Dispatch',
          description: 'Aggregate rule weights into composite score (0-1000). Score < 400: Approve; 400-750: Trigger 3DS; > 750: Hard Decline.',
          priority: 'P0',
          linkedInvariantIds: ['inv-02', 'inv-03']
        },
        {
          id: 'req-03',
          epicId: 'epic-04',
          title: 'Zero-PII Kafka Audit Event Emission',
          description: 'Emit evaluation payload to Kafka topic `risk.decision.v1` containing tokenized PAN, rule hits, and latency telemetry.',
          priority: 'P0',
          linkedInvariantIds: ['inv-01']
        }
      ],
      acceptanceCriteria: [
        {
          id: 'ac-01',
          reqId: 'req-01',
          scenario: 'High-velocity card test attack detection',
          given: 'A single payment card has attempted 5 transaction requests within 30 seconds across distinct merchant IDs',
          when: 'The 6th transaction request arrives at the payment gateway',
          then: 'The system must immediately trigger a velocity breach rule, return a RISK_SCORE of 920, and decline the transaction with code `FRAUD_VELOCITY_CARD_LIMIT` in under 85ms.',
          edgeCases: [
            'Redis cluster connection timeout falls back to fail-safe conservative risk scoring mode without dropping transaction',
            'Clock skew across AWS ECS instances compensated by Redis server-side timestamps'
          ]
        },
        {
          id: 'ac-02',
          reqId: 'req-03',
          scenario: 'PCI-DSS Log Tokenization & Sanitization',
          given: 'A transaction payload containing raw cardholder name, CVV, and PAN',
          when: 'The risk decision is committed to Kafka and application log streams',
          then: 'CVV must be stripped entirely, PAN replaced with PCI-compliant token (first 6, last 4 digits only), and verified by static regex scan.',
          edgeCases: [
            'Nested JSON payloads with non-standard card field names must be strictly rejected at schema validator layer'
          ]
        }
      ],
      techStackAlignment: {
        existingStackUsage: [
          { component: 'In-line Evaluation Service', technology: 'TypeScript / Node.js on AWS ECS Fargate', justification: 'Leverages existing team core competencies with native async non-blocking I/O.' },
          { component: 'Fast Velocity Store', technology: 'Redis Enterprise Cluster', justification: 'Provides sub-2ms multi-key lookup and sliding window sorted sets for velocity.' },
          { component: 'Audit & Analytics Bus', technology: 'Kafka (Event Streaming)', justification: 'Existing high-throughput event backbone for decoupling risk decisions from reporting.' },
          { component: 'Rules Metadata & Config Store', technology: 'PostgreSQL (Aurora)', justification: 'ACID transactional storage for merchant configuration, whitelist/blacklist rules.' }
        ],
        quarantinedDependencies: [
          {
            toolName: 'FingerprintJS Pro Cloud Service',
            category: 'Browser Device Fingerprinting',
            quarantineStatus: 'quarantined',
            riskRating: 'Medium',
            maintenanceCost: '$18,000/year SaaS subscription + external API availability risk',
            zeroToolFallback: 'Compute first-party canvas & TLS hash fingerprinting on edge NGINX proxy using client IP and User-Agent entropy.',
            architectureSpikeRef: 'spike-01'
          }
        ]
      },
      risksAndAssumptions: [
        {
          id: 'risk-01',
          risk: 'False positive rate spikes during sudden legitimate promotional campaigns (e.g. Flash Sales)',
          likelihood: 'Medium',
          impact: 'High',
          mitigation: 'Implement dynamic velocity threshold overrides per merchant tier with fast-rollback controls in Risk Ops Console.',
          owner: 'Head of Merchant Risk'
        },
        {
          id: 'risk-02',
          risk: 'Third-party 3DS Access Control Server (ACS) provider experiences elevated latency exceeding 1000ms',
          likelihood: 'Low',
          impact: 'High',
          mitigation: 'Implement asynchronous fallback to standalone merchant liability guarantee or soft decline with retry guidance.',
          owner: 'Lead Architect'
        }
      ],
      successMetrics: {
        northStar: {
          name: 'Net Merchant Chargeback Basis Points Rate',
          target: '< 0.15% (from baseline 0.85%)',
          timeHorizon: '90 days post-launch'
        },
        inputMetrics: [
          { name: 'p99 In-line Evaluation Latency', target: '< 150ms' },
          { name: 'Fraud Rules Engine Uptime SLA', target: '99.999%' },
          { name: 'False Positive Decline Rate', target: '< 0.08%' }
        ],
        outputMetrics: [
          { name: 'Quarterly Chargeback Loss Avoidance', target: '$1.2M+' },
          { name: 'Visa/Mastercard Processing Fee Tier', target: 'Tier 1 Preferred Rate' }
        ],
        guardrailMetrics: [
          { name: 'Legitimate VIP Merchant Checkout Drop-off', threshold: 'Must not increase by > 0.02%' },
          { name: 'Unencrypted PII Log Leakage Incidents', threshold: 'Strict 0 incidents' }
        ]
      },
      roadmap: [
        {
          phase: 'MVP',
          timeline: 'Weeks 1 - 6',
          deliverables: [
            'In-line Node/TypeScript Interceptor with Redis sliding window velocity checks',
            'Core deterministic rules engine (IP, BIN, Geofencing, Velocity thresholds)',
            '3DS 2.0 Step-Up Orchestration bridge',
            'PCI-redacted Kafka audit logging and Risk Ops live monitor'
          ],
          rationale: 'Addresses 80% of current CNP fraud vectors in time for Q4 volume peak.'
        },
        {
          phase: 'Phase 2',
          timeline: 'Q1 Next Year',
          deliverables: [
            'Self-serve merchant rule builder & A/B testing simulator',
            'Machine Learning XGBoost model real-time inference integration',
            'Automated chargeback dispute representment workflow'
          ],
          rationale: 'Builds operational leverage once baseline fraud losses are arrested.'
        },
        {
          phase: 'Out of Scope',
          timeline: 'Indefinite',
          deliverables: [
            'Custom cryptocurrency wallet risk analysis',
            'Consumer-facing credit scoring models'
          ],
          rationale: 'Outside current core payments remit.'
        }
      ],
      researchSpikes: [
        {
          id: 'spike-01',
          isQuarantineSpike: true,
          toolName: 'FingerprintJS Pro Cloud Service',
          title: '[Architecture Spike: New Dependency Validation for FingerprintJS Pro Cloud Service]',
          hypothesis: 'FingerprintJS Pro will improve device identification accuracy by 35% over raw User-Agent/IP hashing while maintaining sub-40ms client-side execution and zero GDPR cross-site tracking violations.',
          pocTestingMethod: 'Deploy sandbox test harness across 50,000 synthetic transactions in staging; benchmark false positive rate, token stability, and verify zero PII transmission.',
          timeboxDays: 4
        },
        {
          id: 'spike-02',
          isQuarantineSpike: false,
          title: 'Redis Cluster Pipeline Batching vs. Redis Lua Scripts for Velocity Counters',
          hypothesis: 'Redis Pipelines will yield lower latency variance under 10k TPS load compared to complex Lua script evaluations.',
          pocTestingMethod: 'Run k6 load benchmark with 10k virtual users comparing multi-key pipeline vs. Atomic Lua scripts on AWS ElastiCache.',
          timeboxDays: 3
        }
      ]
    }
  },
  {
    id: 'b2b-saas-rbac',
    name: 'B2B SaaS: Multi-Tenant RBAC & Audit Engine',
    badge: 'Technical Architecture',
    companyContext: {
      name: 'CloudScale CRM',
      mission: 'Empower high-growth enterprises with frictionless, secure customer relationship orchestration.',
      okrs: [
        'Unblock $4.2M in Enterprise pipeline stalled on SOC-2 & granular permissions requirements',
        'Reduce authorization evaluation latency overhead to < 5ms per API request',
        'Enable self-serve enterprise SSO (SAML/OIDC) and custom role delegation'
      ],
      techStack: [
        'TypeScript / React 19',
        'Go / Node.js Microservices',
        'PostgreSQL (Multi-tenant schema-isolated)',
        'Redis',
        'Kubernetes / GCP GKE',
        'Tailwind CSS'
      ],
      techStackPreference: 'strong',
      domain: 'Enterprise B2B SaaS'
    },
    rawInput: {
      title: 'Enterprise Multi-Tenant Role-Based Access Control (RBAC) & Audit Engine',
      inputType: 'feature_request',
      archetype: 'technical_architecture',
      rawText: `Enterprise prospects (Fortune 500 banks & healthcare companies) are stalling in procurement because our current authorization model is a hardcoded ternary check ('is_admin', 'is_editor', 'is_viewer') inside application code.

We need a high-performance, policy-based access control (PBAC / RBAC) engine supporting fine-grained resource permissions (e.g., 'deals:read:team_only', 'contacts:export:pii_masked'). 

The engine must evaluate permissions in < 5ms at the API gateway layer, support custom tenant-defined roles, and produce an immutable, tamper-evident audit log stream exportable to customer SIEMs (Splunk, Datadog).`,
      constraintsAndTimeline: 'Must support seamless backward-compatibility for existing 18,000 SMB accounts without re-authentication.'
    },
    initialPRD: {
      id: 'prd-cloudscale-rbac-01',
      version: 'v1.0',
      title: 'Enterprise Multi-Tenant Role-Based Access Control (RBAC) & Audit Engine',
      archetype: 'technical_architecture',
      strategicAlignmentScore: 94,
      strategicAlignmentExplanation: 'Directly unlocks $4.2M in stalled Enterprise ARR and satisfies SOC-2 Type II audit logging requirements. Evaluated as a System Velocity & Enterprise Expansion Foundational Enabler.',
      foundationalEnablerRationale: 'As a Technical Architecture enabler, success is measured by API authorization latency (<5ms), security posture elevation, and enterprise sales unblocking.',
      createdAt: '2026-08-14T10:00:00.000Z',
      updatedAt: '2026-08-14T10:00:00.000Z',
      companyContext: {
        name: 'CloudScale CRM',
        mission: 'Empower high-growth enterprises with frictionless, secure customer relationship orchestration.',
        okrs: [
          'Unblock $4.2M in Enterprise pipeline stalled on SOC-2 & granular permissions requirements',
          'Reduce authorization evaluation latency overhead to < 5ms per API request',
          'Enable self-serve enterprise SSO (SAML/OIDC) and custom role delegation'
        ],
        techStack: [
          'TypeScript / React 19',
          'Go / Node.js Microservices',
          'PostgreSQL (Multi-tenant schema-isolated)',
          'Redis',
          'Kubernetes / GCP GKE',
          'Tailwind CSS'
        ],
        techStackPreference: 'strong',
        domain: 'Enterprise B2B SaaS'
      },
      rawInput: {
        title: 'Enterprise Multi-Tenant Role-Based Access Control (RBAC) & Audit Engine',
        inputType: 'feature_request',
        archetype: 'technical_architecture',
        rawText: 'Enterprise prospects are stalling in procurement because our current authorization model is hardcoded...',
        constraintsAndTimeline: 'Zero downtime and backward-compatible migration for 18,000 existing SMB tenants.'
      },
      stakeholderInvariants: [
        {
          id: 'inv-rb-01',
          persona: 'Staff Security Engineer',
          rule: 'Sub-5ms p99 authorization policy evaluation latency overhead per HTTP request',
          rationale: 'Permission checks occur on every incoming API call; latency bloat directly degrades overall CRM app responsiveness.',
          affectedSectionIds: ['sec-8', 'sec-9', 'sec-11'],
          validationMethod: 'Automated Gateway middleware benchmark running 5,000 RPS in CI pipeline.',
          isLocked: true
        },
        {
          id: 'inv-rb-02',
          persona: 'CISO',
          rule: 'Immutable audit logs with cryptographic hash chaining ensuring zero tampering',
          rationale: 'SOC-2 Type II and HIPAA audits require provable non-repudiation of permission changes and privileged access.',
          affectedSectionIds: ['sec-9', 'sec-10', 'sec-13'],
          validationMethod: 'Automated cryptographic verification worker validating SHA-256 Merkle chain integrity.',
          isLocked: true
        }
      ],
      stakeholderContradictions: [
        {
          id: 'con-rb-01',
          stakeholderA: 'VP of Sales',
          stakeholderB: 'Lead Architect',
          conflictSummary: 'Sales wants custom role creation open to any team admin without limits; Architecture warns that unbounded custom permissions create combinatorial cache explosions.',
          pmRecommendation: 'Cap custom roles at 25 per tenant on Enterprise tier; provide 8 pre-optimized enterprise role archetypes to cover 95% of use cases.',
          arbitrationStatus: 'resolved'
        }
      ],
      problemStatement: {
        summary: 'CloudScale CRM lacks granular permissions and audit logging, causing enterprise security reviews to fail and blocking $4.2M in high-value annual contract value (ACV).',
        costOfInaction: 'Loss of enterprise market share to legacy incumbents, continued security exceptions, and blocked SOC-2 certification.',
        urgencyDriver: '3 Tier-1 enterprise RFPs closing at the end of current fiscal quarter.'
      },
      userPersonas: [
        {
          name: 'Sarah Jenkins',
          role: 'Enterprise IT Administrator (Customer)',
          type: 'primary',
          goals: [
            'Configure fine-grained roles mapping to corporate Active Directory groups',
            'Export tamper-proof audit trails directly to Datadog / Splunk SIEM'
          ],
          frustrations: [
            'All-or-nothing admin permissions forcing over-provisioning of sensitive access'
          ],
          contextOfUse: 'Manages identity and access policies across 1,200 regional sales representatives.'
        }
      ],
      jobsToBeDone: [
        {
          id: 'jtbd-rb-01',
          persona: 'Enterprise IT Admin',
          statement: 'When onboarding a new sales division, I want to assign granular resource permissions, so I can ensure reps only access their assigned regional accounts.',
          functionalJob: 'Assign role-based permissions with field-level masking.',
          emotionalJob: 'Feel secure knowing customer PII is guarded against internal leakage.',
          socialJob: 'Pass internal corporate security audits smoothly.'
        }
      ],
      proposedSolution: {
        overview: 'A high-performance policy-based access control (PBAC) service with cached in-memory policy evaluation at the API Gateway layer, accompanied by a tamper-evident audit ledger stream and self-serve Enterprise Admin UI.',
        coreCapabilities: [
          'Sub-5ms In-Memory Policy Evaluation with Redis permission bitmasks',
          'Fine-grained resource & action permission matrix (CRUD + Export + Masking)',
          'Tamper-evident cryptographic audit trail logging',
          'Enterprise SIEM webhook & export connector (Splunk, Datadog, S3)',
          'Default mapping migration for 18k legacy SMB accounts'
        ],
        explicitNonGoals: [
          'Custom arbitrary JavaScript policy script execution (use structured DSL instead)',
          'Biometric hardware token management (delegated to SAML/OIDC IdP)'
        ]
      },
      epics: [
        { id: 'epic-rb-01', title: 'Gateway Policy Evaluation Engine', description: 'Build high-speed permission cache and middleware evaluator.', storyPoints: 5, priority: 'P0' },
        { id: 'epic-rb-02', title: 'Custom Role & Permission Management API', description: 'CRUD APIs for tenant roles, permission bundles, and user assignments.', storyPoints: 5, priority: 'P0' },
        { id: 'epic-rb-03', title: 'Immutable Audit Log Ledger', description: 'Write-ahead audit logger with cryptographic hash chaining and SIEM webhooks.', storyPoints: 5, priority: 'P0' },
        { id: 'epic-rb-04', title: 'Enterprise Admin RBAC Portal', description: 'React UI for permission matrix configuration, role cloning, and audit search.', storyPoints: 3, priority: 'P1' }
      ],
      functionalRequirements: [
        { id: 'req-rb-01', epicId: 'epic-rb-01', title: 'Cached Policy Evaluation at Gateway', description: 'Evaluate subject-resource-action tuples against cached tenant permission bitmasks in < 5ms.', priority: 'P0', linkedInvariantIds: ['inv-rb-01'] },
        { id: 'req-rb-02', epicId: 'epic-rb-03', title: 'Cryptographic Audit Trail Logging', description: 'Log all permission modifications and privileged data exports with actor ID, timestamp, and SHA-256 signature.', priority: 'P0', linkedInvariantIds: ['inv-rb-02'] }
      ],
      acceptanceCriteria: [
        {
          id: 'ac-rb-01',
          reqId: 'req-rb-01',
          scenario: 'Unauthorized Export Blocked with Audit Event',
          given: 'A user with role "Sales Representative" without "contacts:export" capability',
          when: 'The user triggers POST /api/contacts/export',
          then: 'The Gateway must reject the request with HTTP 403 Forbidden in < 3ms and emit an UNAUTHORIZED_ACCESS_ATTEMPT audit event to the security ledger.',
          edgeCases: ['Permission cache eviction during active session must gracefully fall back to database query without throwing 500']
        }
      ],
      techStackAlignment: {
        existingStackUsage: [
          { component: 'Policy Evaluation Middleware', technology: 'Go / Node.js Microservices', justification: 'Sub-millisecond execution and efficient concurrency.' },
          { component: 'Permission Bitmask Cache', technology: 'Redis Cluster', justification: 'In-memory fast lookup for active tenant policy rules.' },
          { component: 'Role & Policy Persistence', technology: 'PostgreSQL', justification: 'Transactional ACID consistency for identity bindings.' }
        ],
        quarantinedDependencies: [
          {
            toolName: 'Open Policy Agent (OPA / Rego)',
            category: 'Policy Evaluation Engine',
            quarantineStatus: 'quarantined',
            riskRating: 'Medium',
            maintenanceCost: 'New daemon sidecar deployment per pod + Rego language training',
            zeroToolFallback: 'Implement compiled TypeScript/Go bitmask permission evaluator using existing PostgreSQL schema.',
            architectureSpikeRef: 'spike-rb-01'
          }
        ]
      },
      risksAndAssumptions: [
        {
          id: 'risk-rb-01',
          risk: 'Permission cache desynchronization across distributed API gateway nodes',
          likelihood: 'Low',
          impact: 'High',
          mitigation: 'Implement Redis Pub/Sub policy invalidation broadcasts on role update events.',
          owner: 'Lead Architect'
        }
      ],
      successMetrics: {
        northStar: {
          name: 'Enterprise ACV Unblocked',
          target: '$4.2M+',
          timeHorizon: '2 quarters'
        },
        inputMetrics: [
          { name: 'Gateway Permission Evaluation Latency p99', target: '< 4.5ms' },
          { name: 'Audit Log Ingestion Reliability', target: '99.999%' }
        ],
        outputMetrics: [
          { name: 'Enterprise Security Review Pass Rate', target: '100%' }
        ],
        guardrailMetrics: [
          { name: 'SMB Account Migration Disruption', threshold: '0 broken permission tickets' }
        ]
      },
      roadmap: [
        {
          phase: 'MVP',
          timeline: 'Weeks 1 - 4',
          deliverables: ['Gateway PBAC evaluator', 'Pre-baked 8 enterprise roles', 'Audit logging to PostgreSQL', 'Admin role assignment UI'],
          rationale: 'Immediately unblocks current active enterprise procurement deals.'
        },
        {
          phase: 'Phase 2',
          timeline: 'Weeks 5 - 8',
          deliverables: ['Custom role builder', 'SIEM webhook streaming (Splunk)', 'SCIM 2.0 user provisioning'],
          rationale: 'Deepens enterprise stickiness and automated IT lifecycle management.'
        },
        {
          phase: 'Out of Scope',
          timeline: 'Indefinite',
          deliverables: ['On-premise air-gapped Active Directory sync'],
          rationale: 'Cloud-first strategy focus.'
        }
      ],
      researchSpikes: [
        {
          id: 'spike-rb-01',
          isQuarantineSpike: true,
          toolName: 'Open Policy Agent (OPA / Rego)',
          title: '[Architecture Spike: New Dependency Validation for Open Policy Agent (OPA)]',
          hypothesis: 'Embedding OPA sidecar will provide declarative Rego policy authoring without exceeding the 5ms latency budget.',
          pocTestingMethod: 'Benchmark OPA HTTP sidecar vs. compiled in-process Go OPA library under 10k RPS load.',
          timeboxDays: 3
        }
      ]
    }
  }
];
