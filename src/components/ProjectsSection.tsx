import { PROJECTS, ProjectItem } from '../data/portfolioData';
import TechLogo from './TechLogo';

interface ProjectsSectionProps {
  selectedSkill: string | null;
  onClearFilter: () => void;
  onOpenProject: (project: ProjectItem) => void;
}

export default function ProjectsSection({
  selectedSkill,
  onClearFilter,
  onOpenProject,
}: ProjectsSectionProps) {
  const filteredProjects = selectedSkill
    ? PROJECTS.filter((project) => project.skillMatches.includes(selectedSkill))
    : PROJECTS;

  return (
    <section id="projects" className="border-t border-stone-border/80 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] tracking-widest uppercase text-stone-muted">
              02 / SELECTED PROJECTS
            </span>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl tracking-tight text-stone-ink">
              Systems I&apos;ve built
            </h2>
          </div>
          <div className="flex flex-col items-start md:items-end gap-2">
            <p className="text-sm text-stone-muted max-w-md text-pretty md:text-right">
              Production-minded backend architectures engineered for throughput, fault tolerance, and clean data integrity.
            </p>
            {selectedSkill && (
              <button
                type="button"
                onClick={onClearFilter}
                className="font-mono text-[11px] text-stone-ink underline underline-offset-4 hover:text-stone-muted transition-colors cursor-pointer"
              >
                Showing {filteredProjects.length} of {PROJECTS.length} for {selectedSkill} · Show all
              </button>
            )}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="bg-stone-card border border-stone-border rounded-md p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <p className="font-sans font-semibold text-base text-stone-ink">
                {selectedSkill} is part of my core systems &amp; academic foundation.
              </p>
              <p className="text-sm text-stone-muted">
                Used across algorithmic problem solving (700+ LeetCode) and CS fundamentals coursework at IIIT Guwahati.
              </p>
            </div>
            <button
              type="button"
              onClick={onClearFilter}
              className="px-4 py-2 rounded bg-stone-ink text-stone-bg text-xs font-medium hover:bg-espresso transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Show all projects
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="bg-stone-card border border-stone-border rounded-md p-7 hover:border-stone-ink transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  <div className="lg:col-span-8 flex flex-col gap-3">
                    <div className="flex items-center gap-3 font-mono text-[11px] tracking-widest uppercase text-stone-muted">
                      <span>{project.number}</span>
                      <span>/</span>
                      <span>{project.category}</span>
                    </div>
                    <h3 className="font-sans font-bold text-2xl tracking-tight text-stone-ink">
                      {project.title}
                    </h3>
                    <p className="text-sm text-stone-muted leading-relaxed text-pretty">
                      {project.description}
                    </p>
                    <ul className="flex flex-col gap-2 text-sm text-stone-ink pt-1">
                      {project.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="font-mono text-stone-muted" aria-hidden="true">
                            →
                          </span>
                          <span>
                            {highlight.includes('adb exec-out') ? (
                              <>
                                Streamed emulator screens to the browser over STOMP/WebSocket using{' '}
                                <code className="font-mono text-xs bg-stone-bg px-1.5 py-0.5 rounded">
                                  adb exec-out
                                </code>
                                , and forwarded tap, swipe, and keyboard events back as ADB input commands.
                              </>
                            ) : (
                              highlight
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-4 flex flex-col justify-center gap-4 lg:border-l lg:border-stone-border lg:pl-6">
                    <div className="flex flex-col gap-2.5">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-stone-muted">
                        STACK
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-stone-border bg-stone-bg font-mono text-xs text-stone-ink"
                          >
                            <TechLogo name={tech} />
                            <span>{tech}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-3.5 border-t border-stone-border">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-stone-ink text-stone-bg text-xs font-medium hover:bg-espresso transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>GitHub</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-stone-border bg-stone-bg text-stone-ink text-xs font-medium hover:border-stone-ink transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>{project.actionLabel}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
