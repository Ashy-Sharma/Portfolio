import {
  EDUCATION_INFO,
  POSITIONS_OF_RESPONSIBILITY,
  PROBLEM_SOLVING_HIGHLIGHTS,
  SOCIAL_LINKS,
} from '../data/portfolioData';

export default function BackgroundSection() {
  return (
    <section id="background" className="border-t border-stone-border/80 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] tracking-widest uppercase text-stone-muted">
              03 / EDUCATION &amp; LEADERSHIP
            </span>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl tracking-tight text-stone-ink">
              Academic &amp; coding foundation
            </h2>
          </div>
          <p className="text-sm text-stone-muted max-w-md text-pretty md:text-right">
            Computer Science &amp; Engineering undergraduate at IIIT Guwahati combining systems coursework, daily algorithmic practice, and campus tech leadership.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 border border-stone-border bg-stone-card rounded-md divide-y lg:divide-y-0 lg:divide-x divide-stone-border">
          {/* Education */}
          <div className="p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] tracking-widest uppercase text-stone-muted">
                EDUCATION
              </span>
              <span className="font-mono text-[11px] text-stone-muted tabular-nums">
                {EDUCATION_INFO.period}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="font-sans font-bold text-lg tracking-tight text-stone-ink">
                {EDUCATION_INFO.institution}
              </h3>
              <p className="text-sm text-stone-muted">
                {EDUCATION_INFO.degree}
              </p>
              <p className="font-mono text-xs text-stone-ink font-medium pt-1 tabular-nums">
                CPI: {EDUCATION_INFO.cpi}
              </p>
            </div>

            <div className="pt-2 border-t border-stone-border/80 flex flex-col gap-2">
              <span className="font-mono text-[10px] tracking-widest uppercase text-stone-muted">
                RELEVANT COURSEWORK
              </span>
              <p className="text-xs text-stone-muted leading-relaxed">
                {EDUCATION_INFO.coursework.join(' · ')}
              </p>
            </div>
          </div>

          {/* Problem Solving */}
          <div className="p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] tracking-widest uppercase text-stone-muted">
                PROBLEM SOLVING
              </span>
              <a
                href={SOCIAL_LINKS.leetcode}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11px] text-stone-muted hover:text-stone-ink transition-colors tabular-nums"
              >
                KNIGHT · LEETCODE ↗
              </a>
            </div>

            <div className="grid grid-cols-3 border border-stone-border bg-stone-bg rounded divide-x divide-stone-border">
              <div className="p-3 flex flex-col gap-0.5">
                <span className="font-sans font-bold text-xl text-stone-ink tabular-nums">
                  1944
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                  Knight Rating
                </span>
              </div>
              <div className="p-3 flex flex-col gap-0.5">
                <span className="font-sans font-bold text-xl text-stone-ink tabular-nums">
                  3.63%
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                  Global Top
                </span>
              </div>
              <div className="p-3 flex flex-col gap-0.5">
                <span className="font-sans font-bold text-xl text-stone-ink tabular-nums">
                  700+
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                  DSA Solved
                </span>
              </div>
            </div>

            <ul className="flex flex-col gap-2 text-sm text-stone-ink leading-relaxed">
              {PROBLEM_SOLVING_HIGHLIGHTS.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-mono text-stone-muted" aria-hidden="true">
                    →
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Positions of Responsibility */}
          <div className="p-6 flex flex-col gap-4">
            <span className="font-mono text-[11px] tracking-widest uppercase text-stone-muted">
              POSITIONS OF RESPONSIBILITY
            </span>

            <div className="flex flex-col divide-y divide-stone-border/80">
              {POSITIONS_OF_RESPONSIBILITY.map((pos) => (
                <div key={pos.role} className="py-3.5 first:pt-0 last:pb-0 flex flex-col gap-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-sans font-bold text-base text-stone-ink">
                      {pos.role}
                    </h3>
                    <span className="font-mono text-[11px] text-stone-muted tabular-nums shrink-0">
                      {pos.period}
                    </span>
                  </div>
                  <p className="text-sm text-stone-muted">{pos.organization}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
