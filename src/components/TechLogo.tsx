import {
  Binary,
  Boxes,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Network,
  Palette,
  Webhook,
} from 'lucide-react';

interface TechLogoProps {
  name: string;
  className?: string;
}

export default function TechLogo({ name, className = 'w-3.5 h-3.5 shrink-0' }: TechLogoProps) {
  switch (name) {
    case 'Java':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
          <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
          <path d="M6 2v3" />
          <path d="M10 2v3" />
          <path d="M14 2v3" />
        </svg>
      );

    case 'C++':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2L20.66 7v10L12 22L3.34 17V7L12 2Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M10.5 9.2a3.5 3.5 0 1 0 0 5.6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M14.5 10.5v3M13 12h3M18.2 10.5v3M16.7 12h3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'C':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2L20.66 7v10L12 22L3.34 17V7L12 2Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M14.8 9.1a4 4 0 1 0 0 5.8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'Python':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 3c-3 0-4.5 1.2-4.5 3.5V9h5v1.2H6.5C4.5 10.2 3 11.7 3 14s1.5 3.8 3.5 3.8H8v-2.3c0-1.9 1.5-3.3 3.5-3.3h4.2c1.5 0 2.8-1.2 2.8-2.7V6.5C18.5 4.2 16 3 12 3Z" />
          <path d="M12 21c3 0 4.5-1.2 4.5-3.5V15h-5v-1.2h6c2 0 3.5-1.5 3.5-3.8s-1.5-3.8-3.5-3.8H16v2.3c0 1.9-1.5 3.3-3.5 3.3H8.3C6.8 11.8 5.5 13 5.5 14.5v3C5.5 19.8 8 21 12 21Z" />
          <circle cx="9.5" cy="6" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="18" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'Spring Boot':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5Z" />
          <path d="M8.5 15.5c2.5 1.5 6.5 0.5 7.5-4.5-3.5-0.5-6.5 1-7.5 4.5Z" />
          <path d="M8.5 15.5c1.5-1.5 3.5-2.5 5.5-3" />
        </svg>
      );

    case 'RabbitMQ':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M6 3v7h3V3a1.5 1.5 0 0 0-3 0Z" />
          <path d="M12 3v7h3V3a1.5 1.5 0 0 0-3 0Z" />
          <rect x="4" y="10" width="16" height="10" rx="2" />
          <rect x="13" y="13.5" width="3.5" height="3.5" rx="0.6" />
        </svg>
      );

    case 'Redis':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 3l8.5 4.2L12 11.4 3.5 7.2 12 3Z" />
          <path d="M3.5 12L12 16.2 20.5 12" />
          <path d="M3.5 16.5L12 20.7l8.5-4.2" />
        </svg>
      );

    case 'Docker':
    case 'Docker Compose':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M2 13.5h15.5c1.8 0 3.2-1 4-2.5-.8-.5-1.8-.6-2.7-.2.2-1-.2-2.1-1-2.8-.8.7-1.2 1.8-1 2.8H2v2.7Z" />
          <path d="M3 13.5c0 4 3.5 6.5 8 6.5 5 0 8.5-2.5 9.5-6.5" />
          <rect x="4.5" y="10" width="2.5" height="2.5" />
          <rect x="8" y="10" width="2.5" height="2.5" />
          <rect x="11.5" y="10" width="2.5" height="2.5" />
          <rect x="8" y="6.5" width="2.5" height="2.5" />
          <rect x="11.5" y="6.5" width="2.5" height="2.5" />
        </svg>
      );

    case 'Flyway':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M3 7h11l3 5-3 5H3l3-5-3-5Z" />
          <path d="M13 7h5l3 5-3 5h-5" />
        </svg>
      );

    case 'Testcontainers':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5Z" />
          <path d="M4 7l8 4.5L20 7" />
          <path d="M12 11.5v10" />
          <path d="M8.5 14.5l1.5 1.5 3-3" />
        </svg>
      );

    case 'JWT':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 2.5v5.5M12 16v5.5M4.2 6.8l4.5 3M15.3 14.2l4.5 3M19.8 6.8l-4.5 3M8.7 14.2l-4.5 3" />
        </svg>
      );

    case 'WebSocket (STOMP)':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M7 8l-4 4 4 4" />
          <path d="M17 8l4 4-4 4" />
          <path d="M3 12h18" />
        </svg>
      );

    case 'HTML':
      return <Code2 className={className} aria-hidden="true" />;

    case 'CSS':
      return <Palette className={className} aria-hidden="true" />;

    case 'JavaScript':
      return <FileCode2 className={className} aria-hidden="true" />;

    case 'Git':
      return <GitBranch className={className} aria-hidden="true" />;

    case 'SQL':
    case 'MySQL':
    case 'MySQL / JDBC':
    case 'JDBC':
    case 'DBMS':
      return <Database className={className} aria-hidden="true" />;

    case 'REST APIs':
      return <Webhook className={className} aria-hidden="true" />;

    case 'DSA':
    case 'DSA (650+ LC)':
      return <Binary className={className} aria-hidden="true" />;

    case 'OOP':
      return <Boxes className={className} aria-hidden="true" />;

    case 'Operating Systems':
      return <Cpu className={className} aria-hidden="true" />;

    case 'Networks':
    case 'Computer Networking':
      return <Network className={className} aria-hidden="true" />;

    default:
      return <Globe className={className} aria-hidden="true" />;
  }
}
