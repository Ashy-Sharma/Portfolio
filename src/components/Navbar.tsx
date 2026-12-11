import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
}

const NAV_LINKS = [
  { label: 'Home', href: '#top', id: 'top' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Background', href: '#background', id: 'background' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ activeSection }: NavbarProps) {
  const [localTime, setLocalTime] = useState<string>('08:27 pm');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = now
          .toLocaleTimeString('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          })
          .toLowerCase();
        setLocalTime(formatted);
      } catch {
        // Fallback if timezone formatting is unavailable
      }
    };

    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-stone-bg/95 backdrop-blur-sm border-b border-stone-border no-print">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        <a
          href="#top"
          className="font-sans font-bold text-base tracking-tight text-stone-ink flex items-center gap-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-ink rounded"
        >
          ASHISH<span className="text-xs align-top font-normal">®</span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-xs font-medium text-stone-muted">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`transition-colors whitespace-nowrap shrink-0 hover:text-stone-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-ink rounded px-1 py-0.5 ${
                  isActive ? 'text-stone-ink font-semibold' : ''
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div className="px-3 py-1.5 rounded-full border border-stone-border bg-stone-card/60 font-mono text-[11px] tracking-wider text-stone-muted flex items-center gap-2 whitespace-nowrap shrink-0">
            <span>LOCAL TIME</span>
            <span className="text-stone-ink font-medium tabular-nums">{localTime}</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-stone-border bg-stone-card text-stone-ink hover:border-stone-ink transition-colors"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t border-stone-border bg-stone-card px-6 py-3 flex items-center justify-between gap-4 text-xs font-medium text-stone-muted"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`py-2 transition-colors ${
                activeSection === link.id ? 'text-stone-ink font-semibold' : 'hover:text-stone-ink'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
