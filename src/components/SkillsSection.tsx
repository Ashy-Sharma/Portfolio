import { SKILL_GROUPS } from '../data/portfolioData';
import TechLogo from './TechLogo';

interface SkillsSectionProps {
  selectedSkill: string | null;
  onSelectSkill: (skill: string) => void;
}

export default function SkillsSection({ selectedSkill, onSelectSkill }: SkillsSectionProps) {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[11px] tracking-widest uppercase text-stone-muted">
            01 / SKILLS &amp; TECH STACK
          </span>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl tracking-tight text-stone-ink">
            Core engineering stack
          </h2>
        </div>
        <div className="flex flex-col items-start md:items-end gap-2">
          <p className="text-sm text-stone-muted max-w-md text-pretty md:text-right">
            Focused on backend services, asynchronous messaging, relational schemas, and algorithmic problem solving in C++.
          </p>
          {selectedSkill && (
            <button
              type="button"
              onClick={() => onSelectSkill(selectedSkill)}
              className="font-mono text-[11px] text-stone-ink underline underline-offset-4 hover:text-stone-muted transition-colors cursor-pointer"
            >
              Filtering projects by &ldquo;{selectedSkill}&rdquo; · Clear
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-stone-border bg-stone-card rounded-md divide-y sm:divide-y-0 sm:divide-x divide-stone-border">
        {SKILL_GROUPS.map((group) => (
          <div key={group.category} className="p-6 flex flex-col gap-4">
            <span className="font-mono text-[11px] tracking-widest uppercase text-stone-muted">
              {group.category}
            </span>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => {
                const isSelected = selectedSkill === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => onSelectSkill(item)}
                    title={`Highlight projects using ${item}`}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border font-mono text-xs transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-stone-ink bg-stone-ink text-stone-bg'
                        : 'border-stone-border bg-stone-bg text-stone-ink hover:border-stone-ink'
                    }`}
                  >
                    <TechLogo name={item} />
                    <span>{item}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
