import React from 'react';
import { CompanyContext, ProjectArchetype, RawInput } from '../types';
import { ARCHETYPE_CONFIG } from './ArchetypeBadge';
import { 
  Sparkles, 
  Layers, 
  HelpCircle,
  FileText,
  AlertTriangle,
  Lightbulb
} from 'lucide-react';

interface InputCaptureSectionProps {
  rawInput: RawInput;
  setRawInput: React.Dispatch<React.SetStateAction<RawInput>>;
  companyContext: CompanyContext;
  onOpenContext: () => void;
  onSynthesize: () => void;
  isGenerating: boolean;
  onLoadPreset: (presetId: string) => void;
}

export const InputCaptureSection: React.FC<InputCaptureSectionProps> = ({
  rawInput,
  setRawInput,
  companyContext,
  onOpenContext,
  onSynthesize,
  isGenerating,
  onLoadPreset,
}) => {
  const currentArchetypeConfig = ARCHETYPE_CONFIG[rawInput.archetype];

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6">
      {/* Title & Subheading */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold border border-indigo-200 dark:border-indigo-800 mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Autonomous 15-Section PRD Synthesis Engine</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight sm:text-4xl">
          Transform Rough Ideas into Sprint-Ready Specs
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Adversarially grounded in your tech stack with non-negotiable stakeholder invariants, trade-off arbitration, and Fibonacci-scored epics.
        </p>
      </div>

      {/* Quick Presets Bar */}
      <div className="mb-6 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Instant Preloaded Templates:
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              id="btn-quick-fintech"
              onClick={() => onLoadPreset('fintech-fraud')}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 transition"
            >
              FinTech Fraud Gateway (Compliance)
            </button>
            <button
              id="btn-quick-saas"
              onClick={() => onLoadPreset('b2b-saas-rbac')}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 transition"
            >
              B2B SaaS RBAC (Architecture)
            </button>
          </div>
        </div>
      </div>

      {/* Main Input Form Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
        {/* Step 1: Archetype Selection (Rule 1) */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                Rule 1: Archetype Contextualization
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Select Project Archetype
              </h3>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
              Calibrates strategic fit scoring
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {(Object.keys(ARCHETYPE_CONFIG) as ProjectArchetype[]).map((archKey) => {
              const cfg = ARCHETYPE_CONFIG[archKey];
              const isSelected = rawInput.archetype === archKey;
              const Icon = cfg.icon;

              return (
                <button
                  key={archKey}
                  type="button"
                  id={`archetype-chip-${archKey}`}
                  onClick={() => setRawInput({ ...rawInput, archetype: archKey })}
                  className={`p-3.5 rounded-xl text-left border transition-all relative flex flex-col justify-between ${
                    isSelected
                      ? `ring-2 ring-indigo-600 dark:ring-indigo-500 ${cfg.bg} ${cfg.border} shadow-sm`
                      : 'bg-white dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className={`p-1.5 rounded-lg ${cfg.bg} ${cfg.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {cfg.label}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                      {cfg.sublabel}
                    </p>
                  </div>
                  {isSelected && (
                    <div className="mt-2 pt-2 border-t border-indigo-200/60 dark:border-indigo-800/60">
                      <span className="text-[10px] font-semibold text-indigo-700 dark:text-indigo-300 block">
                        ✓ Selected Archetype
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Archetype Rationale Explanation */}
          <div className="mt-3.5 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-start gap-2.5">
            <currentArchetypeConfig.icon className={`w-4 h-4 ${currentArchetypeConfig.color} shrink-0 mt-0.5`} />
            <div className="text-xs text-slate-600 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white font-semibold">Strategic Calibration: </strong>
              {currentArchetypeConfig.calibrationNote}
            </div>
          </div>
        </div>

        {/* Step 2: Form Inputs */}
        <div className="p-6 space-y-5">
          {/* Title & Input Type */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Feature / Project Title
              </label>
              <input
                id="input-prd-title"
                type="text"
                value={rawInput.title}
                onChange={(e) => setRawInput({ ...rawInput, title: e.target.value })}
                placeholder="e.g. Real-Time Fraud Prevention Gateway"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:outline-hidden text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Input Format
              </label>
              <select
                id="select-input-type"
                value={rawInput.inputType}
                onChange={(e) =>
                  setRawInput({
                    ...rawInput,
                    inputType: e.target.value as RawInput['inputType'],
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:outline-hidden text-sm"
              >
                <option value="problem">Problem Statement</option>
                <option value="meeting_notes">Meeting Transcript / Notes</option>
                <option value="feature_request">Customer Feature Request</option>
                <option value="customer_feedback">Unstructured Feedback</option>
              </select>
            </div>
          </div>

          {/* Raw Text Content */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Unstructured Content / Problem Description
              </label>
              <span className="text-xs text-slate-400">
                Paste rough notes, PRDs, transcripts or goals
              </span>
            </div>
            <textarea
              id="textarea-raw-content"
              rows={6}
              value={rawInput.rawText}
              onChange={(e) => setRawInput({ ...rawInput, rawText: e.target.value })}
              placeholder="Paste raw notes, user problem, customer complaints, latency SLA requirements, or architecture ideas here..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:outline-hidden text-sm font-mono leading-relaxed"
            />
          </div>

          {/* Timeline & Constraints */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Constraints, SLAs, Deadlines & Invariant Hints (Optional)
            </label>
            <input
              id="input-constraints-timeline"
              type="text"
              value={rawInput.constraintsAndTimeline || ''}
              onChange={(e) =>
                setRawInput({ ...rawInput, constraintsAndTimeline: e.target.value })
              }
              placeholder="e.g. Sub-150ms p99 latency SLA; zero breaking changes to /v2/charge; launch by end of Q3"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:outline-hidden text-sm"
            />
          </div>

          {/* Tech Stack Grounding Overview */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Target Company Tech Stack:
                </span>
                <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                  {companyContext.name}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {companyContext.techStack.join(', ')} ({companyContext.techStackPreference} preference)
              </p>
            </div>
            <button
              id="btn-edit-grounding-stack"
              type="button"
              onClick={onOpenContext}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline shrink-0"
            >
              Modify Grounding Stack →
            </button>
          </div>
        </div>

        {/* Action Button & Status */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900/80 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <FileText className="w-4 h-4 text-slate-400" />
            <span>Generates complete 15-section sprint specification</span>
          </div>

          <button
            id="btn-synthesize-prd"
            type="button"
            disabled={isGenerating || !rawInput.title.trim() || !rawInput.rawText.trim()}
            onClick={onSynthesize}
            className="w-full sm:w-auto px-7 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm shadow-md shadow-indigo-200 dark:shadow-none flex items-center justify-center gap-2.5 transition transform active:scale-95"
          >
            {isGenerating ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Synthesizing Sprint PRD...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Synthesize Sprint-Ready PRD</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
