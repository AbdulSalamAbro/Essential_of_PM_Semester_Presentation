import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Mic,
  Pause,
  Play,
  RotateCcw,
  Menu,
  X,
  List,
  Edit3,
  Check,
} from 'lucide-react';
import {
  PRESENTER_MEMBERS,
  SECTIONS,
  SPEAKER_NOTES,
} from '../data/courseData';

interface PresentationShellProps {
  activeSectionId: number;
  presentationMode: boolean;
  presenterMode: boolean;
  isFullscreen: boolean;
  presenterNames: Record<number, string>;
  onUpdatePresenterName: (memberId: number, name: string) => void;
  onSelectSection: (sectionId: number) => void;
  onTogglePresentationMode: () => void;
  onTogglePresenterMode: () => void;
  onToggleFullscreen: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const TOP_NAV_LINKS = [
  { label: 'Roadmap', id: 2 },
  { label: 'Risk', id: 4 },
  { label: 'Procurement', id: 5 },
  { label: 'Integration', id: 9 },
  { label: 'Cases', id: 13 },
];

export default function PresentationShell({
  activeSectionId,
  presentationMode,
  presenterMode,
  isFullscreen,
  presenterNames,
  onUpdatePresenterName,
  onSelectSection,
  onTogglePresentationMode,
  onTogglePresenterMode,
  onToggleFullscreen,
  onPrev,
  onNext,
}: PresentationShellProps) {
  const [jumpOpen, setJumpOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [editingMemberId, setEditingMemberId] = useState<number | null>(null);
  const [draftName, setDraftName] = useState('');
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setTimerSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const currentSection = SECTIONS.find((s) => s.id === activeSectionId) ?? SECTIONS[0];
  const currentNote = SPEAKER_NOTES[currentSection.id];
  const currentMember =
    PRESENTER_MEMBERS.find((m) => m.id === currentSection.presenterId) ?? PRESENTER_MEMBERS[0];
  const progressPct = Math.round((currentSection.id / SECTIONS.length) * 100);

  const totalMinutes = PRESENTER_MEMBERS.reduce((sum, m) => sum + m.allocatedMinutes, 0);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleStartEdit = (memberId: number, current: string) => {
    setEditingMemberId(memberId);
    setDraftName(current);
  };

  const handleSaveEdit = (memberId: number) => {
    const trimmed = draftName.trim();
    if (trimmed) {
      onUpdatePresenterName(memberId, trimmed);
    }
    setEditingMemberId(null);
  };

  return (
    <>
      {/* Clean 3-zone sticky top navigation bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md no-print">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => onSelectSection(1)}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0"
          >
            <span className="flex h-8 w-8 items-center justify-center bg-[#0B1730] text-xs font-bold text-white font-mono">
              PM
            </span>
            <span className="font-display text-sm font-bold tracking-tight text-[#0B1730] sm:text-[15px]">
              PM Journey
              <span className="ml-2 hidden text-xs font-medium text-slate-500 sm:inline">
                MP7102
              </span>
            </span>
          </button>

          {/* Zone 2: Concise Nav Links (Desktop) */}
          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary sections">
            {TOP_NAV_LINKS.map((link) => {
              const isActive =
                activeSectionId === link.id ||
                (link.id === 2 && activeSectionId === 3) ||
                (link.id === 5 && activeSectionId === 6) ||
                (link.id === 9 && [10, 11, 12].includes(activeSectionId)) ||
                (link.id === 13 && activeSectionId >= 13);
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onSelectSection(link.id)}
                  className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-blue-700 font-semibold'
                      : 'text-slate-600 hover:text-[#0B1730]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA + mobile menu trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onTogglePresentationMode}
              className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:px-4 sm:text-sm ${
                presentationMode
                  ? 'bg-slate-900 text-white hover:bg-slate-800'
                  : 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]'
              }`}
            >
              {presentationMode ? 'Exit Slide Mode' : 'Start Presentation'}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center border border-slate-200 text-slate-700 md:hidden"
              aria-label="Toggle section menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Thin progress line */}
        <div className="h-[2px] w-full bg-slate-100">
          <div
            className="h-full bg-[#1D4ED8] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
            <div className="grid grid-cols-2 gap-2">
              {SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => {
                    onSelectSection(sec.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 border px-2.5 py-2 text-left text-xs ${
                    sec.id === activeSectionId
                      ? 'border-blue-600 bg-blue-50 font-semibold text-blue-800'
                      : 'border-slate-200 text-slate-700'
                  }`}
                >
                  <span className="font-mono text-[10px] text-slate-500">{sec.code}</span>
                  <span className="truncate">{sec.shortTitle}</span>
                </button>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => {
                  onTogglePresenterMode();
                  setMobileMenuOpen(false);
                }}
                className="flex-1 border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-800"
              >
                {presenterMode ? 'Hide Speaker Notes' : 'Speaker Notes'}
              </button>
              <button
                type="button"
                onClick={() => {
                  onToggleFullscreen();
                  setMobileMenuOpen(false);
                }}
                className="border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-800"
              >
                {isFullscreen ? 'Exit Full' : 'Fullscreen'}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Bottom Floating Presentation Controls */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur-md no-print">
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-between gap-2 px-3 sm:h-13 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setJumpOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-700 whitespace-nowrap shrink-0"
              aria-expanded={jumpOpen}
            >
              <List className="h-3.5 w-3.5" />
              <span className="font-mono tabular-nums">
                {currentSection.code}/{SECTIONS.length}
              </span>
              <span className="hidden truncate max-w-[180px] sm:inline">
                {currentSection.shortTitle}
              </span>
            </button>
            <span className="hidden text-xs text-slate-500 lg:inline truncate">
              {presenterNames[currentMember.id] || currentMember.defaultName} · {currentMember.roleTitle}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onPrev}
              disabled={activeSectionId <= 1}
              className="inline-flex items-center gap-1 border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-600 hover:text-blue-700 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
              aria-label="Previous section"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Prev</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={activeSectionId >= SECTIONS.length}
              className="inline-flex items-center gap-1 border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-600 hover:text-blue-700 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
              aria-label="Next section"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>

            <span className="mx-1 hidden h-4 w-px bg-slate-200 sm:block" aria-hidden="true" />

            <button
              type="button"
              onClick={onTogglePresenterMode}
              className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                presenterMode
                  ? 'border-[#0B1730] bg-[#0B1730] text-white'
                  : 'border-slate-200 text-slate-700 hover:border-blue-600 hover:text-blue-700'
              }`}
              aria-pressed={presenterMode}
            >
              <Mic className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Presenter Notes</span>
            </button>

            <button
              type="button"
              onClick={onToggleFullscreen}
              className="hidden sm:inline-flex items-center justify-center border border-slate-200 p-1.5 text-slate-700 transition-colors hover:border-blue-600 hover:text-blue-700"
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            >
              {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Section Jump Overlay Menu */}
      {jumpOpen && (
        <div className="fixed inset-x-0 bottom-12 z-40 border-t border-slate-300 bg-white shadow-xl sm:bottom-13 no-print">
          <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                Jump to Section · Use Left / Right Arrow Keys to Navigate
              </p>
              <button
                type="button"
                onClick={() => setJumpOpen(false)}
                className="text-xs font-semibold text-slate-500 hover:text-slate-900"
              >
                Close
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {SECTIONS.map((sec) => {
                const isActive = sec.id === activeSectionId;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => {
                      onSelectSection(sec.id);
                      setJumpOpen(false);
                    }}
                    className={`border px-3 py-2 text-left transition-colors ${
                      isActive
                        ? 'border-blue-600 bg-blue-50 text-[#0B1730]'
                        : 'border-slate-200 hover:border-blue-400 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-mono font-semibold text-blue-700">{sec.code}</span>
                      <span className="text-slate-400">M{sec.presenterId}</span>
                    </div>
                    <p className="mt-0.5 truncate text-xs font-semibold">{sec.shortTitle}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Presenter Mode Drawer (Speaker Notes + Timer + Editable Team Names) */}
      {presenterMode && (
        <aside
          aria-label="Presenter speaker notes"
          className="fixed right-0 top-16 bottom-12 z-40 flex w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-2xl sm:bottom-13 no-print"
        >
          <div className="flex items-center justify-between border-b border-slate-200 bg-[#0B1730] px-5 py-3.5 text-white">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-sky-300">
                Presenter Mode · Speaker Notes Only
              </p>
              <p className="text-sm font-bold">
                {currentSection.code}. {currentSection.title}
              </p>
            </div>
            <button
              type="button"
              onClick={onTogglePresenterMode}
              className="p-1 text-slate-300 hover:text-white"
              aria-label="Close presenter notes"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Live Presentation Timer */}
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Elapsed / Target ({totalMinutes} min)
              </p>
              <p className="font-mono text-lg font-semibold text-[#0B1730] tabular-nums">
                {formatTime(timerSeconds)}
                <span className="ml-2 text-xs font-normal text-slate-500">
                  · Est. {currentNote?.durationMinutes ?? 1} min here
                </span>
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="inline-flex items-center gap-1 bg-[#1D4ED8] px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
              >
                {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {timerRunning ? 'Pause' : 'Start'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setTimerSeconds(0);
                }}
                className="border border-slate-300 bg-white p-1.5 text-slate-600 hover:text-slate-900"
                aria-label="Reset timer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Scrollable notes body */}
          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                Assigned Presenter
              </p>
              <p className="mt-1 text-sm font-bold text-[#0B1730]">
                {presenterNames[currentMember.id] || currentMember.defaultName} — {currentMember.roleTitle}
              </p>
              <p className="text-xs text-slate-600">{currentMember.responsibility}</p>
            </div>

            {currentNote && (
              <>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Talking Points
                  </p>
                  <ul className="mt-2 space-y-2 text-xs leading-relaxed text-slate-800">
                    {currentNote.talkingPoints.map((pt, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="font-mono font-semibold text-blue-700">{idx + 1}.</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Key Concepts to Emphasize
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                    {currentNote.keyConcepts.join(' · ')}
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Practical Example Cue
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                    {currentNote.practicalExample}
                  </p>
                </div>

                <div className="border border-blue-100 bg-blue-50/70 p-3.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-800">
                    Transition to Next Section
                  </p>
                  <p className="mt-1 text-xs italic leading-relaxed text-[#0B1730]">
                    “{currentNote.transitionLine}”
                  </p>
                </div>
              </>
            )}

            {/* Editable Team Roster inside Presenter Mode */}
            <div className="border-t border-slate-200 pt-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Edit Team Names (Saved Locally)
              </p>
              <div className="mt-2.5 space-y-2">
                {PRESENTER_MEMBERS.map((member) => {
                  const currentName = presenterNames[member.id] || member.defaultName;
                  const isEditing = editingMemberId === member.id;
                  return (
                    <div
                      key={member.id}
                      className="flex items-center justify-between gap-2 border border-slate-200 px-3 py-2 text-xs"
                    >
                      {isEditing ? (
                        <div className="flex flex-1 items-center gap-2">
                          <input
                            type="text"
                            value={draftName}
                            onChange={(e) => setDraftName(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleSaveEdit(member.id);
                              if (e.key === 'Escape') setEditingMemberId(null);
                            }}
                            className="flex-1 border border-blue-500 px-2 py-1 text-xs text-slate-900"
                            autoFocus
                          />
                          <button
                            type="button"
                            onClick={() => handleSaveEdit(member.id)}
                            className="text-emerald-700 hover:text-emerald-900"
                            aria-label="Save name"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <>
                          <div className="min-w-0">
                            <p className="font-semibold text-slate-900 truncate">{currentName}</p>
                            <p className="text-[11px] text-slate-500 truncate">
                              {member.roleTitle} · {member.allocatedMinutes}m
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleStartEdit(member.id, currentName)}
                            className="text-slate-400 hover:text-blue-700 shrink-0"
                            aria-label={`Edit name for ${member.roleTitle}`}
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}
