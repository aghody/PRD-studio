import React, { useState } from 'react';
import { PRDDocument } from '../types';
import { ARCHETYPE_CONFIG } from './ArchetypeBadge';
import { 
  CheckCircle2, 
  Lock, 
  AlertTriangle, 
  ShieldAlert, 
  Layers, 
  Users, 
  Target, 
  Sparkles, 
  Cpu, 
  Code2, 
  FileCheck, 
  Activity, 
  Milestone, 
  HelpCircle,
  Copy,
  Check,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Scale
} from 'lucide-react';

interface PRDViewerProps {
  prd: PRDDocument;
  onJumpToChallenger?: () => void;
}

export const PRDViewer: React.FC<PRDViewerProps> = ({ prd, onJumpToChallenger }) => {
  const [activeSectionId, setActiveSectionId] = useState<string>('sec-1');
  const [copiedGherkinId, setCopiedGherkinId] = useState<string | null>(null);

  const archetypeConfig = ARCHETYPE_CONFIG[prd.archetype];

  const sections = [
    { id: 'sec-1', number: 1, title: 'Strategic Alignment & Enabler Context', icon: Target },
    { id: 'sec-2', number: 2, title: 'Stakeholder Invariants (Locked)', icon: Lock },
    { id: 'sec-3', number: 3, title: 'Stakeholder Contradictions & Trade-offs', icon: Scale },
    { id: 'sec-4', number: 4, title: 'Problem Statement & Cost of Inaction', icon: AlertTriangle },
    { id: 'sec-5', number: 5, title: 'Target User Personas', icon: Users },
    { id: 'sec-6', number: 6, title: 'Jobs-to-be-Done (JTBD)', icon: Sparkles },
    { id: 'sec-7', number: 7, title: 'Proposed Solution & Scope Fences', icon: Layers },
    { id: 'sec-8', number: 8, title: 'Epics & Fibonacci Story Points', icon: Activity },
    { id: 'sec-9', number: 9, title: 'Functional Requirements', icon: Code2 },
    { id: 'sec-10', number: 10, title: 'Acceptance Criteria (Gherkin)', icon: FileCheck },
    { id: 'sec-11', number: 11, title: 'Tech Stack & Quarantined Tools', icon: Cpu },
    { id: 'sec-12', number: 12, title: 'Risks & Assumptions Matrix', icon: ShieldAlert },
    { id: 'sec-13', number: 13, title: 'Success Metrics & Telemetry', icon: Activity },
    { id: 'sec-14', number: 14, title: 'Roadmap & Phased Releases', icon: Milestone },
    { id: 'sec-15', number: 15, title: 'Research & Architecture Spikes', icon: HelpCircle },
  ];

  const handleCopyGherkin = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedGherkinId(id);
    setTimeout(() => setCopiedGherkinId(null), 2000);
  };

  const scrollToSection = (id: string) => {
    setActiveSectionId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sticky Left Navigation Table of Contents */}
        <aside className="lg:col-span-3 sticky top-24 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 dark:border-slate-800">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                15-Section Roadmap
              </span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/60 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                <span>15 / 15 Complete</span>
              </span>
            </div>

            <nav className="space-y-1 max-h-[70vh] overflow-y-auto pr-1 text-xs">
              {sections.map((sec) => {
                const Icon = sec.icon;
                const isActive = activeSectionId === sec.id;
                return (
                  <button
                    key={sec.id}
                    id={`nav-sec-${sec.number}`}
                    onClick={() => scrollToSection(sec.id)}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left transition-all ${
                      isActive
                        ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 font-bold shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <span className="w-5 h-5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center text-[10px] font-mono shrink-0">
                      {sec.number}
                    </span>
                    <span className="truncate">{sec.title}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Adversarial Review Banner Callout */}
          {onJumpToChallenger && (
            <div className="p-4 rounded-2xl bg-gradient-to-br from-rose-50 to-orange-50 dark:from-rose-950/30 dark:to-orange-950/20 border border-rose-200 dark:border-rose-900/50 shadow-xs">
              <div className="flex items-center gap-2 mb-1.5">
                <ShieldCheck className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                <span className="text-xs font-bold text-rose-900 dark:text-rose-200">
                  Adversarial Challenger
                </span>
              </div>
              <p className="text-[11px] text-rose-700 dark:text-rose-300 leading-relaxed mb-3">
                Stress-test this PRD against Senior Staff Engineers, CISOs, Legal Counsel, and VP of Sales.
              </p>
              <button
                id="btn-sidebar-jump-challenger"
                onClick={onJumpToChallenger}
                className="w-full py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs flex items-center justify-center gap-1.5 transition"
              >
                <span>Launch Persona Reviews</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </aside>

        {/* Main Document Content Column */}
        <main className="lg:col-span-9 space-y-8">
          {/* Document Top Header Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2.5">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  {prd.version}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${archetypeConfig.bg} ${archetypeConfig.color} ${archetypeConfig.border} border flex items-center gap-1.5`}>
                  <archetypeConfig.icon className="w-3.5 h-3.5" />
                  {archetypeConfig.label} ({archetypeConfig.sublabel})
                </span>
              </div>
              <span className="text-xs text-slate-400">
                Last updated: {new Date(prd.updatedAt || prd.createdAt).toLocaleDateString()}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {prd.title}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Organization: <strong className="text-slate-700 dark:text-slate-300">{prd.companyContext?.name}</strong> · Domain: <span className="text-slate-700 dark:text-slate-300">{prd.companyContext?.domain}</span>
            </p>
          </div>

          {/* SECTION 1: Company Context & Strategic Alignment */}
          <section id="sec-1" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold flex items-center justify-center text-xs">
                  01
                </span>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Company Context & Strategic Alignment
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Strategic Fit Score:
                </span>
                <span className={`text-sm font-extrabold px-2.5 py-0.5 rounded-full ${
                  prd.strategicAlignmentScore >= 80
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : prd.strategicAlignmentScore >= 50
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                    : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                }`}>
                  {prd.strategicAlignmentScore}%
                </span>
              </div>
            </div>

            {/* Foundational Strategic Enabler Note (Rule 1) */}
            <div className={`p-4 rounded-2xl ${archetypeConfig.bg} border ${archetypeConfig.border}`}>
              <div className="flex items-center gap-2 mb-1.5">
                <archetypeConfig.icon className={`w-4 h-4 ${archetypeConfig.color}`} />
                <span className={`text-xs font-bold uppercase tracking-wider ${archetypeConfig.color}`}>
                  Foundational Strategic Enabler Rationale ({archetypeConfig.label})
                </span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                {prd.foundationalEnablerRationale}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <span className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-1">
                  Strategic Alignment Analysis
                </span>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {prd.strategicAlignmentExplanation}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <span className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-1">
                  Active Company OKRs Targeted
                </span>
                <ul className="space-y-1 text-slate-600 dark:text-slate-300 list-disc list-inside">
                  {prd.companyContext?.okrs?.map((okr, i) => (
                    <li key={i}>{okr}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* SECTION 2: Stakeholder Invariants & Non-Negotiable Guardrails (Rule 2) */}
          <section id="sec-2" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold flex items-center justify-center text-xs">
                  02
                </span>
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    Stakeholder Invariants & Non-Negotiable Guardrails
                  </h2>
                </div>
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                <Lock className="w-3 h-3" />
                <span>Protected Against AI Regressions</span>
              </span>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Rule 2 Enforcement: These 2–4 hard architectural, security, and contractual invariants are locked and preserved across all future adversarial patches.
            </p>

            <div className="space-y-3">
              {prd.stakeholderInvariants?.map((inv) => (
                <div
                  key={inv.id}
                  className="p-4 rounded-2xl bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="p-1 rounded-md bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300">
                        <Lock className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                        {inv.persona} Invariant
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      {inv.affectedSectionIds?.map((secId) => (
                        <span key={secId} className="px-2 py-0.5 rounded text-[10px] font-mono bg-white dark:bg-slate-800 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300">
                          {secId}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="text-xs font-semibold text-slate-900 dark:text-white">
                    {inv.rule}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs pt-1 border-t border-emerald-200/60 dark:border-emerald-900/40">
                    <div>
                      <span className="font-semibold text-emerald-800 dark:text-emerald-400">Rationale: </span>
                      <span className="text-slate-600 dark:text-slate-300">{inv.rationale}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-emerald-800 dark:text-emerald-400">Validation Method: </span>
                      <span className="text-slate-600 dark:text-slate-300 font-mono text-[11px]">{inv.validationMethod}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 3: Stakeholder Contradictions & Trade-Off Arbitration */}
          <section id="sec-3" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-3">
              <span className="w-7 h-7 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 font-bold flex items-center justify-center text-xs">
                03
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Stakeholder Contradictions & Trade-off Arbitration
              </h2>
            </div>

            <div className="space-y-3">
              {prd.stakeholderContradictions?.map((con) => (
                <div
                  key={con.id}
                  className="p-4 rounded-2xl bg-amber-50/40 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold text-amber-900 dark:text-amber-200">
                      <Scale className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      <span>{con.stakeholderA} <span className="text-slate-400">vs.</span> {con.stakeholderB}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300">
                      {con.arbitrationStatus.replace('_', ' ')}
                    </span>
                  </div>

                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    <strong className="text-slate-900 dark:text-white">Conflict: </strong>
                    {con.conflictSummary}
                  </p>

                  <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-amber-200/80 dark:border-amber-900/60 text-xs">
                    <span className="font-bold text-indigo-600 dark:text-indigo-400 block mb-1">
                      PM Arbitration Recommendation:
                    </span>
                    <p className="text-slate-700 dark:text-slate-200">
                      {con.pmRecommendation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 4: Problem Statement & Cost of Inaction */}
          <section id="sec-4" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-3">
              <span className="w-7 h-7 rounded-lg bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 font-bold flex items-center justify-center text-xs">
                04
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Problem Statement & Cost of Inaction
              </h2>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700">
                <span className="font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-1.5">
                  Core Problem Summary
                </span>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm">
                  {prd.problemStatement?.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50">
                  <span className="font-bold text-rose-700 dark:text-rose-400 uppercase tracking-wider block mb-1">
                    Quantified Cost of Inaction
                  </span>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {prd.problemStatement?.costOfInaction}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900/50">
                  <span className="font-bold text-indigo-700 dark:text-indigo-400 uppercase tracking-wider block mb-1">
                    Urgency & Timing Driver
                  </span>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {prd.problemStatement?.urgencyDriver}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 5: Target User Personas */}
          <section id="sec-5" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-3">
              <span className="w-7 h-7 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold flex items-center justify-center text-xs">
                05
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Target User Personas
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {prd.userPersonas?.map((persona, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {persona.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{persona.role}</p>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      persona.type === 'primary'
                        ? 'bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                    }`}>
                      {persona.type} Persona
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 italic">
                    &ldquo;{persona.contextOfUse}&rdquo;
                  </p>

                  <div className="space-y-1.5 text-xs">
                    <div>
                      <span className="font-semibold text-slate-700 dark:text-slate-300">Goals: </span>
                      <ul className="list-disc list-inside text-slate-600 dark:text-slate-300">
                        {persona.goals?.map((g, i) => (
                          <li key={i}>{g}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <span className="font-semibold text-rose-600 dark:text-rose-400">Frustrations: </span>
                      <ul className="list-disc list-inside text-slate-600 dark:text-slate-300">
                        {persona.frustrations?.map((f, i) => (
                          <li key={i}>{f}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 6: Jobs-to-be-Done (JTBD) */}
          <section id="sec-6" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-3">
              <span className="w-7 h-7 rounded-lg bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300 font-bold flex items-center justify-center text-xs">
                06
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Jobs-to-be-Done (JTBD) Framework
              </h2>
            </div>

            <div className="space-y-3">
              {prd.jobsToBeDone?.map((jtbd) => (
                <div
                  key={jtbd.id}
                  className="p-4 rounded-2xl bg-violet-50/40 dark:bg-violet-950/20 border border-violet-200 dark:border-violet-900/50 space-y-2.5"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                    {jtbd.persona} Job
                  </span>
                  <blockquote className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white border-l-2 border-violet-500 pl-3">
                    &ldquo;{jtbd.statement}&rdquo;
                  </blockquote>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs pt-2 border-t border-violet-200/50 dark:border-violet-900/40">
                    <div>
                      <span className="font-bold text-slate-700 dark:text-slate-300 block">Functional Job:</span>
                      <span className="text-slate-600 dark:text-slate-400">{jtbd.functionalJob}</span>
                    </div>
                    <div>
                      <span className="font-bold text-slate-700 dark:text-slate-300 block">Emotional Job:</span>
                      <span className="text-slate-600 dark:text-slate-400">{jtbd.emotionalJob}</span>
                    </div>
                    <div>
                      <span className="font-bold text-slate-700 dark:text-slate-300 block">Social Job:</span>
                      <span className="text-slate-600 dark:text-slate-400">{jtbd.socialJob}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 7: Proposed Solution & Scope Fences */}
          <section id="sec-7" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-3">
              <span className="w-7 h-7 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold flex items-center justify-center text-xs">
                07
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Proposed Solution & Scope Fences
              </h2>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {prd.proposedSolution?.overview}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 space-y-2">
                <span className="font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider block">
                  Core In-Scope Capabilities
                </span>
                <ul className="space-y-1.5 text-slate-700 dark:text-slate-300">
                  {prd.proposedSolution?.coreCapabilities?.map((c, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50 space-y-2">
                <span className="font-bold text-rose-800 dark:text-rose-300 uppercase tracking-wider block">
                  Explicit Non-Goals (Scope Fences)
                </span>
                <ul className="space-y-1.5 text-slate-700 dark:text-slate-300">
                  {prd.proposedSolution?.explicitNonGoals?.map((ng, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-rose-500 font-bold text-xs shrink-0">✕</span>
                      <span>{ng}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* SECTION 8: Epics Breakdown & Fibonacci Story Points */}
          <section id="sec-8" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold flex items-center justify-center text-xs">
                  08
                </span>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Epics Breakdown & Fibonacci Story Points
                </h2>
              </div>
              <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 px-2.5 py-1 rounded-lg border border-indigo-200 dark:border-indigo-800">
                Total: {prd.epics?.reduce((sum, e) => sum + (e.storyPoints || 0), 0)} pts
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prd.epics?.map((epic) => (
                <div
                  key={epic.id}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      {epic.id}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        epic.priority === 'P0'
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                          : epic.priority === 'P1'
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                          : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                      }`}>
                        {epic.priority}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                        {epic.storyPoints} pts
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xs font-bold text-slate-900 dark:text-white">
                    {epic.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {epic.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 9: Functional Requirements */}
          <section id="sec-9" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-3">
              <span className="w-7 h-7 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold flex items-center justify-center text-xs">
                09
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Functional Requirements
              </h2>
            </div>

            <div className="space-y-3">
              {prd.functionalRequirements?.map((req) => (
                <div
                  key={req.id}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                        {req.id}
                      </span>
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {req.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-slate-500">
                        Epic: {req.epicId}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        req.priority === 'P0'
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                      }`}>
                        {req.priority}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {req.description}
                  </p>

                  {req.linkedInvariantIds && req.linkedInvariantIds.length > 0 && (
                    <div className="flex items-center gap-1.5 pt-1 text-[11px]">
                      <Lock className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">Linked Invariants:</span>
                      {req.linkedInvariantIds.map((invId) => (
                        <span key={invId} className="px-1.5 py-0.2 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-mono text-[10px]">
                          {invId}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 10: Acceptance Criteria in strict Gherkin format */}
          <section id="sec-10" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold flex items-center justify-center text-xs">
                  10
                </span>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Acceptance Criteria (Gherkin Scenarios)
                </h2>
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                Given / When / Then
              </span>
            </div>

            <div className="space-y-4">
              {prd.acceptanceCriteria?.map((ac) => {
                const gherkinCode = `Scenario: ${ac.scenario}\n  Given ${ac.given}\n  When ${ac.when}\n  Then ${ac.then}`;
                const isCopied = copiedGherkinId === ac.id;

                return (
                  <div
                    key={ac.id}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-900 text-slate-100 shadow-md"
                  >
                    {/* Header */}
                    <div className="px-4 py-2.5 bg-slate-800/80 border-b border-slate-700/80 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-emerald-400 font-bold">{ac.id}</span>
                        <span className="text-slate-300 font-semibold">{ac.scenario}</span>
                        <span className="text-[10px] text-slate-400 font-mono">({ac.reqId})</span>
                      </div>
                      <button
                        onClick={() => handleCopyGherkin(ac.id, gherkinCode)}
                        className="flex items-center gap-1 text-[11px] text-slate-300 hover:text-white bg-slate-700/60 px-2 py-1 rounded transition"
                      >
                        {isCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{isCopied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>

                    {/* Gherkin Code Block */}
                    <div className="p-4 font-mono text-xs space-y-1.5 leading-relaxed bg-slate-950">
                      <div>
                        <span className="text-purple-400 font-bold">Scenario:</span>{' '}
                        <span className="text-slate-200">{ac.scenario}</span>
                      </div>
                      <div className="pl-4">
                        <span className="text-blue-400 font-bold">Given</span>{' '}
                        <span className="text-slate-300">{ac.given}</span>
                      </div>
                      <div className="pl-4">
                        <span className="text-amber-400 font-bold">When</span>{' '}
                        <span className="text-slate-300">{ac.when}</span>
                      </div>
                      <div className="pl-4">
                        <span className="text-emerald-400 font-bold">Then</span>{' '}
                        <span className="text-emerald-200">{ac.then}</span>
                      </div>
                    </div>

                    {/* Edge Cases Footer */}
                    {ac.edgeCases && ac.edgeCases.length > 0 && (
                      <div className="px-4 py-2.5 bg-slate-900/90 border-t border-slate-800 text-[11px] text-slate-400 space-y-1">
                        <span className="font-semibold text-slate-300">Edge Cases & Boundary Conditions:</span>
                        <ul className="list-disc list-inside space-y-0.5 text-slate-400">
                          {ac.edgeCases.map((ec, i) => (
                            <li key={i}>{ec}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* SECTION 11: Tech Stack Alignment & Quarantined Dependency Justifications (Rule 3) */}
          <section id="sec-11" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold flex items-center justify-center text-xs">
                  11
                </span>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Tech Stack Alignment & Quarantined Dependencies
                </h2>
              </div>
              <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                Rule 3 Grounding
              </span>
            </div>

            {/* Existing Stack Mappings */}
            <div>
              <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                Existing Tech Stack Grounding
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {prd.techStackAlignment?.existingStackUsage?.map((u, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-slate-900 dark:text-white">{u.component}</span>
                      <span className="font-mono text-[10px] text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 px-2 py-0.5 rounded font-semibold">
                        {u.technology}
                      </span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 leading-snug">{u.justification}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quarantined Dependencies */}
            {prd.techStackAlignment?.quarantinedDependencies && prd.techStackAlignment.quarantinedDependencies.length > 0 && (
              <div className="pt-2">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldAlert className="w-4 h-4 text-amber-500" />
                  <h3 className="text-xs font-bold text-amber-900 dark:text-amber-300 uppercase tracking-wider">
                    Quarantined External Dependencies (Outside Declared Stack)
                  </h3>
                </div>

                <div className="space-y-3">
                  {prd.techStackAlignment.quarantinedDependencies.map((q, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                            ⚠️ QUARANTINED
                          </span>
                          <span className="text-xs font-bold text-slate-900 dark:text-white">
                            {q.toolName}
                          </span>
                          <span className="text-xs text-slate-500">({q.category})</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            q.riskRating === 'High'
                              ? 'bg-rose-100 text-rose-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}>
                            Risk: {q.riskRating}
                          </span>
                          <button
                            onClick={() => scrollToSection('sec-15')}
                            className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold hover:underline flex items-center gap-1"
                          >
                            <span>Jump to Spike ({q.architectureSpikeRef})</span>
                            <ExternalLink className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-amber-200/60 dark:border-amber-900/40">
                          <span className="font-semibold text-slate-700 dark:text-slate-300 block">Maintenance & License Cost:</span>
                          <span className="text-slate-600 dark:text-slate-400">{q.maintenanceCost}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-amber-200/60 dark:border-amber-900/40">
                          <span className="font-semibold text-slate-700 dark:text-slate-300 block">Zero-Tool In-House Fallback:</span>
                          <span className="text-slate-600 dark:text-slate-400">{q.zeroToolFallback}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* SECTION 12: Risks & Assumptions Matrix */}
          <section id="sec-12" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-3">
              <span className="w-7 h-7 rounded-lg bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 font-bold flex items-center justify-center text-xs">
                12
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Risks & Assumptions Matrix
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-400 uppercase tracking-wider font-semibold">
                    <th className="pb-2">Risk Description</th>
                    <th className="pb-2">Likelihood</th>
                    <th className="pb-2">Impact</th>
                    <th className="pb-2">Mitigation Strategy</th>
                    <th className="pb-2">Owner</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {prd.risksAndAssumptions?.map((r) => (
                    <tr key={r.id} className="text-slate-700 dark:text-slate-300">
                      <td className="py-3 font-semibold text-slate-900 dark:text-white pr-3">
                        {r.risk}
                      </td>
                      <td className="py-3 pr-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          r.likelihood === 'High' ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}>
                          {r.likelihood}
                        </span>
                      </td>
                      <td className="py-3 pr-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          r.impact === 'High' ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}>
                          {r.impact}
                        </span>
                      </td>
                      <td className="py-3 pr-3 leading-relaxed text-slate-600 dark:text-slate-400 max-w-xs">
                        {r.mitigation}
                      </td>
                      <td className="py-3 font-mono text-[11px] text-slate-500">
                        {r.owner}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* SECTION 13: Success Metrics & Telemetry */}
          <section id="sec-13" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-3">
              <span className="w-7 h-7 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold flex items-center justify-center text-xs">
                13
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Success Metrics & Telemetry
              </h2>
            </div>

            {/* North Star Metric Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/30 border border-emerald-200 dark:border-emerald-900/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block mb-1">
                  ⭐ North Star Metric
                </span>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {prd.successMetrics?.northStar?.name}
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Target Horizon: {prd.successMetrics?.northStar?.timeHorizon}
                </span>
              </div>
              <div className="px-4 py-2 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-emerald-300 dark:border-emerald-800 text-center">
                <span className="text-xs text-slate-400 font-medium block">Target Goal</span>
                <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">
                  {prd.successMetrics?.northStar?.target}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2">
                <span className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                  L1 Input Metrics
                </span>
                <ul className="space-y-1.5">
                  {prd.successMetrics?.inputMetrics?.map((m, i) => (
                    <li key={i} className="flex justify-between gap-2 border-b border-slate-200/60 dark:border-slate-700/60 pb-1">
                      <span className="text-slate-600 dark:text-slate-400">{m.name}</span>
                      <strong className="text-indigo-600 dark:text-indigo-400">{m.target}</strong>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2">
                <span className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                  L2 Output Metrics
                </span>
                <ul className="space-y-1.5">
                  {prd.successMetrics?.outputMetrics?.map((m, i) => (
                    <li key={i} className="flex justify-between gap-2 border-b border-slate-200/60 dark:border-slate-700/60 pb-1">
                      <span className="text-slate-600 dark:text-slate-400">{m.name}</span>
                      <strong className="text-emerald-600 dark:text-emerald-400">{m.target}</strong>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2">
                <span className="font-bold text-rose-700 dark:text-rose-400 uppercase tracking-wider block">
                  🛡️ Guardrail Metrics
                </span>
                <ul className="space-y-1.5">
                  {prd.successMetrics?.guardrailMetrics?.map((m, i) => (
                    <li key={i} className="flex justify-between gap-2 border-b border-slate-200/60 dark:border-slate-700/60 pb-1">
                      <span className="text-slate-600 dark:text-slate-400">{m.name}</span>
                      <strong className="text-rose-600 dark:text-rose-400 font-mono text-[11px]">{m.threshold}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* SECTION 14: MVP vs. Phase 2 vs. Out-of-Scope Roadmap */}
          <section id="sec-14" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-3">
              <span className="w-7 h-7 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold flex items-center justify-center text-xs">
                14
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Roadmap & Phased Releases
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              {prd.roadmap?.map((phase, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border space-y-2.5 ${
                    phase.phase === 'MVP'
                      ? 'bg-indigo-50/60 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-800'
                      : phase.phase === 'Phase 2'
                      ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700'
                      : 'bg-rose-50/30 dark:bg-rose-950/10 border-rose-200 dark:border-rose-900/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 dark:text-white text-sm">
                      {phase.phase}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500">{phase.timeline}</span>
                  </div>

                  <p className="text-slate-600 dark:text-slate-400 italic">
                    {phase.rationale}
                  </p>

                  <ul className="space-y-1 text-slate-700 dark:text-slate-300 pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                    {phase.deliverables?.map((d, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-indigo-500 font-bold">•</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 15: Suggested Research Questions & Architecture Quarantine Spikes */}
          <section id="sec-15" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 font-bold flex items-center justify-center text-xs">
                  15
                </span>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Research Questions & Architecture Spikes
                </h2>
              </div>
              <span className="text-xs text-amber-600 dark:text-amber-400 font-semibold">
                Proof-of-Concept Gates
              </span>
            </div>

            <div className="space-y-4">
              {prd.researchSpikes?.map((spike) => (
                <div
                  key={spike.id}
                  className={`p-5 rounded-2xl border space-y-3 ${
                    spike.isQuarantineSpike
                      ? 'bg-amber-50/50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900/60'
                      : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {spike.isQuarantineSpike && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-200">
                          QUARANTINE SPIKE
                        </span>
                      )}
                      <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                        {spike.title}
                      </h3>
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-500 bg-white dark:bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700">
                      Timebox: {spike.timeboxDays} Days
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div>
                      <span className="font-bold text-slate-800 dark:text-slate-200">Testable Hypothesis: </span>
                      <p className="text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                        {spike.hypothesis}
                      </p>
                    </div>
                    <div>
                      <span className="font-bold text-slate-800 dark:text-slate-200">Proof-of-Concept Testing Method: </span>
                      <p className="text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed font-mono text-[11px]">
                        {spike.pocTestingMethod}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};
