import React, { useState } from 'react';
import { CompanyContext } from '../types';
import { Building2, X, Plus, Trash2, ShieldAlert, Check } from 'lucide-react';

interface CompanyContextModalProps {
  isOpen: boolean;
  onClose: () => void;
  context: CompanyContext;
  onSave: (updatedContext: CompanyContext) => void;
}

export const CompanyContextModal: React.FC<CompanyContextModalProps> = ({
  isOpen,
  onClose,
  context,
  onSave,
}) => {
  const [formData, setFormData] = useState<CompanyContext>(context);
  const [newOkr, setNewOkr] = useState('');
  const [newTech, setNewTech] = useState('');

  if (!isOpen) return null;

  const handleAddOkr = () => {
    if (newOkr.trim()) {
      setFormData({
        ...formData,
        okrs: [...formData.okrs, newOkr.trim()],
      });
      setNewOkr('');
    }
  };

  const handleRemoveOkr = (index: number) => {
    setFormData({
      ...formData,
      okrs: formData.okrs.filter((_, i) => i !== index),
    });
  };

  const handleAddTech = () => {
    if (newTech.trim()) {
      setFormData({
        ...formData,
        techStack: [...formData.techStack, newTech.trim()],
      });
      setNewTech('');
    }
  };

  const handleRemoveTech = (index: number) => {
    setFormData({
      ...formData,
      techStack: formData.techStack.filter((_, i) => i !== index),
    });
  };

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Company Context & Tech Stack Grounding
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Rule 3: Technical requirements will strictly ground in your declared stack.
              </p>
            </div>
          </div>
          <button
            id="close-company-context-modal"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Form */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm">
          {/* Company Name & Domain */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Company / Organization Name
              </label>
              <input
                id="input-company-name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:outline-hidden text-sm"
                placeholder="e.g. ApexPay Technologies"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Industry Domain
              </label>
              <input
                id="input-company-domain"
                type="text"
                value={formData.domain}
                onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:outline-hidden text-sm"
                placeholder="e.g. FinTech / Payments & Risk"
              />
            </div>
          </div>

          {/* Mission */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Company Mission & Core Value Proposition
            </label>
            <textarea
              id="input-company-mission"
              rows={2}
              value={formData.mission}
              onChange={(e) => setFormData({ ...formData, mission: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:outline-hidden text-sm"
              placeholder="e.g. Democratize zero-fraud borderless enterprise payments and instant settlement."
            />
          </div>

          {/* OKRs */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Strategic OKRs / Key Results (Evaluated in Section 1)
            </label>
            <div className="space-y-2 mb-3">
              {formData.okrs.map((okr, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
                >
                  <span className="text-xs text-slate-700 dark:text-slate-300">{okr}</span>
                  <button
                    onClick={() => handleRemoveOkr(idx)}
                    className="text-slate-400 hover:text-rose-500 transition p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                id="input-new-okr"
                type="text"
                value={newOkr}
                onChange={(e) => setNewOkr(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddOkr()}
                placeholder="Add OKR (e.g. Maintain sub-180ms p99 latency SLA)"
                className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
              />
              <button
                id="btn-add-okr"
                type="button"
                onClick={handleAddOkr}
                className="px-3 py-2 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 flex items-center gap-1 transition"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Declared Tech Stack & Services
              </label>
              <span className="text-[11px] text-indigo-600 dark:text-indigo-400 font-medium">
                Non-stack tools will be quarantined
              </span>
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              {formData.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800"
                >
                  {tech}
                  <button
                    onClick={() => handleRemoveTech(idx)}
                    className="hover:text-rose-500 transition"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                id="input-new-tech"
                type="text"
                value={newTech}
                onChange={(e) => setNewTech(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddTech()}
                placeholder="Add technology (e.g. PostgreSQL, Redis Enterprise, Kafka, Node.js)"
                className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
              />
              <button
                id="btn-add-tech"
                type="button"
                onClick={handleAddTech}
                className="px-3 py-2 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 flex items-center gap-1 transition"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
          </div>

          {/* Tech Stack Preference Weighting */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
              Tech Stack Grounding Strictness
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                {
                  value: 'strong',
                  label: 'Strong / Strict',
                  desc: 'High friction on new tools. Heavy bias toward existing infrastructure.',
                },
                {
                  value: 'moderate',
                  label: 'Moderate',
                  desc: 'Balanced. Open to lightweight libraries if fallback exists.',
                },
                {
                  value: 'flexible',
                  label: 'Flexible / Spike-Driven',
                  desc: 'Permits modern industry tools with mandatory Architecture Spikes.',
                },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    setFormData({
                      ...formData,
                      techStackPreference: opt.value as 'strong' | 'moderate' | 'flexible',
                    })
                  }
                  className={`p-3 rounded-xl text-left border transition-all ${
                    formData.techStackPreference === opt.value
                      ? 'border-indigo-600 dark:border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/30'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/40 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-xs text-slate-900 dark:text-white">
                      {opt.label}
                    </span>
                    {formData.techStackPreference === opt.value && (
                      <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                    {opt.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Rule 3 Notice */}
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
              <strong>Rule 3 Enforcement:</strong> Any proposed tool not in this list will automatically be assigned <code>quarantineStatus: &apos;quarantined&apos;</code> in Section 11 and paired with a Section 15 Architecture Spike.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            Cancel
          </button>
          <button
            id="btn-save-company-context"
            type="button"
            onClick={handleSave}
            className="px-5 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition"
          >
            Save Context & Grounding
          </button>
        </div>
      </div>
    </div>
  );
};
