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
  X,
  Grid,
  Edit3,
  Check,
  Menu,
} from 'lucide-react';
import { ACTS, SLIDES, DECK_META } from '../../data/deckData';

interface DeckShellProps {
  slideIndex: number;
  notesOpen: boolean;
  isFullscreen: boolean;
  speakerNames: Record<number, string>;
  onUpdateSpeakerName: (actId: number, name: string) => void;
  onGoToSlide: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleNotes: () => void;
  onToggleFullscreen: () => void;
}

export default function DeckShell({
  slideIndex,
  notesOpen,
  isFullscreen,
  speakerNames,
  onUpdateSpeakerName,
  onGoToSlide,
  onPrev,
  onNext,
  onToggleNotes,
  onToggleFullscreen,
}: DeckShellProps) {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [jumpOpen, setJumpOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [editingActId, setEditingActId] = useState<number | null>(null);
  const [draftName, setDraftName] = useState('');

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const currentSlide = SLIDES[slideIndex] ?? SLIDES[0];
  const currentAct = ACTS.find((a) => a.id === currentSlide.actId) ?? ACTS[0];
  const progressPct = ((slideIndex + 1) / SLIDES.length) * 100;

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const timerOver = seconds > 30 * 60;
  const timerWarn = seconds >= 25 * 60 && !timerOver;

  const saveName = (actId: number) => {
    const trimmed = draftName.trim();
    if (trimmed) onUpdateSpeakerName(actId, trimmed);
    setEditingActId(null);
  };

  return (
    <>
      {/* Top Executive Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#050C18]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-3 sm:px-6">
          {/* Left: Brand + Act 1-5 Selector */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => onGoToSlide(0)}
              className="flex items-center gap-2 whitespace-nowrap shrink-0 text-left"
            >
              <span className="flex h-7 w-7 items-center justify-center bg-sky-500/15 border border-sky-400/50 font-mono text-[11px] font-bold text-sky-300">
                PM
              </span>
              <span className="hidden font-display text-sm font-bold tracking-tight text-white sm:inline">
                MP7102
              </span>
            </button>

            <span className="hidden h-5 w-px bg-slate-800 lg:block" aria-hidden="true" />

            <nav
              className="hidden items-center gap-1 lg:flex"
              aria-label="Presentation Acts"
            >
              {ACTS.map((act) => {
                const active = act.id === currentSlide.actId;
                return (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => onGoToSlide(act.firstSlideIndex)}
                    className={`relative px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-slate-800/90 text-white'
                        : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-100'
                    }`}
                    style={
                      active
                        ? { boxShadow: `inset 0 -2px 0 ${act.accentHex}` }
                        : undefined
                    }
                  >
                    {act.shortLabel}
                    {act.id > 0 && (
                      <span className="ml-1.5 hidden text-[10px] font-mono text-slate-400 xl:inline">
                        {act.targetMinutes}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right: Total Timer + Speaker Notes Toggle + Fullscreen */}
          <div className="flex items-center gap-2 shrink-0">
            {/* 20-30 Min Presentation Timer */}
            <div className="hidden items-center gap-1.5 border border-slate-800 bg-[#0B1931] px-2.5 py-1 sm:flex">
              <span
                className={`font-mono text-xs font-semibold tabular-nums ${
                  timerOver
                    ? 'text-rose-400'
                    : timerWarn
                      ? 'text-amber-300'
                      : 'text-slate-100'
                }`}
              >
                {formatTimer(seconds)}
              </span>
              <span className="font-mono text-[10px] text-slate-500 tabular-nums">
                / {DECK_META.targetTotalLabel}
              </span>
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="ml-1 text-sky-300 hover:text-white"
                aria-label={running ? 'Pause presentation timer' : 'Start presentation timer'}
                title={running ? 'Pause timer' : 'Start timer'}
              >
                {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setSeconds(0);
                }}
                className="text-slate-500 hover:text-slate-200"
                aria-label="Reset presentation timer"
                title="Reset timer"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleNotes}
              aria-pressed={notesOpen}
              className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                notesOpen
                  ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                  : 'border-slate-700 bg-[#0B1931] text-slate-200 hover:border-sky-400/70 hover:text-white'
              }`}
            >
              <Mic className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Speaker Notes</span>
              <span className="md:hidden">Cues</span>
            </button>

            <button
              type="button"
              onClick={onToggleFullscreen}
              className="hidden h-8 w-8 items-center justify-center border border-slate-700 bg-[#0B1931] text-slate-300 hover:border-sky-400/70 hover:text-white sm:inline-flex"
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            >
              {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenu((v) => !v)}
              className="inline-flex h-8 w-8 items-center justify-center border border-slate-700 bg-[#0B1931] text-slate-200 lg:hidden"
              aria-label="Toggle Act navigation"
            >
              {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Slide Progress Bar */}
        <div className="h-[3px] w-full bg-slate-900">
          <div
            className="h-full transition-all duration-300"
            style={{
              width: `${progressPct}%`,
              backgroundColor: currentSlide.accentHex,
            }}
          />
        </div>

        {/* Mobile Act Switcher */}
        {mobileMenu && (
          <div className="border-t border-slate-800 bg-[#071122] px-3 py-3 lg:hidden">
            <div className="grid grid-cols-3 gap-1.5">
              {ACTS.map((act) => (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => {
                    onGoToSlide(act.firstSlideIndex);
                    setMobileMenu(false);
                  }}
                  className={`border px-2.5 py-2 text-left text-xs ${
                    act.id === currentSlide.actId
                      ? 'border-sky-400 bg-slate-800 text-white font-semibold'
                      : 'border-slate-800 bg-[#0B1931] text-slate-300'
                  }`}
                >
                  <p className="font-semibold">{act.shortLabel}</p>
                  <p className="text-[10px] text-slate-400">{act.targetMinutes}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Bottom Slide Controls Bar */}
      <footer className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-800/90 bg-[#050C18]/95 backdrop-blur-md">
        <div className="mx-auto flex h-12 max-w-[1440px] items-center justify-between gap-3 px-3 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setJumpOpen((v) => !v)}
              className="inline-flex items-center gap-2 border border-slate-700 bg-[#0B1931] px-2.5 py-1 text-xs font-semibold text-slate-100 hover:border-sky-400/70 whitespace-nowrap shrink-0"
              aria-expanded={jumpOpen}
            >
              <Grid className="h-3.5 w-3.5 text-sky-300" />
              <span className="font-mono tabular-nums">
                {String(slideIndex + 1).padStart(2, '0')} / {SLIDES.length}
              </span>
              <span className="hidden text-slate-400 sm:inline">· {currentSlide.shortTitle}</span>
            </button>
            <span className="hidden truncate text-xs text-slate-400 md:inline">
              {currentAct.id === 0
                ? 'Overview · 5 Speaker Acts'
                : `${currentAct.shortLabel} — ${speakerNames[currentAct.id] || currentAct.defaultName} (${currentAct.lecturesCovered})`}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden text-[11px] text-slate-500 xl:inline mr-2">
              Use ← / → arrow keys
            </span>
            <button
              type="button"
              onClick={onPrev}
              disabled={slideIndex <= 0}
              className="inline-flex items-center gap-1 border border-slate-700 bg-[#0B1931] px-3 py-1.5 text-xs font-semibold text-slate-100 transition-colors hover:border-sky-400 hover:text-white disabled:opacity-35 disabled:cursor-not-allowed whitespace-nowrap"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Previous</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={slideIndex >= SLIDES.length - 1}
              className="inline-flex items-center gap-1 border border-sky-400/60 bg-sky-500/20 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-sky-500/35 disabled:opacity-35 disabled:cursor-not-allowed whitespace-nowrap"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </footer>

      {/* Slide Jump Overview Popover */}
      {jumpOpen && (
        <div className="fixed inset-x-0 bottom-12 z-40 border-t border-slate-700 bg-[#071122] shadow-2xl">
          <div className="mx-auto max-w-[1440px] px-4 py-4 sm:px-6">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                All 18 Slides · Lectures 1–9 &amp; Presentation Guidelines
              </p>
              <button
                type="button"
                onClick={() => setJumpOpen(false)}
                className="text-xs font-semibold text-sky-300 hover:text-white"
              >
                Close
              </button>
            </div>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:grid-cols-6 lg:grid-cols-9">
              {SLIDES.map((s) => {
                const active = s.index === slideIndex;
                return (
                  <button
                    key={s.code}
                    type="button"
                    onClick={() => {
                      onGoToSlide(s.index);
                      setJumpOpen(false);
                    }}
                    className={`border px-2.5 py-2 text-left transition-colors ${
                      active
                        ? 'border-sky-400 bg-slate-800 text-white'
                        : 'border-slate-800 bg-[#0B1931] text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span style={{ color: s.accentHex }}>{s.code}</span>
                      <span className="text-slate-500">{s.estMinutes}m</span>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] font-semibold">{s.shortTitle}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Speaker Notes / Cue Drawer */}
      {notesOpen && (
        <aside
          aria-label="Speaker Notes and Cue Drawer"
          className="fixed right-0 top-14 bottom-12 z-40 flex w-full max-w-sm flex-col border-l border-slate-700/80 bg-[#091529] text-slate-100 shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
            <div>
              <p
                className="text-[10px] font-mono font-semibold uppercase tracking-wider"
                style={{ color: currentSlide.accentHex }}
              >
                Slide {currentSlide.code} · Speaker Cue ({currentSlide.estMinutes} min)
              </p>
              <p className="text-sm font-bold text-white">{currentSlide.title}</p>
            </div>
            <button
              type="button"
              onClick={onToggleNotes}
              className="p-1 text-slate-400 hover:text-white"
              aria-label="Close speaker notes"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5 text-xs">
            <div className="border-b border-slate-800 pb-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Active Presenter
              </p>
              <p className="mt-1 text-sm font-bold text-white">
                {currentAct.id === 0
                  ? 'Group Introduction'
                  : `${speakerNames[currentAct.id] || currentAct.defaultName} · ${currentAct.shortLabel}`}
              </p>
              <p className="text-[11px] text-slate-400">
                {currentAct.lecturesCovered} · {currentAct.caseOrQuiz}
              </p>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Key Talking Points
              </p>
              <ul className="mt-2.5 space-y-2.5 leading-relaxed text-slate-200">
                {currentSlide.speakerNotes.map((pt, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span
                      className="font-mono font-bold shrink-0"
                      style={{ color: currentSlide.accentHex }}
                    >
                      0{idx + 1}
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {currentSlide.transitionHook && (
              <div className="border border-sky-400/35 bg-sky-500/10 p-4">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-sky-300">
                  Transition Hook to Next Speaker
                </p>
                <p className="mt-1.5 italic leading-relaxed text-white">
                  “{currentSlide.transitionHook}”
                </p>
              </div>
            )}

            {/* Editable 5-Speaker Roster */}
            <div className="border-t border-slate-800 pt-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                Customize Speaker Names (Saved Locally)
              </p>
              <div className="space-y-1.5">
                {ACTS.filter((a) => a.id > 0).map((act) => {
                  const isEditing = editingActId === act.id;
                  const displayName = speakerNames[act.id] || act.defaultName;
                  return (
                    <div
                      key={act.id}
                      className="flex items-center justify-between gap-2 border border-slate-800 bg-[#0B1931] px-3 py-2"
                    >
                      {isEditing ? (
                        <div className="flex flex-1 items-center gap-2">
                          <input
                            type="text"
                            value={draftName}
                            onChange={(e) => setDraftName(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') saveName(act.id);
                              if (e.key === 'Escape') setEditingActId(null);
                            }}
                            autoFocus
                            className="flex-1 border border-sky-400 bg-[#071122] px-2 py-1 text-xs text-white"
                          />
                          <button
                            type="button"
                            onClick={() => saveName(act.id)}
                            className="text-emerald-400 hover:text-emerald-300"
                            aria-label="Save speaker name"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <>
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-white">
                              <span
                                className="mr-1.5 font-mono text-[10px]"
                                style={{ color: act.accentHex }}
                              >
                                {act.shortLabel}
                              </span>
                              {displayName}
                            </p>
                            <p className="text-[10px] text-slate-400 truncate">
                              {act.lecturesCovered} · {act.targetMinutes}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingActId(act.id);
                              setDraftName(displayName);
                            }}
                            className="text-slate-500 hover:text-sky-300 shrink-0"
                            aria-label={`Edit ${act.shortLabel} name`}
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
