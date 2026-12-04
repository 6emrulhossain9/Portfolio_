export type ProjectCategory = 'Vibe Coded' | 'Web & Desktop' | 'Security';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  summary: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  badge?: string;
  imageKey?: 'findfriend' | 'nub' | 'voting' | 'game' | 'ticket' | 'security';
  isUserAdded?: boolean;
}

export type ResumeFocus = 'All' | 'Cybersecurity' | 'Cloud & DevOps' | 'Engineering';

export interface SkillGroup {
  label: string;
  domain: Exclude<ResumeFocus, 'All'>;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  note: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
}

export interface PracticeItem {
  title: string;
  period: string;
  highlights: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export interface PhotoItem {
  id: string;
  title: string;
  location: string;
  year: string;
  exif: string;
  aspect: 'landscape' | 'portrait';
  imageKey?: 'sylhet' | 'dhaka' | 'concrete' | 'river';
  customSrc?: string;
}

export interface SocialLinkItem {
  label: string;
  handle: string;
  href: string;
  external: boolean;
}

export interface DeckCardItem {
  id: string;
  quote: string;
  title: string;
  subtitle: string;
  tag: string;
}

export const PROFILE = {
  fullName: 'Md. Emrul Hossain',
  shortName: 'EMRUL',
  mastheadTitle: 'The Paper Portfolio',
  monogram: 'EMRUL HOSSAIN',
  location: 'Dhaka, BD',
  locationFull: 'Dhaka, Bangladesh',
  email: '6emrulhossain9@gmail.com',
  phone: '+8801753990590',
  linkedin: 'https://www.linkedin.com/in/6emrulhossain9',
  github: 'https://github.com/6emrulhossain9',
  instagram: 'https://www.instagram.com/6emrulhossain9/',
  twitter: 'https://x.com/6emrulhossain9',
  tryhackmeRank: 'TryHackMe Top 5%',
  degreeShort: 'BSc CSE · Expected Aug 2027',
  editorialLead:
    'Computer Science Engineering undergraduate in Dhaka focused on cybersecurity, cloud infrastructure, and AI-assisted web development. Builds practical software through rapid prototyping, rigorous debugging, and hands-on security labs.',
} as const;

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'findfriend-app',
    title: 'FindFriend',
    category: 'Vibe Coded',
    year: 'Nov 2026',
    summary:
      'Live TypeScript web application built and deployed with AI-assisted prototyping.',
    stack: ['TypeScript', 'Next.js', 'Vercel'],
    liveUrl: 'https://findfriend-seven.vercel.app',
    repoUrl: 'https://github.com/6emrulhossain9/FINDFRIEND',
    badge: 'NEW',
    imageKey: 'findfriend',
  },
  {
    id: 'nub-pages',
    title: 'NUB Pages',
    category: 'Vibe Coded',
    year: 'Nov 2026',
    summary:
      'Public web showcase built for the Northern University Bangladesh campus website.',
    stack: ['HTML', 'CSS', 'GitHub Pages'],
    repoUrl: 'https://github.com/6emrulhossain9/NUB-pages',
    badge: 'NEW',
    imageKey: 'nub',
  },
  {
    id: 'online-voting-system',
    title: 'University Voting',
    category: 'Web & Desktop',
    year: 'Oct 2025',
    summary:
      'Browser-based election platform managing voter participation, candidates, and vote tallying.',
    stack: ['PHP', 'JavaScript', 'HTML', 'CSS'],
    repoUrl: 'https://github.com/6emrulhossain9/OnlineVoting',
    imageKey: 'voting',
  },
  {
    id: '2d-opengl-game',
    title: '2D OpenGL Game',
    category: 'Web & Desktop',
    year: 'Aug 2026',
    summary:
      'Interactive 2D graphics game engineered in C++ with OpenGL rendering.',
    stack: ['C++', 'OpenGL'],
    repoUrl: 'https://github.com/6emrulhossain9/2D_OpenGL-Game',
    imageKey: 'game',
  },
  {
    id: 'bus-ticket-system',
    title: 'Bus Ticket System',
    category: 'Web & Desktop',
    year: 'May 2025',
    summary:
      'File-backed ticketing and reservation tool written in C for university coursework.',
    stack: ['C', 'File Handling', 'CLI'],
    imageKey: 'ticket',
  },
  {
    id: 'tryhackme-security-labs',
    title: 'Security Lab Briefs',
    category: 'Security',
    year: '2024 – 2026',
    summary:
      'XOR cipher recovery (W1seGuy), Linux privilege escalation (Pickle Rick, Neighbour), and OWASP Top 10.',
    stack: ['Python', 'CyberChef', 'Burp Suite', 'Nmap'],
    badge: 'TOP 5%',
    imageKey: 'security',
  },
];

export const ACHIEVEMENT_METRICS = [
  { overline: 'TryHackMe Rank', label: 'Top Profile', value: '5%' },
  { overline: 'Certifications', label: 'Earned', value: '12' },
  { overline: 'GitHub Repos', label: 'Public', value: '17' },
  { overline: 'CAD Design', label: 'Months', value: '13' },
] as const;

export const DECK_CARDS: DeckCardItem[] = [
  {
    id: 'card-thm-xor',
    quote:
      '“Recovered a weak XOR cipher key in W1seGuy through known-plaintext reasoning, Python scripting, and CyberChef analysis.”',
    title: 'W1seGuy Cryptanalysis',
    subtitle: 'TryHackMe · Top 5% Profile',
    tag: 'LAB 01',
  },
  {
    id: 'card-thm-privesc',
    quote:
      '“Executed end-to-end Linux enumeration, web exploitation, and privilege escalation across Neighbour, Pickle Rick, and MD2PDF.”',
    title: 'Linux & OWASP Labs',
    subtitle: 'TryHackMe · PortSwigger · DVWA',
    tag: 'LAB 02',
  },
  {
    id: 'card-aws-cloud',
    quote:
      '“Structured hands-on self-study covering AWS CloudWatch, CloudTrail, AWS Config, Docker, Linux administration, and SOC workflows.”',
    title: 'Cloud & DevSecOps',
    subtitle: 'AWS · LetsDefend · Network+',
    tag: 'LAB 03',
  },
  {
    id: 'card-reference',
    quote:
      '“Operated CAD production pipelines independently for 13 months with consistent accuracy, punctuality, and zero missed schedules.”',
    title: 'Siam Parvez',
    subtitle: 'Managing Director, LevelUP Service Ltd.',
    tag: 'REF 04',
  },
];

export const UNIFIED_RESUME = {
  summary:
    'Final-year Computer Science Engineering undergraduate (Northern University Bangladesh, expected Aug 2027). Combines cybersecurity analysis, AWS cloud & Linux administration, CAD production discipline, and AI-assisted full-stack prototyping.',
  skillGroups: [
    {
      label: 'Security & VAPT',
      domain: 'Cybersecurity',
      items: [
        'OWASP Top 10',
        'Web App Security',
        'SQL Injection',
        'Vulnerability Assessment',
        'Log Analysis',
        'Linux Enumeration',
        'Privilege Escalation',
        'XOR Cryptanalysis',
      ],
    },
    {
      label: 'Security Tooling',
      domain: 'Cybersecurity',
      items: [
        'Nmap',
        'Burp Suite',
        'Nessus',
        'Wireshark',
        'Metasploit',
        'Hashcat',
        'John the Ripper',
        'Hydra',
        'Gobuster',
        'Shodan',
        'SpiderFoot',
        'CyberChef',
      ],
    },
    {
      label: 'Cloud, DevOps & Systems',
      domain: 'Cloud & DevOps',
      items: [
        'AWS CloudWatch',
        'AWS CloudTrail',
        'AWS Config',
        'Docker',
        'Linux Administration',
        'Windows',
        'TCP/IP & DNS',
        'Bash Scripting',
        'Git & GitHub',
      ],
    },
    {
      label: 'Engineering & Vibe Coding',
      domain: 'Engineering',
      items: [
        'Python',
        'C / C++',
        'PHP',
        'JavaScript / TypeScript',
        'HTML / CSS',
        'Assembly',
        'Claude Code / Codex',
        'Testing & Debugging',
      ],
    },
    {
      label: 'Operations & Languages',
      domain: 'Engineering',
      items: [
        'Bangla & English',
        'CAD Production',
        'Customer Support',
        'Technical Troubleshooting',
        'Remote Collaboration',
      ],
    },
  ] as SkillGroup[],
  experience: [
    {
      role: 'Graphics Designer (Rhinestone Designer)',
      organization: 'LevelUP Service Ltd. · IT Services',
      period: 'Jun 2025 – Jul 2026',
      note: 'Operated CAD software for 13 months delivering accurate production files on schedule.',
    },
    {
      role: 'Citizen Science Volunteer',
      organization: 'Zooniverse · Remote',
      period: 'Jul 2025 – Present',
      note: 'Classify observational datasets for astrophysics, planetary science, and wildlife research.',
    },
  ] as ExperienceItem[],
  practice: [
    {
      title: 'TryHackMe Hands-On Labs (Top 5%)',
      period: 'Nov 2024 – Present',
      highlights: [
        'W1seGuy: Recovered weak XOR key using Python and CyberChef.',
        'Neighbour & Pickle Rick: Linux enumeration, exploitation, and privilege escalation.',
        'MD2PDF, Google Dorking & OWASP Top 10 2025 design flaws.',
      ],
    },
    {
      title: 'Cloud Security, SOC & Web Labs',
      period: '2025 – 2026',
      highlights: [
        'Self-study: AWS CloudWatch, CloudTrail, AWS Config, and Network+ fundamentals.',
        'Active practice on LetsDefend (SOC), PortSwigger Academy, and DVWA.',
      ],
    },
  ] as PracticeItem[],
  education: [
    {
      institution: 'Northern University Bangladesh',
      degree: 'BSc in Computer Science Engineering',
      period: 'Sep 2023 – Aug 2027 (Expected)',
    },
    {
      institution: 'Bera Govt. College',
      degree: 'Higher Secondary Certificate (HSC), Science',
      period: '2020 – 2022',
    },
  ] as EducationItem[],
  certifications: [
    { title: 'Cyber Job Simulation', issuer: 'Deloitte Australia (Forage)', date: 'Aug 2026' },
    { title: 'Cybersecurity Job Simulation', issuer: 'Mastercard (Forage)', date: 'Jul 2026' },
    { title: 'Ethical Hacking Certification', issuer: 'eShikhon.com', date: 'Jun 2025' },
    { title: 'Cybersecurity Foundations', issuer: 'LinkedIn Learning', date: 'Feb 2025' },
    { title: 'SQL Injection Attacks', issuer: 'EC-Council', date: 'Feb 2025' },
    { title: 'Cybersecurity Awareness', issuer: 'HP LIFE', date: 'Feb 2025' },
    { title: 'SOC Member', issuer: 'LetsDefend', date: 'Feb 2025' },
    { title: 'Network Cable', issuer: 'LetsDefend', date: 'Feb 2025' },
    { title: 'C Programming', issuer: '10 Minute School', date: 'Feb 2025' },
    { title: 'Dark Web, Anonymity & Crypto', issuer: 'EC-Council', date: 'Dec 2024' },
    { title: 'Mobile Photography & Videography', issuer: '10 Minute School', date: 'Dec 2022' },
    { title: 'Citizen Science Volunteer', issuer: 'Zooniverse', date: '2025' },
  ] as CertificationItem[],
  reference: {
    name: 'Siam Parvez',
    role: 'Managing Director, LevelUP Service Ltd.',
    contact: 'Mirpur, Dhaka · +8801706176979 · siam@lspvt.com',
  },
} as const;

export const INITIAL_PHOTOS: PhotoItem[] = [
  {
    id: 'sylhet-mist',
    title: 'Morning Mist, Tea Slopes',
    location: 'Sylhet, Bangladesh',
    year: '2026',
    exif: '28mm · f/1.8 · 1/640s · ISO 100',
    aspect: 'landscape',
    imageKey: 'sylhet',
  },
  {
    id: 'old-dhaka-rain',
    title: 'Lanterns After Monsoon',
    location: 'Old Dhaka',
    year: '2026',
    exif: '35mm · f/2.0 · 1/60s · ISO 800',
    aspect: 'portrait',
    imageKey: 'dhaka',
  },
  {
    id: 'concrete-light',
    title: 'Concrete Geometry',
    location: 'Sher-e-Bangla Nagar, Dhaka',
    year: '2025',
    exif: '50mm · f/5.6 · 1/1000s · ISO 100',
    aspect: 'landscape',
    imageKey: 'concrete',
  },
  {
    id: 'river-dusk',
    title: 'Moored at Twilight',
    location: 'Bengal Delta',
    year: '2025',
    exif: '40mm · f/2.4 · 1/125s · ISO 400',
    aspect: 'portrait',
    imageKey: 'river',
  },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    label: 'Email',
    handle: '6emrulhossain9@gmail.com',
    href: 'mailto:6emrulhossain9@gmail.com',
    external: false,
  },
  {
    label: 'LinkedIn',
    handle: 'in/6emrulhossain9',
    href: 'https://www.linkedin.com/in/6emrulhossain9',
    external: true,
  },
  {
    label: 'GitHub',
    handle: 'github.com/6emrulhossain9',
    href: 'https://github.com/6emrulhossain9',
    external: true,
  },
  {
    label: 'Instagram',
    handle: '@6emrulhossain9',
    href: 'https://www.instagram.com/6emrulhossain9/',
    external: true,
  },
  {
    label: 'X / Twitter',
    handle: '@6emrulhossain9',
    href: 'https://x.com/6emrulhossain9',
    external: true,
  },
  {
    label: 'Phone',
    handle: '+880 1753 990590',
    href: 'tel:+8801753990590',
    external: false,
  },
];
