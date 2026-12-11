import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import BackgroundSection from './components/BackgroundSection';
import FooterSection from './components/FooterSection';
import ProjectDetailModal from './components/ProjectDetailModal';
import ResumeModal from './components/ResumeModal';
import { ProjectItem } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('top');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);

  useEffect(() => {
    const sectionIds = ['top', 'skills', 'projects', 'background', 'contact'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      let current = 'top';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectSkill = (skill: string) => {
    setSelectedSkill((prev) => {
      const next = prev === skill ? null : skill;
      if (next) {
        const projectsEl = document.getElementById('projects');
        if (projectsEl) {
          projectsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-stone-bg text-stone-ink">
      <Navbar activeSection={activeSection} />

      <main className="no-print">
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <SkillsSection
          selectedSkill={selectedSkill}
          onSelectSkill={handleSelectSkill}
        />
        <ProjectsSection
          selectedSkill={selectedSkill}
          onClearFilter={() => setSelectedSkill(null)}
          onOpenProject={(project) => setActiveProject(project)}
        />
        <BackgroundSection />
      </main>

      <FooterSection onOpenResume={() => setResumeOpen(true)} />

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
