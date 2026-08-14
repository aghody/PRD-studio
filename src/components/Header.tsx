import React, { useState, useRef, useEffect } from 'react';
import { PRDDocument } from '../types';
import { 
  FileText, 
  History, 
  Download, 
  Building2, 
  PlusCircle, 
  Sparkles,
  ShieldCheck,
  MoreVertical,
  Wifi,
  WifiOff,
  RefreshCw,
  Check,
  ChevronRight,
  Layers,
  Zap,
  SlidersHorizontal,
  X
} from 'lucide-react';
import { ARCHETYPE_CONFIG } from './ArchetypeBadge';
import { PRESETS } from '../data/presets';

export interface ServerConnectionState {
  status: 'connected' | 'checking' | 'disconnected';
  latencyMs: number | null;
  lastChecked: Date | null;
  geminiConfigured: boolean | null;
  consecutiveFailures?: number;
  nextRetrySeconds?: number | null;
  recheck: () => void;
}

interface HeaderProps {
  currentPRD: PRDDocument | null;
  activeTab: 'prd' | 'challenger' | 'input';
  setActiveTab: (tab: 'prd' | 'challenger' | 'input') => void;
  onOpenContext: () => void;
  onOpenHistory: () => void;
  onOpenExport: () => void;
  onNewPRD: () => void;
  onSelectPreset: (presetId: string) => void;
  connectionState?: ServerConnectionState;
}

export const Header: React.FC<HeaderProps> = ({
  currentPRD,
  activeTab,
  setActiveTab,
  onOpenContext,
  onOpenHistory,
  onOpenExport,
  onNewPRD,
  onSelectPreset,
  connectionState,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const archetypeConfig = currentPRD ? ARCHETYPE_CONFIG[currentPRD.archetype] : null;

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMenuOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header 
      id="main-app-header"
      className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800/90 transition-colors shadow-xs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Left: Spacious Brand & Current PRD Details (App Name, Version, Type, PRD Name) */}
          <div className="flex items-center gap-3.5 min-w-0 flex-1 overflow-hidden py-1">
            {/* App Name: "PRD Studio Enterprise" with ample spacing */}
            <div 
              id="brand-logo"
              onClick={() => setActiveTab(currentPRD ? 'prd' : 'input')}
              className="flex items-center gap-2.5 cursor-pointer shrink-0 select-none group"
              title="PRD Studio Enterprise - Home"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 flex items-center justify-center text-white shadow-xs shadow-indigo-200 dark:shadow-none group-hover:scale-105 transition-transform shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-base tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
                  PRD Studio
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800/60 shrink-0">
                  Enterprise
                </span>
              </div>
            </div>

            {/* PRD Metadata Section (Version, Type, PRD Name) */}
            {currentPRD && (
              <div 
                id="header-prd-details"
                className="flex items-center gap-2.5 pl-3 border-l border-slate-200 dark:border-slate-800 min-w-0 overflow-hidden"
              >
                {/* Version Badge */}
                <span 
                  id="header-prd-version"
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shrink-0"
                  title={`Specification Version: ${currentPRD.version}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {currentPRD.version}
                </span>

                {/* Type (Archetype) Badge */}
                {archetypeConfig && (
                  <span 
                    id="header-prd-type"
                    className={`hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${archetypeConfig.bg} ${archetypeConfig.color} ${archetypeConfig.border} border shrink-0`}
                    title={`Archetype: ${archetypeConfig.label}`}
                  >
                    <archetypeConfig.icon className="w-3 h-3" />
                    <span>{archetypeConfig.label}</span>
                  </span>
                )}

                {/* PRD Name */}
                <span 
                  id="header-prd-title"
                  className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate min-w-0 max-w-[200px] md:max-w-[320px] lg:max-w-[460px]"
                  title={currentPRD.title}
                >
                  {currentPRD.title}
                </span>
              </div>
            )}
          </div>

          {/* Right: Export Button & Universal More Options Menu Button */}
          <div className="flex items-center gap-2 shrink-0 relative">
            
            {/* Export Button */}
            {currentPRD && (
              <button
                id="btn-export-prd"
                onClick={onOpenExport}
                className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 shadow-xs transition"
                title="Export PRD (Jira, Linear Markdown, Full Spec, JSON)"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export</span>
              </button>
            )}

            {/* Universally Recognizable More Options Menu Button */}
            <div className="relative">
              <button
                ref={buttonRef}
                id="btn-more-options"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                aria-expanded={isMenuOpen}
                aria-haspopup="true"
                aria-label="More options and views menu"
                title="More options, presets & view navigation"
                className={`flex items-center justify-center w-9 h-9 rounded-lg border transition ${
                  isMenuOpen 
                    ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-300 dark:border-indigo-700 text-indigo-600 dark:text-indigo-300' 
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <MoreVertical className="w-4 h-4" />
              </button>

              {/* Expandable Dropdown Popover */}
              {isMenuOpen && (
                <div 
                  ref={menuRef}
                  id="header-expandable-menu"
                  className="absolute right-0 mt-2 w-80 sm:w-88 p-2.5 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                >
                  {/* Section 1: Views & Workflows */}
                  <div className="pb-2 border-b border-slate-100 dark:border-slate-800">
                    <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-2 py-1 flex items-center gap-1.5">
                      <Layers className="w-3 h-3" />
                      <span>Document Views</span>
                    </p>
                    
                    <div className="space-y-1 mt-1">
                      <button
                        id="menu-tab-prd"
                        onClick={() => {
                          setActiveTab('prd');
                          setIsMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-medium transition ${
                          activeTab === 'prd'
                            ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-indigo-500 shrink-0" />
                          <span>15-Section PRD Specification</span>
                        </div>
                        {activeTab === 'prd' && <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />}
                      </button>

                      <button
                        id="menu-tab-challenger"
                        onClick={() => {
                          setActiveTab('challenger');
                          setIsMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-medium transition ${
                          activeTab === 'challenger'
                            ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-rose-500 shrink-0" />
                          <span>Adversarial Challenger</span>
                        </div>
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300">
                          7 Roles
                        </span>
                      </button>

                      <button
                        id="menu-tab-input"
                        onClick={() => {
                          setActiveTab('input');
                          setIsMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-medium transition ${
                          activeTab === 'input'
                            ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                          <span>Raw Input Synthesizer</span>
                        </div>
                        {activeTab === 'input' && <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />}
                      </button>
                    </div>
                  </div>

                  {/* Section 2: Actions & Configuration */}
                  <div className="py-2 border-b border-slate-100 dark:border-slate-800">
                    <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-2 py-1 flex items-center gap-1.5">
                      <SlidersHorizontal className="w-3 h-3" />
                      <span>Actions & Configuration</span>
                    </p>

                    <div className="space-y-1 mt-1">
                      <button
                        id="menu-btn-new-prd"
                        onClick={() => {
                          onNewPRD();
                          setIsMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                      >
                        <PlusCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Create New PRD Specification</span>
                      </button>

                      <button
                        id="menu-btn-company-context"
                        onClick={() => {
                          onOpenContext();
                          setIsMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                      >
                        <Building2 className="w-4 h-4 text-indigo-500 shrink-0" />
                        <span>Company Stack, Mission & OKRs</span>
                      </button>

                      {currentPRD && (
                        <button
                          id="menu-btn-version-history"
                          onClick={() => {
                            onOpenHistory();
                            setIsMenuOpen(false);
                          }}
                          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                        >
                          <History className="w-4 h-4 text-violet-500 shrink-0" />
                          <span>Version History & Audit Diffs</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Section 3: Pre-calibrated Industry Presets */}
                  <div className="py-2 border-b border-slate-100 dark:border-slate-800">
                    <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-2 py-1 flex items-center gap-1.5">
                      <Zap className="w-3 h-3 text-amber-500" />
                      <span>Industry Presets</span>
                    </p>

                    <div className="space-y-1 mt-1">
                      {PRESETS.map((preset) => (
                        <button
                          key={preset.id}
                          id={`menu-preset-${preset.id}`}
                          onClick={() => {
                            onSelectPreset(preset.id);
                            setIsMenuOpen(false);
                          }}
                          className="w-full text-left px-2.5 py-1.5 rounded-xl hover:bg-indigo-50/70 dark:hover:bg-indigo-950/40 text-slate-800 dark:text-slate-200 transition flex flex-col gap-0.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 truncate">
                              {preset.name}
                            </span>
                            <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 shrink-0">
                              {preset.badge}
                            </span>
                          </div>
                          <span className="text-[10.5px] text-slate-500 dark:text-slate-400 truncate">
                            {preset.companyContext.name} • {preset.companyContext.domain}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Section 4: Server Health & Connection Monitor */}
                  {connectionState && (
                    <div className="pt-2 px-1">
                      <div className="flex items-center justify-between text-xs px-2 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                        <div className="flex items-center gap-2">
                          {connectionState.status === 'connected' && (
                            <>
                              <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                              </span>
                              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                                Server Connected
                              </span>
                              {connectionState.latencyMs !== null && (
                                <span className="text-[10px] font-mono text-slate-400">
                                  ({connectionState.latencyMs}ms)
                                </span>
                              )}
                            </>
                          )}

                          {connectionState.status === 'checking' && (
                            <>
                              <RefreshCw className="w-3 h-3 text-amber-500 animate-spin" />
                              <span className="text-xs font-medium text-amber-600 dark:text-amber-400">
                                Checking Health...
                              </span>
                            </>
                          )}

                          {connectionState.status === 'disconnected' && (
                            <>
                              <WifiOff className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                              <div className="flex flex-col">
                                <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                                  Server Unreachable
                                </span>
                                {connectionState.nextRetrySeconds !== null && (
                                  <span className="text-[10px] text-rose-400">
                                    Retrying in {connectionState.nextRetrySeconds}s (backoff #{connectionState.consecutiveFailures || 1})
                                  </span>
                                )}
                              </div>
                            </>
                          )}
                        </div>

                        <button
                          id="menu-btn-ping-server"
                          onClick={() => connectionState.recheck()}
                          title="Ping /api/health to recheck backend connectivity"
                          className="px-2 py-1 rounded text-[10.5px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                        >
                          Ping Server
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </header>
  );
};
