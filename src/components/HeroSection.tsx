import { useEffect, useState } from 'react';
import {
  PORTRAIT_FALLBACK_SRC,
  PORTRAIT_PRIMARY_SRC,
  ROLES,
} from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
}

const SPIRAL_RINGS = Array.from({ length: 10 });

export default function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [turningRole, setTurningRole] = useState<typeof ROLES[number] | null>(null);
  const [turnDirection, setTurnDirection] = useState<1 | -1>(1);
  const [portraitSrc, setPortraitSrc] = useState(PORTRAIT_PRIMARY_SRC);
  const [portraitFailed, setPortraitFailed] = useState(false);

  const currentRole = ROLES[roleIdx];

  const cycleRole = (direction: 1 | -1 = 1) => {
    if (isFlipping) return;
    setTurningRole(currentRole);
    setTurnDirection(direction);
    setIsFlipping(true);
    window.setTimeout(() => {
      setRoleIdx((prev) => (prev + direction + ROLES.length) % ROLES.length);
    }, 450);
    window.setTimeout(() => {
      setIsFlipping(false);
      setTurningRole(null);
    }, 900);
  };

  useEffect(() => {
    if (isFlipping) return;
    const timeout = window.setTimeout(cycleRole, 1900);
    return () => window.clearTimeout(timeout);
  }, [isFlipping]);

  const handlePortraitError = () => {
    if (portraitSrc === PORTRAIT_PRIMARY_SRC) {
      setPortraitSrc(PORTRAIT_FALLBACK_SRC);
    } else {
      setPortraitFailed(true);
    }
  };

  return (
    <>
      {/* Band 1: Hero */}
      <section id="top" className="max-w-6xl mx-auto px-6 pt-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col gap-6 pb-4">
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase text-stone-muted">
              <span className="w-2 h-2 rounded-full bg-door-sage inline-block" aria-hidden="true" />
              <span>BUILDING RELIABLE BACKEND SYSTEMS</span>
            </div>

            <div className="flex flex-col gap-1">
              <h1 className="font-sans font-bold text-[52px] sm:text-[64px] leading-none tracking-tight text-stone-ink">
                Hi, I&apos;m Ashish.
              </h1>
              <p className="font-sans font-normal text-[40px] sm:text-[48px] leading-tight tracking-tight text-stone-muted">
                I am a
              </p>
            </div>

            {/* Interactive Spiral Notebook Card */}
            <div className="relative max-w-md pt-3">
              {/* Wire Spiral Rings */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-6 right-6 flex justify-between px-2 z-10 pointer-events-none"
              >
                {SPIRAL_RINGS.map((_, idx) => (
                  <span
                    key={idx}
                    className="w-3 h-6 rounded-full border-2 border-stone-muted/70 bg-stone-bg"
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={(event) => cycleRole(event.shiftKey ? -1 : 1)}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowLeft') {
                    event.preventDefault();
                    cycleRole(-1);
                  } else if (event.key === 'ArrowRight') {
                    event.preventDefault();
                    cycleRole(1);
                  }
                }}
                title="Click to turn forward; Shift-click or use the left arrow to turn back"
                aria-label={`Current role: ${currentRole.title}. Click or press right arrow for next page; shift-click or press left arrow for previous page.`}
                className="relative isolate w-full text-left bg-stone-card border border-stone-border rounded-xl px-6 pt-6 pb-4 notebook-shadow hover:-translate-y-0.5 active:translate-y-0 transition-transform duration-150 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-ink"
              >
                <div className="notebook-page-content">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-sans font-bold text-2xl sm:text-[28px] tracking-tight text-stone-ink">{currentRole.title}</span>
                    <span className="font-mono text-[11px] text-stone-muted tabular-nums shrink-0">{currentRole.count}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px] font-mono text-stone-muted gap-3">
                    <span className="truncate">{currentRole.sub}</span>
                    <span className="group-hover:text-stone-ink transition-colors whitespace-nowrap shrink-0">tap to turn →</span>
                  </div>
                </div>
                {isFlipping && turningRole && (
                  <div className={`notebook-turn-page ${turnDirection < 0 ? 'notebook-turn-page-reverse' : ''}`} aria-hidden="true">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-sans font-bold text-2xl sm:text-[28px] tracking-tight text-stone-ink">{turningRole.title}</span>
                      <span className="font-mono text-[11px] text-stone-muted tabular-nums shrink-0">{turningRole.count}</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[11px] font-mono text-stone-muted gap-3">
                      <span className="truncate">{turningRole.sub}</span>
                      <span className="whitespace-nowrap shrink-0">tap to turn →</span>
                    </div>
                  </div>
                )}
              </button>
            </div>

            <p className="text-base leading-relaxed text-stone-muted max-w-lg text-pretty">
              I build scalable backend services, fault-tolerant message queues, and clean APIs that turn complex engineering problems into reliable software.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-stone-ink text-stone-bg text-sm font-medium hover:bg-espresso transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-ink focus-visible:ring-offset-2 focus-visible:ring-offset-stone-bg"
              >
                <span>Download Resume</span>
                <span aria-hidden="true">↗</span>
              </button>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-stone-border bg-stone-card/50 text-stone-ink text-sm font-medium hover:border-stone-ink transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-ink"
              >
                <span>See my work</span>
              </a>
            </div>
          </div>

          {/* Right Column: Monochrome Editorial Portrait */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px]">
              {!portraitFailed ? (
                <img
                  src={portraitSrc}
                  alt="Monochrome editorial portrait of Ashish Sharma"
                  referrerPolicy="no-referrer"
                  onError={handlePortraitError}
                  className="w-full aspect-[3/4] object-cover object-top rounded-t-2xl portrait-fade"
                />
              ) : (
                <div className="w-full aspect-[3/4] rounded-t-2xl bg-gradient-to-b from-stone-card to-stone-bg border border-stone-border flex flex-col items-center justify-center p-8 text-center portrait-fade">
                  <span className="font-serif italic text-6xl text-stone-ink">AS</span>
                  <span className="mt-3 font-mono text-xs tracking-widest uppercase text-stone-muted">
                    Ashish Sharma · IIIT Guwahati
                  </span>
                </div>
              )}
              <a
                href="#background"
                className="absolute bottom-8 left-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-stone-card border border-stone-border text-xs font-medium text-stone-ink shadow-sm hover:border-stone-ink transition-colors tabular-nums whitespace-nowrap"
              >
                <span>9.33 CPI · 700+ DSA</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Strip Divider */}
      <div className="border-y border-stone-border/80 bg-stone-bg">
        <div className="max-w-6xl mx-auto px-6 py-3.5 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-widest uppercase text-stone-muted">
          <span>OPEN TO INTERNSHIPS</span>
          <span>JAVA · SPRING BOOT · DISTRIBUTED SYSTEMS</span>
          <a href="#skills" className="hover:text-stone-ink transition-colors">
            SCROLL TO EXPLORE ↓
          </a>
        </div>
      </div>
    </>
  );
}
