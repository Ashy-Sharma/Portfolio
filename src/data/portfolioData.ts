export interface RoleItem {
  title: string;
  sub: string;
  count: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ProjectModalDetails {
  modalTitle: string;
  actionLabel: string;
  subtitle: string;
  metrics: { label: string; value: string }[];
  architectureFlow?: string[];
  sections: {
    heading: string;
    items: string[];
  }[];
  codeSnippet?: {
    label: string;
    code: string;
  };
}

export interface ProjectItem {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  highlights: string[];
  stack: string[];
  skillMatches: string[];
  githubUrl: string;
  actionLabel: string;
  details: ProjectModalDetails;
}

export const RESUME_PDF_PATH = `${import.meta.env.BASE_URL}assets/aistudio/Resume_a7297e4f.pdf`;

export const PORTRAIT_PRIMARY_SRC =
  `${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Image_8vpi798vpi798vpi_ebbb0f3f.png`;

export const PORTRAIT_FALLBACK_SRC =
  `${import.meta.env.BASE_URL}src/assets/images/ashish_portrait_bw_1797001941350.jpg`;

export const ROLES: RoleItem[] = [
  {
    title: 'Java Backend Engineer',
    sub: 'Spring Boot · REST APIs · MySQL',
    count: '01 / 04',
  },
  {
    title: 'Distributed Systems',
    sub: 'RabbitMQ · Redis · Docker Compose',
    count: '02 / 04',
  },
  {
    title: 'Knight in LeetCode',
    sub: 'Rating 1944 (Top 3.63%) · 700+ DSA',
    count: '03 / 04',
  },
  {
    title: 'CS Undergrad @ IIITG',
    sub: 'B.Tech CSE (2024–2028) · 9.33 CPI',
    count: '04 / 04',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'PROGRAMMING & WEB',
    items: ['C++', 'Java', 'Python', 'C', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    category: 'BACKEND & DATABASES',
    items: ['Spring Boot', 'REST APIs', 'WebSocket (STOMP)', 'JWT', 'MySQL', 'JDBC', 'SQL'],
  },
  {
    category: 'DISTRIBUTED & INFRA',
    items: ['RabbitMQ', 'Redis', 'Docker Compose', 'Docker', 'Flyway', 'Testcontainers', 'Git'],
  },
  {
    category: 'CORE CS',
    items: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networking'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'webhook-delivery',
    number: '01',
    category: 'ASYNCHRONOUS EVENT DELIVERY PLATFORM',
    title: 'Webhook Delivery Service',
    description:
      'A reliable webhook delivery platform that queues events, retries failures, and recovers work after worker crashes. RabbitMQ, MySQL, and Redis handle delivery, recovery, and per-endpoint rate limits.',
    highlights: [
      'Built REST APIs for owner-scoped webhook subscriptions, event-type validation, event publishing, and admin-only retry/replay secured with JWT; backed by RabbitMQ publisher confirms, manual acks, and Flyway-migrated per-attempt MySQL audit logs.',
      'Designed a retry pipeline using TTL and dead-letter queue tiers (2s → 10s → 30s, 5 max attempts) with separate poison and dead-letter queues; throttled deliveries are deferred without consuming the HTTP retry budget.',
      'Prevented concurrent duplicate sends with fenced, atomic status-and-claim-timestamp updates in MySQL; scheduled reconciliation recovers pending deliveries and expired worker claims after crashes or failed broker publishes.',
      'Implemented per-endpoint Redis sorted-set sliding-window rate limiting (30 requests per 60s) with explicit failure-mode and timeout handling, plus timestamp-bound HMAC-SHA256 request signing.',
      'Load-tested with k6 on Docker Compose (16 consumers, 200 ms simulated receiver): sustained 50 events/s for 2 min with 6,001/6,001 delivered and 845 ms p95 latency; recovered all 101 in-flight events after mid-run kill and verified flows with Testcontainers.',
    ],
    stack: ['Java', 'Spring Boot', 'MySQL', 'RabbitMQ', 'Redis', 'Docker', 'Flyway', 'Testcontainers'],
    skillMatches: [
      'Java',
      'Spring Boot',
      'REST APIs',
      'JWT',
      'MySQL',
      'SQL',
      'RabbitMQ',
      'Redis',
      'Docker',
      'Docker Compose',
      'Flyway',
      'Testcontainers',
    ],
    githubUrl: 'https://github.com/Ashy-Sharma/Webhook-Delivery-Service',
    actionLabel: 'Benchmarks',
    details: {
      modalTitle: 'Webhook Delivery Service — k6 Benchmarks & Reliability',
      actionLabel: 'Benchmarks',
      subtitle:
        'Single-node Docker Compose k6 load test (16 consumers, 200 ms simulated receiver) & Testcontainers verification',
      metrics: [
        { label: 'Delivered', value: '6,001 / 6,001' },
        { label: 'Throughput', value: '50 events/s (2m)' },
        { label: 'p95 Latency', value: '845 ms' },
        { label: 'Crash Recovery', value: '101 / 101' },
      ],
      architectureFlow: [
        'JWT REST Ingest API',
        'MySQL Outbox (Flyway)',
        'RabbitMQ Publisher Confirms',
        'Fenced Atomic Claim Worker',
        'TTL Tiers (2s→10s→30s) / DLQ',
      ],
      sections: [
        {
          heading: 'Fault Tolerance & Deduplication',
          items: [
            'Fenced, atomic status-and-claim-timestamp SQL updates prevent concurrent duplicate sends per delivery ID.',
            'Scheduled reconciliation recovers pending deliveries and expired worker claims after crashes or failed broker publishes.',
            'Throttled deliveries are deferred cleanly without consuming the 5-attempt HTTP retry budget; separate poison and DLQ queues isolate bad payloads.',
          ],
        },
        {
          heading: 'Rate Limiting, Signing & Tests',
          items: [
            'Per-endpoint Redis ZSET sliding-window limiter (30 req / 60s) with explicit failure-mode and timeout handling.',
            'Timestamp-bound HMAC-SHA256 request signing for downstream payload authenticity.',
            'Testcontainers integration suites run against real MySQL, Redis, and RabbitMQ for API, recovery, and rate-limit flows.',
          ],
        },
      ],
      codeSnippet: {
        label: 'Redis ZSET Sliding Window & Fenced Claim Pattern',
        code: `-- Per-endpoint sliding window (30 req / 60s)\nZREMRANGEBYSCORE rl:endpoint:{id} 0 (now_ms - 60000)\nZCARD rl:endpoint:{id}\nZADD rl:endpoint:{id} now_ms delivery_uuid\n\n-- Fenced atomic worker claim in MySQL\nUPDATE webhook_deliveries\nSET status = 'IN_FLIGHT', claimed_by = ?, claim_expires_at = ?\nWHERE id = ? AND status IN ('PENDING', 'RETRY') AND (claim_expires_at IS NULL OR claim_expires_at < NOW());`,
      },
    },
  },
  {
    id: 'applivo',
    number: '02',
    category: 'LIVE ANDROID APP DEMO PLATFORM',
    title: 'AppLivo',
    description:
      'A browser-based platform for trying Android apps in live emulators. It starts Dockerized devices on demand and streams their screens and user input between the browser and Android.',
    highlights: [
      'Built a browser-based Android app demo platform that provisions Docker-based emulators on demand and translates browser tap, swipe, and keyboard input into ADB commands.',
      'Secured the API with JWT authentication (refresh-token rotation, access-token blacklisting), role-based authorization, and ownership validation for resource access.',
      'Streamed emulator screens to the browser over STOMP/WebSocket using adb exec-out, and forwarded tap, swipe, and keyboard events back as ADB input commands.',
      'Developed a versioned APK pipeline with file validation, ABI compatibility checks, detailed installation error reporting, and automated cleanup of crashed or idle emulator sessions.',
    ],
    stack: ['Java', 'Spring Boot', 'MySQL', 'Docker', 'WebSocket (STOMP)', 'JWT'],
    skillMatches: ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'Docker', 'WebSocket (STOMP)', 'JWT'],
    githubUrl: 'https://github.com/Ashy-Sharma/Applivo-Backend',
    actionLabel: 'Walkthrough',
    details: {
      modalTitle: 'AppLivo — Live Android Emulator Streaming Architecture',
      actionLabel: 'Walkthrough',
      subtitle: 'On-demand Dockerized emulator provisioning, STOMP frame streaming, and versioned APK pipeline',
      metrics: [
        { label: 'Transport', value: 'STOMP / WebSocket' },
        { label: 'Frame Capture', value: 'adb exec-out' },
        { label: 'Auth Security', value: 'Rotation + Blacklist' },
        { label: 'Provisioning', value: 'Docker On-Demand' },
      ],
      architectureFlow: [
        'Browser Canvas & Input',
        'JWT Auth & Ownership Guard',
        'STOMP WebSocket Broker',
        'ADB Command & Stream Bridge',
        'Docker Emulator Container',
      ],
      sections: [
        {
          heading: 'Security & Multi-Tenant Isolation',
          items: [
            'JWT authentication with refresh-token rotation and access-token blacklisting on revocation.',
            'Role-based authorization and strict resource ownership validation before attaching to an emulator session.',
            'Automated cleanup sweeps crashed or idle emulator containers to reclaim host resources.',
          ],
        },
        {
          heading: 'APK Pipeline & Input Forwarding',
          items: [
            'Versioned APK upload pipeline performing file validation and ABI compatibility checks prior to install.',
            'Detailed ADB installation error reporting surfaced back to the uploader.',
            'Streams screen frames via adb exec-out over STOMP/WebSocket while translating taps, swipes, and keystrokes into ADB input commands.',
          ],
        },
      ],
      codeSnippet: {
        label: 'STOMP Session & ADB Input Dispatch Flow',
        code: `@MessageMapping("/emulator/{sessionId}/input")\npublic void forwardInput(@DestinationVariable String sessionId, InputEvent event, Principal user) {\n    sessionGuard.assertOwner(sessionId, user.getName());\n    adbBridge.dispatchCommand(sessionId, event.toAdbInputArgs());\n}`,
      },
    },
  },
];

export const EDUCATION_INFO = {
  institution: 'Indian Institute of Information Technology, Guwahati',
  degree: 'Bachelor of Technology in Computer Science and Engineering',
  period: '2024 – 2028',
  cpi: '9.33',
  coursework: [
    'Data Structures',
    'Algorithms',
    'Object-Oriented Programming (Java)',
    'Computer Organization & Architecture',
    'Computer Networking',
    'Operating Systems',
    'DBMS',
    'Artificial Intelligence',
    'Linear Algebra',
    'Calculus',
  ],
};

export const PROBLEM_SOLVING_HIGHLIGHTS = [
  'LeetCode Knight (contest rating 1944, top 3.63% globally); solved 700+ DSA problems, strong in Arrays, Trees, Dynamic Programming, and Graphs.',
];

export const POSITIONS_OF_RESPONSIBILITY = [
  {
    role: 'Technical Team Member',
    organization: 'E-Cell IIIT Guwahati',
    period: 'Apr–Oct 2025',
  },
  {
    role: 'Club Coordinator',
    organization: 'Afsaane – Drama Club',
    period: 'Feb–Jul 2025',
  },
];

export const CONTACT_EMAIL = 'ashy07sharma@gmail.com';
export const CONTACT_PHONE = '6398901951';

export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/ashish-sharma-48682031b',
  github: 'https://github.com/Ashy-Sharma',
  leetcode: 'https://leetcode.com/u/Ashish_Sharma_07/',
};
