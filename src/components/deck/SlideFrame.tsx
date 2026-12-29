import type { ReactNode } from 'react';
import type { SlideMeta } from '../../data/deckData';

interface SlideFrameProps {
  slide: SlideMeta;
  actLabel: string;
  speakerName: string;
  children: ReactNode;
}

export default function SlideFrame({
  slide,
  actLabel,
  speakerName,
  children,
}: SlideFrameProps) {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-6.5rem)] w-full max-w-[1320px] flex-col justify-between px-4 py-6 sm:px-8 sm:py-8 animate-slide-in">
      {/* Slide Header */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/90 pb-3 text-[11px] font-medium tracking-wide uppercase">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-slate-300">
            <span className="font-mono font-bold" style={{ color: slide.accentHex }}>
              SLIDE {slide.code}
            </span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span>{actLabel}</span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span className="text-slate-400">{slide.title}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-2 text-[11px] normal-case tracking-normal text-slate-400">
            {slide.guidelineTag && (
              <>
                <span className="font-mono text-[10px] text-sky-300">{slide.guidelineTag}</span>
                <span className="text-slate-600">·</span>
              </>
            )}
            <span>{speakerName}</span>
            <span className="text-slate-600">·</span>
            <span className="font-mono tabular-nums">{slide.estMinutes} min</span>
          </div>
        </div>

        <h2 className="mt-4 max-w-4xl text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-[2.15rem]">
          {slide.headline}
        </h2>
      </div>

      {/* Main Visual Stage */}
      <div className="my-6 flex-1">{children}</div>

      {/* Subtle Bottom Source Line */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/70 pt-3 text-[11px] text-slate-400">
        <span>
          {slide.transitionHook ? (
            <>
              <span className="font-semibold" style={{ color: slide.accentHex }}>
                Next Hook →
              </span>{' '}
              <span className="italic text-slate-300">“{slide.transitionHook}”</span>
            </>
          ) : (
            <span className="text-slate-500">MP7102 Essentials of Project Management · SZABIST Karachi</span>
          )}
        </span>
        <span className="font-mono text-[10px] tracking-wide text-slate-400">
          {slide.sourceTag}
        </span>
      </div>
    </div>
  );
}
