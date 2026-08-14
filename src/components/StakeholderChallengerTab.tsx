import React, { useState } from 'react';
import { PersonaCritique, PersonaRole, PRDDocument } from '../types';
import { 
  Cpu, 
  Palette, 
  TrendingUp, 
  ShieldAlert, 
  Scale, 
  Megaphone, 
  Briefcase,
  AlertTriangle,
  Wrench,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Lock
} from 'lucide-react';

interface StakeholderChallengerTabProps {
  prd: PRDDocument;
  onApplyPatch: (critique: PersonaCritique) => Promise<void>;
  isPatching: boolean;
}

interface PersonaInfo {
  role: PersonaRole;
  title: string;
  focus: string;
  archetypeBias: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bg: string;
  border: string;
}

const PERSONAS: PersonaInfo[] = [
  {
    role: 'staff_engineer',
    title: 'Senior Staff Engineer / Architect',
    focus: 'System availability, p99 latency SLAs, lock contention, schema migration safety, blast radius, error handling.',
    archetypeBias: 'Demands zero architectural hand-waving and bulletproof fallback mechanisms.',
    icon: Cpu,
    color: 'text-indigo-600 dark:text-indigo-400',
    bg: 'bg-indigo-50 dark:bg-indigo-950/40',
    border: 'border-indigo-200 dark:border-indigo-800',
  },
  {
    role: 'lead_ux',
    title: 'Lead UX / Product Designer',
    focus: 'Cognitive load, error state guidance, accessibility (WCAG AA), confusing empty states, multi-step fatigue.',
    archetypeBias: 'Fights against opaque error messages and developer-centric technical complexity.',
    icon: Palette,
    color: 'text-violet-600 dark:text-violet-400',
    bg: 'bg-violet-50 dark:bg-violet-950/40',
    border: 'border-violet-200 dark:border-violet-800',
  },
  {
    role: 'vp_sales',
    title: 'VP of Sales / Enterprise AE',
    focus: 'Enterprise procurement blockers, contract renewal risks, customer churn, audit compliance, custom exportability.',
    archetypeBias: 'Fiercely advocates for high-value enterprise requirements and unblocking pipeline revenue.',
    icon: TrendingUp,
    color: 'text-emerald-600 dark:text-emerald-400',
    bg: 'bg-emerald-50 dark:bg-emerald-950/40',
    border: 'border-emerald-200 dark:border-emerald-800',
  },
  {
    role: 'ciso',
    title: 'CISO / Security & Compliance',
    focus: 'Unencrypted PII in logs, mutual TLS, immutable audit trails, third-party dependency vulnerabilities, OWASP Top 10.',
    archetypeBias: 'Zero tolerance for PII leaks, credential risks, or unvetted external libraries.',
    icon: ShieldAlert,
    color: 'text-rose-600 dark:text-rose-400',
    bg: 'bg-rose-50 dark:bg-rose-950/40',
    border: 'border-rose-200 dark:border-rose-800',
  },
  {
    role: 'legal_privacy',
    title: 'Data Privacy & Legal Counsel',
    focus: 'Data retention policies, GDPR right-to-be-forgotten, cross-border transfers, IP liability, vendor data sharing.',
    archetypeBias: 'Scrutinizes regulatory risk, contractual commitments, and user consent compliance.',
    icon: Scale,
    color: 'text-amber-600 dark:text-amber-400',
    bg: 'bg-amber-50 dark:bg-amber-950/40',
    border: 'border-amber-200 dark:border-amber-800',
  },
  {
    role: 'pmm',
    title: 'Product Marketing Manager (PMM)',
    focus: 'Competitive differentiation, value prop clarity, customer onboarding friction, enablement docs, feature positioning.',
    archetypeBias: 'Ensures the product can be clearly articulated, demoed, and positioned in market.',
    icon: Megaphone,
    color: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-50 dark:bg-blue-950/40',
    border: 'border-blue-200 dark:border-blue-800',
  },
  {
    role: 'vp_product',
    title: 'Executive / VP of Product',
    focus: 'ROI, strategic synergy, sprint scope discipline, roadmap bloat, execution velocity, milestone phasing.',
    archetypeBias: 'Cuts scope creep and enforces ruthless focus on the foundational North Star metric.',
    icon: Briefcase,
    color: 'text-purple-600 dark:text-purple-400',
    bg: 'bg-purple-50 dark:bg-purple-950/40',
    border: 'border-purple-200 dark:border-purple-800',
  },
];

export const StakeholderChallengerTab: React.FC<StakeholderChallengerTabProps> = ({
  prd,
  onApplyPatch,
  isPatching,
}) => {
  const [selectedRole, setSelectedRole] = useState<PersonaRole>('staff_engineer');
  const [critiques, setCritiques] = useState<PersonaCritique[]>([]);
  const [isChallenging, setIsChallenging] = useState<boolean>(false);
  const [patchingId, setPatchingId] = useState<string | null>(null);
  const [appliedCritiqueIds, setAppliedCritiqueIds] = useState<string[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const selectedPersonaInfo = PERSONAS.find((p) => p.role === selectedRole)!;

  const handleRunChallenge = async () => {
    setIsChallenging(true);
    setErrorMessage(null);
    try {
      const res = await fetch('/api/challenge-prd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prd, personaRole: selectedRole }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to challenge PRD');
      }
      setCritiques(data.critiques || []);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error challenging PRD');
    } finally {
      setIsChallenging(false);
    }
  };

  const handleApplyPatchClick = async (critique: PersonaCritique) => {
    setPatchingId(critique.id);
    try {
      await onApplyPatch(critique);
      setAppliedCritiqueIds((prev) => [...prev, critique.id]);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to apply patch');
    } finally {
      setPatchingId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Overview */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 text-xs font-semibold border border-rose-200 dark:border-rose-900/60 mb-2">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Adversarial Stakeholder Simulation</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Cross-Functional Stress-Testing & Live Patching
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-3xl">
              Subject <strong className="text-slate-900 dark:text-white">{prd.title} ({prd.version})</strong> to realistic critiques from 7 specialized stakeholder personas. Apply AI patches directly with guaranteed Stakeholder Invariant Preservation (Rule 2).
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              Active Invariants: <strong className="text-emerald-600 dark:text-emerald-400">{prd.stakeholderInvariants?.length || 0} Locked</strong>
            </span>
          </div>
        </div>
      </div>

      {/* 7 Persona Selector Grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Select Reviewer Persona:
          </span>
          <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
            {PERSONAS.length} Autonomous Stakeholder Agents
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3">
          {PERSONAS.map((p) => {
            const isSelected = selectedRole === p.role;
            const Icon = p.icon;

            return (
              <button
                key={p.role}
                id={`persona-btn-${p.role}`}
                type="button"
                onClick={() => {
                  setSelectedRole(p.role);
                  setCritiques([]);
                }}
                className={`p-3.5 rounded-2xl text-left border transition-all relative flex flex-col justify-between ${
                  isSelected
                    ? `ring-2 ring-indigo-600 dark:ring-indigo-500 ${p.bg} ${p.border} shadow-sm`
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div>
                  <div className={`w-8 h-8 rounded-xl ${p.bg} ${p.color} flex items-center justify-center mb-2.5 shadow-2xs`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
                    {p.title}
                  </h3>
                </div>
                {isSelected && (
                  <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 mt-2 block">
                    ✓ Active Challenger
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Persona Banner & Launch Action */}
      <div className={`p-6 rounded-3xl border ${selectedPersonaInfo.bg} ${selectedPersonaInfo.border} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-sm`}>
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2">
            <selectedPersonaInfo.icon className={`w-5 h-5 ${selectedPersonaInfo.color}`} />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {selectedPersonaInfo.title} Perspective
            </h2>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            <strong className="text-slate-900 dark:text-white">Review Lens: </strong>
            {selectedPersonaInfo.focus}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 italic">
            &ldquo;{selectedPersonaInfo.archetypeBias}&rdquo;
          </p>
        </div>

        <button
          id="btn-run-adversarial-review"
          type="button"
          disabled={isChallenging}
          onClick={handleRunChallenge}
          className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white text-xs font-bold shadow-md flex items-center gap-2 transition transform active:scale-95 disabled:opacity-50 shrink-0"
        >
          {isChallenging ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Simulating Adversarial Review...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Simulate Adversarial Review</span>
            </>
          )}
        </button>
      </div>

      {/* Error Banner */}
      {errorMessage && (
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-800 dark:text-rose-300 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Critiques List */}
      {critiques.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Identified Flaws & Recommended Patches ({critiques.length})
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              One-click patch applies AI updates while locking Section 2 invariants
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {critiques.map((critique) => {
              const isApplied = appliedCritiqueIds.includes(critique.id);
              const isCurrentPatching = patchingId === critique.id;

              return (
                <div
                  key={critique.id}
                  className={`p-6 rounded-3xl border transition-all ${
                    isApplied
                      ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-900/60'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800 mb-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        critique.severity === 'Critical'
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-300'
                          : critique.severity === 'Major'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300'
                          : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border border-blue-300'
                      }`}>
                        {critique.severity} Severity
                      </span>
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {critique.personaTitle}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] text-slate-400">Affected:</span>
                      {critique.affectedSections?.map((sec) => (
                        <span key={sec} className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          {sec}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="font-bold text-rose-700 dark:text-rose-400 block mb-1">
                        Flaw / Blindspot Critique:
                      </span>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm">
                        {critique.critique}
                      </p>
                    </div>

                    <div className="p-3 rounded-2xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50">
                      <span className="font-bold text-rose-800 dark:text-rose-300 block mb-0.5">
                        Downstream Impact if Shipped As-Is:
                      </span>
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                        {critique.impactAnalysis}
                      </p>
                    </div>

                    {critique.proposedPatch && (
                      <div className="p-3.5 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <Wrench className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                            <span className="font-bold text-indigo-900 dark:text-indigo-200">
                              Proposed Patch ({critique.proposedPatch.sectionId}):
                            </span>
                          </div>
                          <p className="text-slate-700 dark:text-slate-300">
                            {critique.proposedPatch.patchAction || critique.proposedPatch.summary}
                          </p>
                        </div>

                        <button
                          id={`btn-apply-patch-${critique.id}`}
                          type="button"
                          disabled={isApplied || isCurrentPatching || isPatching}
                          onClick={() => handleApplyPatchClick(critique)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5 transition shrink-0 ${
                            isApplied
                              ? 'bg-emerald-600 text-white cursor-default'
                              : 'bg-indigo-600 hover:bg-indigo-700 text-white active:scale-95'
                          }`}
                        >
                          {isCurrentPatching ? (
                            <>
                              <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              <span>Applying AI Patch...</span>
                            </>
                          ) : isApplied ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Patch Applied & Version Bumped</span>
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>Apply AI Patch to PRD</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
