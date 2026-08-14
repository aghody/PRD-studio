import React, { useState } from 'react';
import { CompanyContext, PersonaCritique, PRDDocument, PRDVersionHistoryItem, RawInput } from './types';
import { PRESETS } from './data/presets';
import { Header } from './components/Header';
import { InputCaptureSection } from './components/InputCaptureSection';
import { PRDViewer } from './components/PRDViewer';
import { StakeholderChallengerTab } from './components/StakeholderChallengerTab';
import { CompanyContextModal } from './components/CompanyContextModal';
import { VersionHistoryModal } from './components/VersionHistoryModal';
import { ExportModal } from './components/ExportModal';
import { StrategicGatekeeperModal } from './components/StrategicGatekeeperModal';
import { useServerConnectionMonitor } from './hooks/useServerConnectionMonitor';
import { WifiOff, RefreshCw } from 'lucide-react';

export default function App() {
  const initialPreset = PRESETS[0];

  // Server health connection monitor hook
  const serverConnection = useServerConnectionMonitor(15000);

  const [companyContext, setCompanyContext] = useState<CompanyContext>(initialPreset.companyContext);
  const [rawInput, setRawInput] = useState<RawInput>(initialPreset.rawInput);
  const [currentPRD, setCurrentPRD] = useState<PRDDocument | null>(initialPreset.initialPRD);
  const [activeTab, setActiveTab] = useState<'prd' | 'challenger' | 'input'>('prd');

  const [versionHistory, setVersionHistory] = useState<PRDVersionHistoryItem[]>([
    {
      version: initialPreset.initialPRD.version,
      timestamp: initialPreset.initialPRD.createdAt,
      author: 'PRD Studio Initial Synthesis',
      changeSummary: 'Initial comprehensive 15-section PRD generated with PCI-DSS invariants and Redis velocity architecture.',
      snapshot: initialPreset.initialPRD,
    },
  ]);

  // Modal States
  const [isContextModalOpen, setIsContextModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isGatekeeperModalOpen, setIsGatekeeperModalOpen] = useState(false);
  const [pendingPRD, setPendingPRD] = useState<PRDDocument | null>(null);

  // Loading States
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPatching, setIsPatching] = useState(false);
  const [toastMessage, setToastMessage] = useState<{ title: string; desc?: string; type: 'success' | 'info' | 'error' } | null>(null);

  const showToast = (title: string, desc?: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToastMessage({ title, desc, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleSelectPreset = (presetId: string) => {
    const preset = PRESETS.find((p) => p.id === presetId);
    if (preset) {
      setCompanyContext(preset.companyContext);
      setRawInput(preset.rawInput);
      setCurrentPRD(preset.initialPRD);
      setVersionHistory([
        {
          version: preset.initialPRD.version,
          timestamp: preset.initialPRD.createdAt,
          author: `${preset.name} Preset`,
          changeSummary: `Loaded ${preset.name} with pre-calibrated invariants and tech stack grounding.`,
          snapshot: preset.initialPRD,
        },
      ]);
      setActiveTab('prd');
      showToast('Loaded Preset Specification', preset.name, 'success');
    }
  };

  const handleSynthesizePRD = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/generate-prd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ companyContext, rawInput }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to synthesize PRD');
      }

      const generatedPRD: PRDDocument = data.prd;

      // Check Strategic Gatekeeper threshold (< 50%)
      if (generatedPRD.strategicAlignmentScore < 50) {
        setPendingPRD(generatedPRD);
        setIsGatekeeperModalOpen(true);
      } else {
        commitNewPRD(generatedPRD, 'Initial Synthesis');
      }
    } catch (err: any) {
      showToast('Synthesis Error', err.message || 'Failed to generate PRD', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const commitNewPRD = (newPRD: PRDDocument, triggerReason: string) => {
    setCurrentPRD(newPRD);
    setVersionHistory((prev) => [
      {
        version: newPRD.version,
        timestamp: new Date().toISOString(),
        author: triggerReason,
        changeSummary: `PRD ${newPRD.version} created for "${newPRD.title}" (${newPRD.archetype} archetype).`,
        snapshot: newPRD,
      },
      ...prev,
    ]);
    setActiveTab('prd');
    showToast('Sprint-Ready PRD Synthesized', `${newPRD.title} (${newPRD.version})`, 'success');
  };

  const handleApplyCritiquePatch = async (critique: PersonaCritique) => {
    if (!currentPRD) return;
    setIsPatching(true);
    try {
      const res = await fetch('/api/patch-prd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prd: currentPRD, critique }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to apply patch');
      }

      const patchedPRD: PRDDocument = data.prd;
      const changeSummary: string = data.changeSummary || `Applied patch for ${critique.personaTitle}`;

      setCurrentPRD(patchedPRD);
      setVersionHistory((prev) => [
        {
          version: patchedPRD.version,
          timestamp: new Date().toISOString(),
          author: critique.personaTitle,
          changeSummary,
          snapshot: patchedPRD,
        },
        ...prev,
      ]);

      showToast(
        `AI Patch Applied (${patchedPRD.version})`,
        `Resolved ${critique.personaTitle} critique while preserving all ${patchedPRD.stakeholderInvariants?.length} invariants.`,
        'success'
      );
    } catch (err: any) {
      showToast('Patch Failed', err.message || 'Error applying patch', 'error');
      throw err;
    } finally {
      setIsPatching(false);
    }
  };

  const handleRollbackVersion = (snapshot: PRDDocument) => {
    setCurrentPRD(snapshot);
    showToast('Rolled Back Version', `PRD active version restored to ${snapshot.version}`, 'info');
  };

  const handleNewPRD = () => {
    setRawInput({
      title: '',
      inputType: 'problem',
      archetype: 'user_facing',
      rawText: '',
      constraintsAndTimeline: '',
    });
    setActiveTab('input');
    showToast('Drafting New PRD', 'Select an archetype and enter raw notes.', 'info');
  };

  return (
    <div className="min-h-screen bg-slate-100/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors selection:bg-indigo-500 selection:text-white">
      {/* Top Navigation Header */}
      <Header
        currentPRD={currentPRD}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenContext={() => setIsContextModalOpen(true)}
        onOpenHistory={() => setIsHistoryModalOpen(true)}
        onOpenExport={() => setIsExportModalOpen(true)}
        onNewPRD={handleNewPRD}
        onSelectPreset={handleSelectPreset}
        connectionState={serverConnection}
      />

      {/* Disconnection Alert Banner */}
      {serverConnection.status === 'disconnected' && (
        <div 
          id="banner-server-disconnected"
          className="bg-rose-500/10 border-b border-rose-500/30 text-rose-300 px-4 py-2 text-xs flex items-center justify-between z-20"
        >
          <div className="flex items-center gap-2 max-w-4xl mx-auto w-full justify-between">
            <div className="flex items-center gap-2">
              <WifiOff className="w-4 h-4 text-rose-400 shrink-0" />
              <span>
                <strong>Backend connection unreachable:</strong> Auto-reconnecting silently{' '}
                {serverConnection.nextRetrySeconds !== null && serverConnection.nextRetrySeconds > 0 ? (
                  <span className="font-semibold text-rose-200">
                    in {serverConnection.nextRetrySeconds}s (backoff retry #{serverConnection.consecutiveFailures || 1})
                  </span>
                ) : (
                  <span className="font-semibold text-rose-200">now...</span>
                )}
                . PRD generation & critique patches will resume automatically once connected.
              </span>
            </div>
            <button
              id="btn-banner-reconnect"
              onClick={serverConnection.recheck}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs shrink-0 transition"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Retry Now</span>
            </button>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className={`p-4 rounded-2xl shadow-xl border flex items-start gap-3 max-w-md ${
            toastMessage.type === 'error'
              ? 'bg-rose-900 text-white border-rose-700'
              : toastMessage.type === 'info'
              ? 'bg-slate-900 text-white border-slate-700'
              : 'bg-emerald-900 text-white border-emerald-700'
          }`}>
            <div className="w-2 h-2 rounded-full bg-white mt-1.5 shrink-0" />
            <div>
              <h4 className="text-xs font-bold">{toastMessage.title}</h4>
              {toastMessage.desc && (
                <p className="text-xs text-slate-200 mt-0.5 leading-snug">{toastMessage.desc}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main View Area */}
      <div className="flex-1">
        {activeTab === 'input' && (
          <InputCaptureSection
            rawInput={rawInput}
            setRawInput={setRawInput}
            companyContext={companyContext}
            onOpenContext={() => setIsContextModalOpen(true)}
            onSynthesize={handleSynthesizePRD}
            isGenerating={isGenerating}
            onLoadPreset={handleSelectPreset}
          />
        )}

        {activeTab === 'prd' && currentPRD && (
          <PRDViewer
            prd={currentPRD}
            onJumpToChallenger={() => setActiveTab('challenger')}
          />
        )}

        {activeTab === 'challenger' && currentPRD && (
          <StakeholderChallengerTab
            prd={currentPRD}
            onApplyPatch={handleApplyCritiquePatch}
            isPatching={isPatching}
          />
        )}
      </div>

      {/* Modals */}
      <CompanyContextModal
        isOpen={isContextModalOpen}
        onClose={() => setIsContextModalOpen(false)}
        context={companyContext}
        onSave={(updated) => {
          setCompanyContext(updated);
          showToast('Company Grounding Saved', `${updated.name} stack updated.`, 'success');
        }}
      />

      <VersionHistoryModal
        isOpen={isHistoryModalOpen}
        onClose={() => setIsHistoryModalOpen(false)}
        history={versionHistory}
        currentVersion={currentPRD?.version || 'v1.0'}
        onRollback={handleRollbackVersion}
      />

      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        prd={currentPRD}
      />

      <StrategicGatekeeperModal
        isOpen={isGatekeeperModalOpen}
        prd={pendingPRD}
        onProceedAnyway={() => {
          if (pendingPRD) {
            commitNewPRD(pendingPRD, 'Overridden by User');
            setIsGatekeeperModalOpen(false);
          }
        }}
        onRefineInput={() => {
          setIsGatekeeperModalOpen(false);
          setActiveTab('input');
        }}
      />
    </div>
  );
}
