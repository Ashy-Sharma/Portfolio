import { useState } from 'react';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  SOCIAL_LINKS,
} from '../data/portfolioData';

interface FooterSectionProps {
  onOpenResume: () => void;
}

export default function FooterSection({ onOpenResume }: FooterSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(CONTACT_EMAIL).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => {
      setCopied(false);
    }, 2200);
  };

  return (
    <footer id="contact" className="bg-espresso text-stone-bg rounded-t-3xl pt-20 pb-10 no-print">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl flex flex-col gap-6 pb-16">
          <span className="font-mono text-[11px] tracking-widest uppercase text-espresso-muted">
            04 / LET&apos;S MAKE SOMETHING USEFUL
          </span>

          <h2 className="font-sans font-bold text-4xl sm:text-[56px] leading-tight tracking-tight text-stone-bg">
            Have a problem
            <br />
            worth <em className="font-serif italic font-normal text-sand">solving?</em>
          </h2>

          <p className="text-sm sm:text-base text-espresso-muted leading-relaxed max-w-xl text-pretty">
            I&apos;m open to backend engineering internships and collaborations — from resilient Spring Boot APIs and RabbitMQ retry pipelines to real-time WebSocket services and clean database architecture.
          </p>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-stone-bg text-espresso text-sm font-medium hover:bg-sand-bright transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand"
            >
              <span>
                {copied
                  ? `Copied: ${CONTACT_EMAIL}`
                  : `Copy email · ${CONTACT_EMAIL}`}
              </span>
              <span aria-hidden="true">↗</span>
            </button>
            <a
              href={`tel:+91${CONTACT_PHONE}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-espresso-border bg-espresso-surface text-stone-bg text-sm font-medium hover:border-espresso-muted transition-colors tabular-nums whitespace-nowrap shrink-0"
            >
              <span>+91 {CONTACT_PHONE}</span>
            </a>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-espresso-border bg-espresso-surface text-stone-bg text-sm font-medium hover:border-espresso-muted transition-colors whitespace-nowrap shrink-0"
            >
              <span>GitHub</span>
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-espresso-border bg-espresso-surface text-stone-bg text-sm font-medium hover:border-espresso-muted transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Resume PDF</span>
            </button>
          </div>
        </div>

        {/* Bottom Footer Bar */}
        <div className="pt-8 border-t border-espresso-border flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-widest uppercase text-espresso-muted">
          <span className="font-sans font-bold text-xs tracking-tight text-stone-bg">
            ASHISH SHARMA <span className="font-normal">®</span>
          </span>
          <span>DESIGNED WITH INTENT. BUILT FOR SCALE.</span>
          <div className="flex items-center gap-5">
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-stone-bg transition-colors"
            >
              LINKEDIN ↗
            </a>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-stone-bg transition-colors"
            >
              GITHUB ↗
            </a>
            <a
              href={SOCIAL_LINKS.leetcode}
              target="_blank"
              rel="noreferrer"
              className="hover:text-stone-bg transition-colors"
            >
              LEETCODE ↗
            </a>
          </div>
          <span>© 2026 ASHISH SHARMA</span>
        </div>
      </div>
    </footer>
  );
}
