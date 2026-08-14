export type ProjectArchetype = 
  | 'user_facing' 
  | 'internal_ops' 
  | 'technical_architecture' 
  | 'compliance_security';

export interface CompanyContext {
  name: string;
  mission: string;
  okrs: string[];
  techStack: string[];
  techStackPreference: 'strong' | 'moderate' | 'flexible';
  domain: string;
}

export interface RawInput {
  title: string;
  inputType: 'problem' | 'meeting_notes' | 'feature_request' | 'customer_feedback';
  archetype: ProjectArchetype;
  rawText: string;
  constraintsAndTimeline?: string;
}

export interface StakeholderInvariant {
  id: string;
  persona: string;
  rule: string;
  rationale: string;
  affectedSectionIds: string[];
  validationMethod: string;
  isLocked: boolean;
}

export interface StakeholderContradiction {
  id: string;
  stakeholderA: string;
  stakeholderB: string;
  conflictSummary: string;
  pmRecommendation: string;
  arbitrationStatus: 'resolved' | 'needs_alignment' | 'escalated';
}

export type PersonaRole = 
  | 'staff_engineer'
  | 'lead_ux'
  | 'vp_sales'
  | 'ciso'
  | 'legal_privacy'
  | 'pmm'
  | 'vp_product';

export interface PersonaCritique {
  id: string;
  persona: PersonaRole;
  personaTitle: string;
  severity: 'Critical' | 'Major' | 'Minor';
  affectedSections: string[];
  critique: string;
  impactAnalysis: string;
  proposedPatch: {
    sectionId: string;
    summary: string;
    patchAction: string;
  };
  applied?: boolean;
}

export interface QuarantinedDependency {
  toolName: string;
  category: string;
  quarantineStatus: 'quarantined' | 'approved' | 'rejected';
  riskRating: 'High' | 'Medium' | 'Low';
  maintenanceCost: string;
  zeroToolFallback: string;
  architectureSpikeRef: string;
}

export interface UserPersona {
  name: string;
  role: string;
  type: 'primary' | 'secondary';
  goals: string[];
  frustrations: string[];
  contextOfUse: string;
}

export interface JobToBeDone {
  id: string;
  persona: string;
  statement: string; // e.g. "When [situation], I want to [motivation], so I can [expected outcome]"
  functionalJob: string;
  emotionalJob: string;
  socialJob: string;
}

export interface Epic {
  id: string;
  title: string;
  description: string;
  storyPoints: number; // Fibonacci: 1, 2, 3, 5, 8
  priority: 'P0' | 'P1' | 'P2';
}

export interface FunctionalRequirement {
  id: string;
  epicId: string;
  title: string;
  description: string;
  priority: 'P0' | 'P1' | 'P2';
  linkedInvariantIds: string[];
}

export interface AcceptanceCriteria {
  id: string;
  reqId: string;
  scenario: string;
  given: string;
  when: string;
  then: string;
  edgeCases: string[];
}

export interface RiskMatrixItem {
  id: string;
  risk: string;
  likelihood: 'High' | 'Medium' | 'Low';
  impact: 'High' | 'Medium' | 'Low';
  mitigation: string;
  owner: string;
}

export interface SuccessMetrics {
  northStar: {
    name: string;
    target: string;
    timeHorizon: string;
  };
  inputMetrics: { name: string; target: string }[];
  outputMetrics: { name: string; target: string }[];
  guardrailMetrics: { name: string; threshold: string }[];
}

export interface RoadmapPhase {
  phase: 'MVP' | 'Phase 2' | 'Out of Scope';
  timeline: string;
  deliverables: string[];
  rationale: string;
}

export interface ResearchQuestionSpike {
  id: string;
  isQuarantineSpike: boolean;
  toolName?: string;
  title: string;
  hypothesis: string;
  pocTestingMethod: string;
  timeboxDays: number;
}

export interface PRDDocument {
  id: string;
  version: string; // e.g. "v1.0"
  title: string;
  archetype: ProjectArchetype;
  strategicAlignmentScore: number; // 0-100
  strategicAlignmentExplanation: string;
  foundationalEnablerRationale: string;
  createdAt: string;
  updatedAt: string;
  companyContext: CompanyContext;
  rawInput: RawInput;
  stakeholderInvariants: StakeholderInvariant[];
  stakeholderContradictions: StakeholderContradiction[];
  problemStatement: {
    summary: string;
    costOfInaction: string;
    urgencyDriver: string;
  };
  userPersonas: UserPersona[];
  jobsToBeDone: JobToBeDone[];
  proposedSolution: {
    overview: string;
    coreCapabilities: string[];
    explicitNonGoals: string[];
  };
  epics: Epic[];
  functionalRequirements: FunctionalRequirement[];
  acceptanceCriteria: AcceptanceCriteria[];
  techStackAlignment: {
    existingStackUsage: { component: string; technology: string; justification: string }[];
    quarantinedDependencies: QuarantinedDependency[];
  };
  risksAndAssumptions: RiskMatrixItem[];
  successMetrics: SuccessMetrics;
  roadmap: RoadmapPhase[];
  researchSpikes: ResearchQuestionSpike[];
}

export interface PRDVersionHistoryItem {
  version: string;
  timestamp: string;
  author: string;
  changeSummary: string;
  snapshot: PRDDocument;
}

export interface ExportFormatOptions {
  type: 'jira' | 'linear' | 'markdown' | 'json';
}
