import React, { useState, useEffect } from 'react';
import { PRDDocument } from '../types';
import { Download, Copy, Check, X, FileText, CheckCircle2, Code2 } from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  prd: PRDDocument | null;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  prd,
}) => {
  const [selectedFormat, setSelectedFormat] = useState<'jira' | 'linear' | 'markdown' | 'json'>('jira');
  const [exportContent, setExportContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen && prd) {
      fetchExportContent(selectedFormat);
    }
  }, [isOpen, prd, selectedFormat]);

  const fetchExportContent = async (format: string) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/export-prd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prd, format }),
      });
      const data = await res.json();
      setExportContent(data.content || '');
    } catch (err) {
      console.error('Error fetching export content:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(exportContent);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleDownload = () => {
    const extensions: Record<string, string> = {
      jira: 'txt',
      linear: 'md',
      markdown: 'md',
      json: 'json',
    };
    const blob = new Blob([exportContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${prd?.title.toLowerCase().replace(/[^a-z0-9]/g, '-') || 'prd'}-${selectedFormat}.${extensions[selectedFormat]}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!isOpen || !prd) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Export Sprint Specification
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Ready-to-paste formats for Jira, Linear, Confluence, Notion, or CI/CD pipelines.
              </p>
            </div>
          </div>
          <button
            id="close-export-modal"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Format Tabs & Action Bar */}
        <div className="px-6 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
            {[
              { id: 'jira', label: 'Jira Tickets' },
              { id: 'linear', label: 'Linear Markdown' },
              { id: 'markdown', label: 'Full Markdown' },
              { id: 'json', label: 'Raw JSON' },
            ].map((tab) => (
              <button
                key={tab.id}
                id={`tab-export-${tab.id}`}
                onClick={() => setSelectedFormat(tab.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedFormat === tab.id
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              id="btn-copy-export-content"
              onClick={handleCopy}
              disabled={isLoading}
              className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-1.5 shadow-2xs transition"
            >
              {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{isCopied ? 'Copied to Clipboard' : 'Copy All'}</span>
            </button>

            <button
              id="btn-download-export-file"
              onClick={handleDownload}
              disabled={isLoading}
              className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs flex items-center gap-1.5 transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download File</span>
            </button>
          </div>
        </div>

        {/* Content Viewer */}
        <div className="p-6 overflow-y-auto flex-1 bg-slate-950 font-mono text-xs text-slate-200">
          {isLoading ? (
            <div className="flex items-center justify-center py-20 gap-2 text-slate-400">
              <span className="w-4 h-4 border-2 border-slate-500 border-t-indigo-500 rounded-full animate-spin" />
              <span>Formatting {selectedFormat.toUpperCase()} markup...</span>
            </div>
          ) : (
            <pre className="whitespace-pre-wrap leading-relaxed">
              {exportContent}
            </pre>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex items-center justify-between text-xs text-slate-500">
          <span>{exportContent.length} characters</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-semibold rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
