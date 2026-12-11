import { useEffect } from 'react';
import { X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const { details } = project;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/60 backdrop-blur-xs p-4 sm:p-6 no-print"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-stone-card border border-stone-border rounded-xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-stone-card/95 backdrop-blur-sm border-b border-stone-border px-6 py-4 flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[11px] tracking-widest uppercase text-stone-muted">
              {project.number} / {project.category} · {details.actionLabel}
            </span>
            <h3
              id="project-modal-title"
              className="font-sans font-bold text-xl sm:text-2xl tracking-tight text-stone-ink"
            >
              {details.modalTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close technical modal"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-stone-border bg-stone-bg text-stone-ink hover:border-stone-ink transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-6">
          <p className="text-sm text-stone-muted leading-relaxed text-pretty">
            {details.subtitle}
          </p>

          {/* Metrics Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border border-stone-border bg-stone-bg rounded-md divide-y sm:divide-y-0 sm:divide-x divide-stone-border">
            {details.metrics.map((metric) => (
              <div key={metric.label} className="p-3.5 flex flex-col gap-1">
                <span className="font-mono text-[10px] tracking-widest uppercase text-stone-muted">
                  {metric.label}
                </span>
                <span className="font-mono text-sm font-semibold text-stone-ink tabular-nums">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>

          {/* Architecture Flow */}
          {details.architectureFlow && (
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] tracking-widest uppercase text-stone-muted">
                SYSTEM FLOW
              </span>
              <div className="flex flex-wrap items-center gap-2 p-4 rounded-md border border-stone-border bg-stone-bg">
                {details.architectureFlow.map((step, index) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded border border-stone-border bg-stone-card font-mono text-xs text-stone-ink">
                      {step}
                    </span>
                    {index < details.architectureFlow!.length - 1 && (
                      <span className="font-mono text-xs text-stone-muted" aria-hidden="true">
                        →
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {details.sections.map((section) => (
              <div
                key={section.heading}
                className="flex flex-col gap-2.5 p-4 rounded-md border border-stone-border bg-stone-bg/60"
              >
                <h4 className="font-sans font-semibold text-sm text-stone-ink">
                  {section.heading}
                </h4>
                <ul className="flex flex-col gap-2 text-xs text-stone-muted leading-relaxed">
                  {section.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono text-stone-ink" aria-hidden="true">
                        ·
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Code / Schema Excerpt */}
          {details.codeSnippet && (
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] tracking-widest uppercase text-stone-muted">
                {details.codeSnippet.label}
              </span>
              <pre className="p-4 rounded-md bg-espresso text-stone-bg font-mono text-xs overflow-x-auto leading-relaxed">
                <code>{details.codeSnippet.code}</code>
              </pre>
            </div>
          )}

          <div className="pt-4 border-t border-stone-border flex flex-wrap items-center justify-between gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-stone-ink text-stone-bg text-xs font-medium hover:bg-espresso transition-colors"
            >
              <span>View Repository</span>
              <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded border border-stone-border bg-stone-bg text-stone-ink text-xs font-medium hover:border-stone-ink transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
