/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import DeckShell from './components/deck/DeckShell';
import SlideFrame from './components/deck/SlideFrame';
import TitleSlide from './components/deck/TitleSlide';
import { Slide1_1, Slide1_2, Slide1_3 } from './components/deck/Act1Slides';
import { Slide2_1, Slide2_2, Slide2_3 } from './components/deck/Act2Slides';
import { Slide3_1, Slide3_2, Slide3_3 } from './components/deck/Act3Slides';
import { Slide4_1, Slide4_2, Slide4_3 } from './components/deck/Act4Slides';
import { Slide5_1, Slide5_2, Slide5_3, Slide5_4, Slide5_5 } from './components/deck/Act5Slides';
import { ACTS, DEFAULT_MEMBER_PRACTICES, SLIDES } from './data/deckData';

const STORAGE_KEY_SPEAKERS = 'mp7102_l1_l9_speaker_names_v1';
const STORAGE_KEY_PRACTICES = 'mp7102_l1_l9_member_practices_v1';

function loadMemberPractices(): Record<number, [string, string, string]> {
  const defaults: Record<number, [string, string, string]> = {
    1: [...DEFAULT_MEMBER_PRACTICES[1]] as [string, string, string],
    2: [...DEFAULT_MEMBER_PRACTICES[2]] as [string, string, string],
    3: [...DEFAULT_MEMBER_PRACTICES[3]] as [string, string, string],
    4: [...DEFAULT_MEMBER_PRACTICES[4]] as [string, string, string],
    5: [...DEFAULT_MEMBER_PRACTICES[5]] as [string, string, string],
  };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_PRACTICES);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      [1, 2, 3, 4, 5].forEach((id) => {
        const arr = parsed[id];
        if (
          Array.isArray(arr) &&
          arr.length === 3 &&
          arr.every((v) => typeof v === 'string')
        ) {
          defaults[id] = [arr[0], arr[1], arr[2]];
        }
      });
    }
  } catch {
    // Ignore storage access errors
  }
  return defaults;
}

function loadSpeakerNames(): Record<number, string> {
  const defaults: Record<number, string> = {};
  ACTS.forEach((a) => {
    defaults[a.id] = a.defaultName;
  });
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_SPEAKERS);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, string>;
      ACTS.forEach((a) => {
        if (typeof parsed[a.id] === 'string' && parsed[a.id].trim()) {
          defaults[a.id] = parsed[a.id].trim();
        }
      });
    }
  } catch {
    // Ignore storage access errors
  }
  return defaults;
}

export default function App() {
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [notesOpen, setNotesOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [speakerNames, setSpeakerNames] = useState<Record<number, string>>(() =>
    loadSpeakerNames()
  );
  const [memberPractices, setMemberPractices] = useState<
    Record<number, [string, string, string]>
  >(() => loadMemberPractices());

  const handleUpdateSpeakerName = useCallback((actId: number, name: string) => {
    setSpeakerNames((prev) => {
      const next = { ...prev, [actId]: name };
      try {
        window.localStorage.setItem(STORAGE_KEY_SPEAKERS, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  }, []);

  const handleUpdatePractice = useCallback(
    (actId: number, idx: 0 | 1 | 2, text: string) => {
      setMemberPractices((prev) => {
        const curr = prev[actId] ?? [...DEFAULT_MEMBER_PRACTICES[actId]];
        const updated: [string, string, string] = [curr[0], curr[1], curr[2]];
        updated[idx] = text;
        const next = { ...prev, [actId]: updated };
        try {
          window.localStorage.setItem(STORAGE_KEY_PRACTICES, JSON.stringify(next));
        } catch {
          // Ignore storage write errors
        }
        return next;
      });
    },
    []
  );

  const handleResetPractices = useCallback(() => {
    const fresh: Record<number, [string, string, string]> = {
      1: [...DEFAULT_MEMBER_PRACTICES[1]] as [string, string, string],
      2: [...DEFAULT_MEMBER_PRACTICES[2]] as [string, string, string],
      3: [...DEFAULT_MEMBER_PRACTICES[3]] as [string, string, string],
      4: [...DEFAULT_MEMBER_PRACTICES[4]] as [string, string, string],
      5: [...DEFAULT_MEMBER_PRACTICES[5]] as [string, string, string],
    };
    setMemberPractices(fresh);
    try {
      window.localStorage.removeItem(STORAGE_KEY_PRACTICES);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const goToSlide = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, idx));
    setSlideIndex(clamped);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handlePrev = useCallback(() => goToSlide(slideIndex - 1), [slideIndex, goToSlide]);
  const handleNext = useCallback(() => goToSlide(slideIndex + 1), [slideIndex, goToSlide]);

  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {
        // Ignore if blocked in sandboxed iframe
      });
    } else {
      document.exitFullscreen?.().catch(() => {
        // Ignore exit errors
      });
    }
  }, []);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Escape' && notesOpen) {
        setNotesOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, notesOpen]);

  const currentSlide = SLIDES[slideIndex] ?? SLIDES[0];
  const currentAct = ACTS.find((a) => a.id === currentSlide.actId) ?? ACTS[0];
  const currentSpeakerName = speakerNames[currentAct.id] || currentAct.defaultName;

  const renderSlideBody = () => {
    switch (slideIndex) {
      case 1: return <Slide1_1 />;
      case 2: return <Slide1_2 />;
      case 3: return <Slide1_3 />;
      case 4: return <Slide2_1 />;
      case 5: return <Slide2_2 />;
      case 6: return <Slide2_3 />;
      case 7: return <Slide3_1 />;
      case 8: return <Slide3_2 />;
      case 9: return <Slide3_3 />;
      case 10: return <Slide4_1 />;
      case 11: return <Slide4_2 />;
      case 12: return <Slide4_3 />;
      case 13: return <Slide5_1 />;
      case 14: return <Slide5_2 />;
      case 15: return <Slide5_3 />;
      case 16:
        return (
          <Slide5_4
            speakerNames={speakerNames}
            memberPractices={memberPractices}
            onUpdatePractice={handleUpdatePractice}
            onResetPractices={handleResetPractices}
          />
        );
      case 17: return <Slide5_5 />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#071122] text-slate-100 pb-12">
      <DeckShell
        slideIndex={slideIndex}
        notesOpen={notesOpen}
        isFullscreen={isFullscreen}
        speakerNames={speakerNames}
        onUpdateSpeakerName={handleUpdateSpeakerName}
        onGoToSlide={goToSlide}
        onPrev={handlePrev}
        onNext={handleNext}
        onToggleNotes={() => setNotesOpen((v) => !v)}
        onToggleFullscreen={handleToggleFullscreen}
      />

      <main className={`transition-all ${notesOpen ? 'lg:pr-96' : ''}`}>
        {slideIndex === 0 ? (
          <TitleSlide
            speakerNames={speakerNames}
            onStartDeck={() => goToSlide(1)}
            onJumpToAct={goToSlide}
          />
        ) : (
          <SlideFrame
            key={currentSlide.code}
            slide={currentSlide}
            actLabel={`${currentAct.shortLabel} · ${currentAct.lecturesCovered}`}
            speakerName={currentSpeakerName}
          >
            {renderSlideBody()}
          </SlideFrame>
        )}
      </main>
    </div>
  );
}
