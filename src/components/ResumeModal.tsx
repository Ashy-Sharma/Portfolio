import { useEffect, useState } from 'react';
import { Download, ExternalLink, FileText, Printer, X } from 'lucide-react';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  EDUCATION_INFO,
  POSITIONS_OF_RESPONSIBILITY,
  PROBLEM_SOLVING_HIGHLIGHTS,
  PROJECTS,
  RESUME_PDF_PATH,
  SKILL_GROUPS,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [viewMode, setViewMode] = useState<'pdf' | 'structured'>('pdf');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/60 backdrop-blur-xs p-4 sm:p-6 print-only-backdrop"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-stone-card border border-stone-border rounded-xl shadow-2xl print-only-sheet"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-stone-card/95 backdrop-blur-sm border-b border-stone-border px-6 py-4 flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-stone-bg border border-stone-border">
            <button
              type="button"
              onClick={() => setViewMode('pdf')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                viewMode === 'pdf'
                  ? 'bg-stone-ink text-stone-bg'
                  : 'text-stone-muted hover:text-stone-ink'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Original PDF</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('structured')}
              className={`px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                viewMode === 'structured'
                  ? 'bg-stone-ink text-stone-bg'
                  : 'text-stone-muted hover:text-stone-ink'
              }`}
            >
              <span>Web CV</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={RESUME_PDF_PATH}
              download="Ashish_Sharma_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-stone-ink text-stone-bg text-xs font-medium hover:bg-espresso transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
            <a
              href={RESUME_PDF_PATH}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-stone-border bg-stone-bg text-stone-ink text-xs font-medium hover:border-stone-ink transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open PDF</span>
            </a>
            {viewMode === 'structured' && (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-stone-border bg-stone-bg text-stone-ink text-xs font-medium hover:border-stone-ink transition-colors cursor-pointer whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-stone-border bg-stone-bg text-stone-ink hover:border-stone-ink transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {viewMode === 'pdf' ? (
          <div className="p-4 sm:p-6 bg-stone-bg/50">
            <iframe
              src={RESUME_PDF_PATH}
              title="Ashish Sharma Resume PDF"
              className="w-full h-[72vh] rounded-md border border-stone-border bg-white"
            />
          </div>
        ) : (
          <div className="p-6 sm:p-8 flex flex-col gap-6">
            {/* Resume Header */}
            <div className="pb-5 border-b border-stone-border flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <h2
                  id="resume-modal-title"
                  className="font-sans font-bold text-2xl sm:text-3xl tracking-tight text-stone-ink"
                >
                  Ashish Sharma
                </h2>
                <p className="text-sm text-stone-muted mt-1">
                  {EDUCATION_INFO.degree} · {EDUCATION_INFO.institution}
                </p>
              </div>
              <div className="font-mono text-xs text-stone-muted flex flex-col sm:items-end gap-0.5 tabular-nums">
                <span>{CONTACT_EMAIL}</span>
                <span>+91 {CONTACT_PHONE}</span>
              </div>
            </div>

            {/* Education & Problem Solving */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-md border border-stone-border bg-stone-bg/70">
                <span className="font-mono text-[10px] tracking-widest uppercase text-stone-muted">
                  EDUCATION ({EDUCATION_INFO.period})
                </span>
                <p className="font-sans font-semibold text-sm text-stone-ink mt-1">
                  {EDUCATION_INFO.institution}
                </p>
                <p className="text-xs text-stone-muted mt-0.5 tabular-nums">
                  B.Tech CSE · CPI: {EDUCATION_INFO.cpi}
                </p>
                <p className="text-[11px] text-stone-muted mt-2 leading-relaxed">
                  Coursework: {EDUCATION_INFO.coursework.join(', ')}
                </p>
              </div>
              <div className="p-4 rounded-md border border-stone-border bg-stone-bg/70 flex flex-col justify-between gap-3">
                <div>
                  <span className="font-mono text-[10px] tracking-widest uppercase text-stone-muted">
                    PROBLEM SOLVING
                  </span>
                  <ul className="mt-1.5 flex flex-col gap-1 text-xs text-stone-ink leading-relaxed">
                    {PROBLEM_SOLVING_HIGHLIGHTS.map((item, idx) => (
                      <li key={idx}>· {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="pt-2 border-t border-stone-border/60">
                  <span className="font-mono text-[10px] tracking-widest uppercase text-stone-muted">
                    POSITIONS OF RESPONSIBILITY
                  </span>
                  <ul className="mt-1 flex flex-col gap-0.5 text-xs text-stone-muted">
                    {POSITIONS_OF_RESPONSIBILITY.map((pos) => (
                      <li key={pos.role}>
                        {pos.role}, {pos.organization} ({pos.period})
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Skills Summary */}
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] tracking-widest uppercase text-stone-muted">
                TECHNICAL SKILLS
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.category} className="flex flex-col gap-0.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                      {group.category}
                    </span>
                    <span className="text-stone-ink">{group.items.join(' · ')}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects */}
            <div className="flex flex-col gap-4">
              <span className="font-mono text-[11px] tracking-widest uppercase text-stone-muted">
                PROJECTS
              </span>
              {PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className="pt-3 border-t border-stone-border/70 flex flex-col gap-1.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-sans font-bold text-base text-stone-ink">
                      {project.title}
                    </h3>
                    <span className="font-mono text-[11px] text-stone-muted">
                      {project.stack.join(' · ')}
                    </span>
                  </div>
                  <ul className="flex flex-col gap-1 text-xs text-stone-muted leading-relaxed">
                    {project.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-mono text-stone-ink" aria-hidden="true">
                          →
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
