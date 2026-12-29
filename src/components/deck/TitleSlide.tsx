import { ArrowRight, Play } from 'lucide-react';
import { ACTS, DECK_META } from '../../data/deckData';

interface TitleSlideProps {
  speakerNames: Record<number, string>;
  onStartDeck: () => void;
  onJumpToAct: (slideIndex: number) => void;
}

export default function TitleSlide({
  speakerNames,
  onStartDeck,
  onJumpToAct,
}: TitleSlideProps) {
  return (
    <div className="relative overflow-hidden">
      {/* Subtle blueprint grid on deep navy */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #38BDF8 1px, transparent 1px), linear-gradient(to bottom, #38BDF8 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #38BDF8 0%, transparent 70%)' }}
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-6.5rem)] w-full max-w-[1320px] flex-col justify-between px-4 py-8 sm:px-8 sm:py-10 animate-slide-in">
        {/* Top Metadata Line */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 text-xs text-slate-300">
          <span>{DECK_META.courseLine}</span>
          <span className="text-sky-300 font-medium">{DECK_META.standard}</span>
        </div>

        {/* Hero Center Block */}
        <div className="my-8 max-w-4xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
            5-Member Group · {DECK_META.reviewLabel}
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]">
            {DECK_META.title}
            <span className="mt-2 block text-sky-300">{DECK_META.subtitle}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Synthesizing PMBOK® 8th Edition principles, 7 Performance Domains, 3 real case studies, quizzes, Power Skills, challenges, and 3 future commitments per team member.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] font-mono text-slate-300">
            <span className="text-sky-300">01 Key Learning</span>
            <span className="text-slate-600">·</span>
            <span className="text-emerald-300">02 Case & Quiz Evidence</span>
            <span className="text-slate-600">·</span>
            <span className="text-amber-300">03 Practical Application</span>
            <span className="text-slate-600">·</span>
            <span className="text-rose-300">04 Challenges & Power Skills</span>
            <span className="text-slate-600">·</span>
            <span className="text-violet-300">05 Future Practice (3/Member)</span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStartDeck}
              className="inline-flex items-center gap-2 bg-sky-500 px-6 py-3 text-sm font-bold text-[#050C18] transition-colors hover:bg-sky-400 whitespace-nowrap"
            >
              <Play className="h-4 w-4 fill-current" />
              Begin Act 1 (Slide 1.1)
            </button>
            <span className="text-xs text-slate-400">
              {DECK_META.institution}
            </span>
          </div>
        </div>

        {/* Interactive 5-Act Roadmap */}
        <div className="border-t border-slate-800 pt-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold uppercase tracking-wider text-slate-400">
              Interactive 5-Act Roadmap · Click Any Act to Jump Directly
            </span>
            <span className="font-mono text-sky-300 tabular-nums">
              18 Slides · ~28 min target
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {ACTS.filter((a) => a.id > 0).map((act) => (
              <button
                key={act.id}
                type="button"
                onClick={() => onJumpToAct(act.firstSlideIndex)}
                className="group flex flex-col justify-between border border-slate-800 bg-[#0B1931]/90 p-4 text-left transition-all hover:border-slate-600 hover:bg-[#0F2140]"
                style={{ borderTop: `2px solid ${act.accentHex}` }}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span style={{ color: act.accentHex }} className="font-bold">
                      {act.shortLabel.toUpperCase()}
                    </span>
                    <span className="text-slate-400 tabular-nums">{act.targetMinutes}</span>
                  </div>
                  <p className="mt-2 text-sm font-bold leading-snug text-white group-hover:text-sky-200">
                    {act.title}
                  </p>
                  <p className="mt-1.5 text-[11px] text-slate-400">
                    {act.lecturesCovered}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-2.5 text-[11px]">
                  <span className="truncate text-slate-300">
                    {speakerNames[act.id] || act.defaultName}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-white shrink-0" />
                </div>
                <p className="mt-1 font-mono text-[10px] text-slate-500 truncate">
                  {act.caseOrQuiz}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
