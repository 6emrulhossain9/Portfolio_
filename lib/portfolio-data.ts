export type ProjectCategory = 'Web Apps' | 'Systems' | 'Security';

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
  imageSrc: string;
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
  degreeShort: 'BSc CSE · Aug 2027',
  editorialLead:
    'Dhaka-based Computer Science undergraduate focused on Cybersecurity, Cloud Infrastructure & Modern Web Apps.',
} as const;

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'aster-app',
    title: 'Aster',
    category: 'Web Apps',
    year: '2026',
    summary: 'Your people, in orbit.',
    stack: ['Cloudflare Workers', 'TypeScript', 'Web'],
    liveUrl: 'https://aster.knowfriend.workers.dev/',
    badge: 'NEW',
    imageSrc: '/projects/aster-home.png',
  },
  {
    id: 'quietpages-app',
    title: 'QuietPages',
    category: 'Web Apps',
    year: '2026',
    summary: 'Personal daybook journal, anywhere.',
    stack: ['Next.js', 'TypeScript', 'Web'],
    liveUrl: 'https://quietpages.ai.studio',
    badge: 'NEW',
    imageSrc: '/projects/quietpages-home.png',
  },
  {
    id: 'online-voting-system',
    title: 'University Voting',
    category: 'Systems',
    year: '2025',
    summary: 'University election & ballot platform.',
    stack: ['PHP', 'JavaScript', 'HTML', 'CSS'],
    repoUrl: 'https://github.com/6emrulhossain9/OnlineVoting',
    imageSrc: '/projects/voting-home.png',
  },
  {
    id: 'bus-ticket-system',
    title: 'Bus Ticket System',
    category: 'Systems',
    year: '2025',
    summary: 'File-backed CLI seat reservation.',
    stack: ['C', 'File Handling', 'CLI'],
    imageSrc: '/projects/ticket-home.png',
  },
  {
    id: 'tryhackme-security-labs',
    title: 'Security Labs',
    category: 'Security',
    year: '2026',
    summary: 'XOR recovery, Linux privesc & OWASP.',
    stack: ['Python', 'CyberChef', 'Burp Suite', 'Nmap'],
    badge: 'TOP 5%',
    imageSrc: '/projects/security-home.png',
  },
];

export const ACHIEVEMENT_METRICS = [
  { overline: 'TryHackMe Rank', label: 'Top Profile', value: '5%' },
  { overline: 'Certifications', label: 'Earned', value: '12' },
  { overline: 'GitHub Repos', label: 'Public', value: '17' },
  { overline: 'Experience', label: 'Years Active', value: '1+' },
] as const;

export const DECK_CARDS: DeckCardItem[] = [
  {
    id: 'card-thm-xor',
    quote: '“W1seGuy XOR cipher key recovery via Python & CyberChef.”',
    title: 'Cryptanalysis',
    subtitle: 'TryHackMe · Top 5%',
    tag: '01',
  },
  {
    id: 'card-thm-privesc',
    quote: '“Linux enumeration, web exploitation & privilege escalation.”',
    title: 'AppSec & Labs',
    subtitle: 'TryHackMe · PortSwigger',
    tag: '02',
  },
  {
    id: 'card-aws-cloud',
    quote: '“AWS CloudWatch, CloudTrail, AWS Config, Docker & SOC.”',
    title: 'Cloud & DevSecOps',
    subtitle: 'AWS · LetsDefend',
    tag: '03',
  },
  {
    id: 'card-reference',
    quote: '“Independent delivery, strict accuracy, zero missed schedules.”',
    title: 'Siam Parvez',
    subtitle: 'MD, LevelUP Service Ltd.',
    tag: '04',
  },
];

export const UNIFIED_RESUME = {
  summary:
    'BSc Computer Science Engineering undergraduate (Northern University Bangladesh, Aug 2027) — Cybersecurity, Cloud Infrastructure, Linux Administration & Web Software.',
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
      label: 'Software & Prototyping',
      domain: 'Engineering',
      items: [
        'Python',
        'C / C++',
        'PHP',
        'JavaScript / TypeScript',
        'HTML / CSS',
        'Assembly',
        'AI-Assisted Builds',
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
        'Troubleshooting',
        'Remote Collaboration',
      ],
    },
  ] as SkillGroup[],
  experience: [
    {
      role: 'Graphics Designer (Rhinestone)',
      organization: 'LevelUP Service Ltd. · IT Services',
      period: 'Jun 2025 – Jul 2026',
      note: 'CAD design files · 13 months · On-schedule production.',
    },
    {
      role: 'Citizen Science Volunteer',
      organization: 'Zooniverse · Remote',
      period: 'Jul 2025 – Present',
      note: 'Astrophysics, planetary science & wildlife datasets.',
    },
  ] as ExperienceItem[],
  practice: [
    {
      title: 'TryHackMe Hands-On Labs (Top 5%)',
      period: 'Nov 2024 – Present',
      highlights: [
        'W1seGuy — XOR key recovery (Python, CyberChef).',
        'Neighbour & Pickle Rick — Linux enumeration & privesc.',
        'MD2PDF, Google Dorking & OWASP Top 10 2025.',
      ],
    },
    {
      title: 'Cloud Security, SOC & Web Labs',
      period: '2025 – 2026',
      highlights: [
        'AWS CloudWatch, CloudTrail, AWS Config & Network+.',
        'LetsDefend SOC, PortSwigger Academy & DVWA.',
      ],
    },
  ] as PracticeItem[],
  education: [
    {
      institution: 'Northern University Bangladesh',
      degree: 'BSc, Computer Science Engineering',
      period: 'Sep 2023 – Aug 2027',
    },
    {
      institution: 'Bera Govt. College',
      degree: 'HSC, Science',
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
