import React from 'react';
import { PRDDocument } from '../types';
import { ARCHETYPE_CONFIG } from './ArchetypeBadge';
import { AlertTriangle, ArrowRight, RefreshCw, XCircle } from 'lucide-react';

interface StrategicGatekeeperModalProps {
  isOpen: boolean;
  prd: PRDDocument | null;
  onProceedAnyway: () => void;
  onRefineInput: () => void;
}

export const StrategicGatekeeperModal: React.FC<StrategicGatekeeperModalProps> = ({
  isOpen,
  prd,
  onProceedAnyway,
  onRefineInput,
}) => {
  if (!isOpen || !prd) return null;

  const archetypeConfig = ARCHETYPE_CONFIG[prd.archetype];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-rose-200 dark:border-rose-900/60 overflow-hidden">
        {/* Header Alert */}
        <div className="p-6 bg-rose-50/70 dark:bg-rose-950/40 border-b border-rose-100 dark:border-rose-900/40">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-rose-100 dark:bg-rose-900/60 text-rose-600 dark:text-rose-400">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                Strategic Gatekeeper Warning
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Low Strategic Alignment Detected ({prd.strategicAlignmentScore}%)
              </h3>
            </div>
          </div>
        </div>

        {/* Details & Mismatch Analysis */}
        <div className="p-6 space-y-4 text-sm">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Declared Archetype
              </span>
              <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${archetypeConfig.bg} ${archetypeConfig.color}`}>
                {archetypeConfig.label}
              </span>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300">
              {archetypeConfig.calibrationNote}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Alignment Analysis & Missing Synergy:
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-amber-50 dark:bg-amber-950/30 p-3 rounded-xl border border-amber-200 dark:border-amber-900/60">
              {prd.strategicAlignmentExplanation || 'The proposed scope diverges significantly from the declared company OKRs and does not meet foundational threshold criteria for this archetype.'}
            </p>
          </div>

          <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1">
            <p className="font-semibold text-slate-700 dark:text-slate-300">
              Gatekeeper Recommendation:
            </p>
            <p>
              Reframe the proposal around key OKRs or switch to a more fitting archetype (e.g. <em>Internal Operations</em> or <em>Technical Architecture</em>) before proceeding to sprint planning.
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3">
          <button
            id="btn-refine-input-gatekeeper"
            type="button"
            onClick={onRefineInput}
            className="px-4 py-2 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm flex items-center gap-1.5 transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refine Input / Archetype</span>
          </button>
          <button
            id="btn-proceed-anyway-gatekeeper"
            type="button"
            onClick={onProceedAnyway}
            className="px-4 py-2 text-xs font-semibold rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            Proceed Anyway
          </button>
        </div>
      </div>
    </div>
  );
};
