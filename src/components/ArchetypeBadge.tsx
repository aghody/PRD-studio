import React from 'react';
import { ProjectArchetype } from '../types';
import { ShieldCheck, Cpu, Wrench, Users } from 'lucide-react';

export const ARCHETYPE_CONFIG: Record<
  ProjectArchetype,
  {
    label: string;
    sublabel: string;
    description: string;
    calibrationNote: string;
    color: string;
    bg: string;
    border: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  user_facing: {
    label: 'User-Facing',
    sublabel: 'Growth & UX Delight',
    description: 'Top-of-funnel conversion, activation, user retention, ARR expansion, and direct customer interactions.',
    calibrationNote: 'Scored on conversion, user engagement, NPS, and direct revenue uplift.',
    color: 'text-blue-700 dark:text-blue-400',
    bg: 'bg-blue-50 dark:bg-blue-950/40',
    border: 'border-blue-200 dark:border-blue-800',
    icon: Users,
  },
  internal_ops: {
    label: 'Internal Operations',
    sublabel: 'Operational Leverage',
    description: 'Customer support deflection, manual ops automation, dispute processing, and internal team tooling.',
    calibrationNote: 'Scored on cost reduction, manual labor hours saved, and error rate reduction. NOT penalized for lacking consumer signups.',
    color: 'text-amber-700 dark:text-amber-400',
    bg: 'bg-amber-50 dark:bg-amber-950/40',
    border: 'border-amber-200 dark:border-amber-800',
    icon: Wrench,
  },
  technical_architecture: {
    label: 'Technical Architecture',
    sublabel: 'System Velocity',
    description: 'Database migrations, microservice refactoring, latency reduction, developer productivity, and scalability.',
    calibrationNote: 'Scored on p99 latency SLAs, developer velocity, technical debt elimination, and throughput. NOT penalized for top-of-funnel ARR.',
    color: 'text-indigo-700 dark:text-indigo-400',
    bg: 'bg-indigo-50 dark:bg-indigo-950/40',
    border: 'border-indigo-200 dark:border-indigo-800',
    icon: Cpu,
  },
  compliance_security: {
    label: 'Compliance & Security',
    sublabel: 'Risk Mitigation',
    description: 'SOC-2, PCI-DSS, GDPR, audit logging, zero-trust authorization, and regulatory fine prevention.',
    calibrationNote: 'Scored on regulatory fine avoidance, audit readiness, vulnerability mitigation, and zero PII leaks.',
    color: 'text-emerald-700 dark:text-emerald-400',
    bg: 'bg-emerald-50 dark:bg-emerald-950/40',
    border: 'border-emerald-200 dark:border-emerald-800',
    icon: ShieldCheck,
  },
};
