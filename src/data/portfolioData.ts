export interface HeroMetric {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  padZero?: boolean;
  label: string;
  agent: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  role: string;
  date: string;
  description: string;
  stack: string[];
  linkLabel?: string;
  linkUrl?: string;
  isPlaceholder?: boolean;
  placeholderNote?: string;
}

export interface TrackRecordItem {
  id: string;
  title: string;
  description: string;
  year: string;
  isPlaceholder?: boolean;
}

export interface SkillGroup {
  category: string;
  values: string;
}

export interface WorkPrinciple {
  number: string;
  title: string;
  detail: string;
}

export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  image: string;
  alt: string;
  isPlaceholder: boolean;
  placeholderHint: string;
}

export interface HackathonItem {
  id: string;
  name: string;
  date: string;
  location: string;
  role: string;
  description: string;
  postUrl?: string;
  postLabel?: string;
  isPlaceholder?: boolean;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  year: string;
  isPlaceholder: boolean;
  placeholderHint: string;
  layoutSpan: 'hero' | 'tall' | 'wide' | 'square';
}

export interface AgentProfile {
  id: string;
  name: string;
  role: string;
  verb: string;
  color: string;
}

export const portfolioData = {
  brand: {
    initial: 'N',
    name: 'Nashib P',
    university: 'JAIN University, Kochi',
  },
  navLinks: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'work', label: 'Work', href: '#work' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],
  hero: {
    greeting: "Hello, I'm",
    name: 'NASHIB P',
    role: 'Aspiring Full Stack AI Developer',
    intro:
      'First-year BCA student in the Full Stack Development (Work Integrated Program) at JAIN University, Kochi. I build web interfaces, practice core programming, and explore real-world AI-powered applications.',
    ctaLabel: 'VIEW WORK ↗',
    ctaHref: '#work',
    statusLine: 'BASED IN MALAPPURAM, INDIA · OPEN TO INTERNSHIPS',
    backdropWord: 'PORTFOLIO',
    portraitSrc: '/images/profile-cutout.png',
    portraitAlt:
      'Monochrome studio portrait of Nashib P wearing a black suit with a subtle crimson tint',
    metrics: [
      {
        id: 'projects-shipped',
        value: 1,
        padZero: true,
        label: 'PROJECT SHIPPED',
        agent: 'Deploy',
      },
      {
        id: 'hackathons-volunteered',
        value: 1,
        padZero: true,
        label: 'HACKATHON VOLUNTEERED',
        agent: 'Index',
      },
      {
        id: 'year-started',
        value: 26,
        prefix: "'",
        padZero: true,
        label: 'YEAR STARTED',
        agent: 'Typeset',
      },
    ] as HeroMetric[],
  },
  work: {
    eyebrow: 'SELECTED WORK',
    headlineWhite: 'WORK THAT',
    headlineAccent: 'SHIPS.',
    summary:
      'Every build starts with fundamentals: clean semantic markup, readable styles, and shipping real code on GitHub as I grow toward full stack AI engineering.',
    counters: [
      { id: 'work-projects', value: 1, padZero: true, label: 'PUBLIC REPO', agent: 'Git' },
      { id: 'work-languages', value: 8, padZero: true, label: 'LANGUAGES', agent: 'Frontend' },
      { id: 'work-year', value: 1, padZero: true, label: 'YEAR BCA (WIP)', agent: 'Database' },
    ],
    projects: [
      {
        id: 'myselff',
        number: '01',
        title: 'Myselff',
        role: 'Designer & Developer',
        date: '2026',
        description:
          'A single-page personal web profile built with semantic HTML, custom CSS variables, and interactive JavaScript—bringing together bio, core skills, learning goals, education, and direct contact links.',
        stack: ['HTML', 'CSS', 'JavaScript'],
        linkLabel: 'GITHUB ↗',
        linkUrl: 'https://github.com/naashiiib/myselff',
        isPlaceholder: false,
      },
      {
        id: 'coming-soon',
        number: '02',
        title: 'More Coming Soon',
        role: 'Full Stack & AI · In Progress',
        date: '2026–2027',
        description:
          '[Placeholder] Next web and AI-powered projects currently in development during my first-year BCA Full Stack Work Integrated Program.',
        stack: ['Python', 'SQL', 'MySQL', 'AI'],
        isPlaceholder: true,
        placeholderNote: 'Placeholder card — add next project in src/data/portfolioData.ts',
      },
    ] as ProjectItem[],
  },
  techStrip: {
    eyebrow: 'STAGE 2 / HARD SKILLS',
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'C',
      'C++',
      'Python',
      'SQL',
      'MySQL',
      'Bash',
      'Git',
      'VS Code',
    ],
  },
  trackRecord: {
    eyebrow: 'TRACK RECORD',
    headlineWhite: 'BUILT FAST.',
    headlineAccent: 'SHIPPED REAL.',
    bigNumber: 4,
    bigNumberLabel: 'VERIFIED MILESTONES',
    items: [
      {
        id: 'aanavandi',
        title: 'Aanavandi Hackathon · Volunteer',
        description:
          'Supported event coordination and participant experience at JAIN University, Kochi (23–24 September 2026).',
        year: '2026',
      },
      {
        id: 'nss',
        title: 'National Service Scheme (NSS) Certificate',
        description:
          'Community service participation building teamwork, coordination, and civic responsibility.',
        year: '2026',
      },
      {
        id: 'bca',
        title: 'BCA Full Stack Development (WIP) · JAIN University',
        description:
          'Started first year in the Work Integrated Program in Kochi, focused on web engineering and AI.',
        year: '2026',
      },
      {
        id: 'rajya-puraskar',
        title: 'Bharat Scouts & Guides · Rajya Puraskar Award',
        description:
          'Earned state-level recognition for service, leadership, and disciplined community work.',
        year: '2024',
      },
    ] as TrackRecordItem[],
  },
  about: {
    eyebrow: 'ABOUT ME',
    headlineWhite: 'NOT JUST CODE.',
    headlineAccent: 'CODE THAT SHIPS.',
    bioLeft:
      "I'm Nashib P, a first-year BCA student in the Full Stack Development (Work Integrated Program) at JAIN University, Kochi, originally from Malappuram, Kerala. I enjoy turning curiosity into working web pages and practical software.",
    bioRight:
      'Right now I am strengthening my foundations across C, C++, Python, SQL, and front-end web technologies while learning how to build real-world AI-powered products. Outside the editor, volunteering at hackathons, NSS, and Bharat Scouts & Guides taught me how teams communicate under pressure.',
    educationAndSkillsTitle: 'EDUCATION & SKILLS',
    educationLine:
      'BCA, First Year — Full Stack Development (Work Integrated Program), JAIN University, Kochi',
    skillGroups: [
      { category: 'LANGUAGES', values: 'HTML, CSS, JavaScript, C, C++, Python, SQL, Bash' },
      { category: 'WEB', values: 'Semantic HTML, Responsive CSS, Vanilla JavaScript' },
      { category: 'DATABASE', values: 'SQL, MySQL' },
      { category: 'TOOLS', values: 'Git, VS Code' },
      { category: 'CURRENTLY LEARNING', values: 'Full Stack Development, Artificial Intelligence' },
      { category: 'SOFT SKILLS', values: 'Teamwork, Leadership, Service' },
    ] as SkillGroup[],
    howIWorkTitle: 'HOW I WORK',
    howIWorkEditableNote: 'Editable in src/data/portfolioData.ts',
    howIWork: [
      {
        number: '01',
        title: 'Learn the fundamentals',
        detail: 'Write C, C++, Python, and SQL from scratch to understand how things work under the hood.',
      },
      {
        number: '02',
        title: 'Build small real projects',
        detail: 'Turn new web and AI concepts into focused, usable interfaces rather than leaving them in notes.',
      },
      {
        number: '03',
        title: 'Ship it on GitHub',
        detail: 'Version code cleanly with Git, push public commits, and iterate from real feedback.',
      },
      {
        number: '04',
        title: 'Serve and collaborate',
        detail: 'Bring the teamwork and reliability learned in NSS, Scouts, and hackathon volunteering to every build.',
      },
    ] as WorkPrinciple[],
    quoteCard: {
      quote: 'LEARN THE BASICS DEEPLY, SHIP SMALL THINGS EARLY, AND STAY CURIOUS ABOUT AI.',
      attribution: 'NASHIB P · FIRST-YEAR BUILDER NOTE (EDITABLE)',
    },
  },
  awardsAndHackathons: {
    eyebrow: 'CREDENTIALS & COMMUNITY',
    headlineWhite: 'AWARDS &',
    headlineAccent: 'VOLUNTEERING.',
    awards: [
      {
        id: 'nss-2026',
        title: 'NSS Certificate',
        issuer: 'National Service Scheme',
        year: '2026',
        image: '/images/nss.jpg',
        alt: 'National Service Scheme (NSS) Certificate awarded to Nashib P in 2026',
        isPlaceholder: true,
        placeholderHint: 'Upload certificate photo as public/images/nss.jpg',
      },
      {
        id: 'bsg-2024',
        title: 'Rajya Puraskar Award',
        issuer: 'The Bharat Scouts and Guides',
        year: '2024',
        image: '/images/bsg.jpg',
        alt: 'Bharat Scouts and Guides Rajya Puraskar Award certificate from 2024',
        isPlaceholder: true,
        placeholderHint: 'Upload certificate photo as public/images/bsg.jpg',
      },
    ] as AwardItem[],
    hackathons: [
      {
        id: 'aanavandi-2026',
        name: 'Aanavandi Hackathon',
        date: '23–24 September 2026',
        location: 'JAIN University, Kochi',
        role: 'Volunteer',
        description:
          'Volunteered on the organizing ground during the 24-hour campus hackathon, assisting participants and supporting smooth event operations.',
        postUrl: 'https://lnkd.in/p/dksxNg-3',
        postLabel: 'VIEW LINKEDIN POST ↗',
        isPlaceholder: false,
      },
      {
        id: 'other-hackathons-placeholder',
        name: 'Additional Hackathon Volunteering',
        date: '2026 · Placeholder',
        location: 'Event & Campus Details TBD',
        role: 'Volunteer [Placeholder]',
        description:
          '[Placeholder] Add other hackathon events where you volunteered, along with specific responsibilities and links.',
        isPlaceholder: true,
      },
    ] as HackathonItem[],
  },
  gallery: {
    eyebrow: 'IN FRAME',
    headlineWhite: 'FIELD',
    headlineAccent: 'GALLERY.',
    items: [
      {
        id: 'gallery-1',
        src: '/images/gallery-1.jpg',
        alt: 'Nashib P seated outdoors among tall forest trees wearing a black-and-red striped jacket and light denim',
        caption: 'Outdoors between builds · Kerala',
        year: '2026',
        isPlaceholder: false,
        placeholderHint: 'public/images/gallery-1.jpg',
        layoutSpan: 'hero',
      },
      {
        id: 'gallery-2',
        src: '/images/gallery-2.jpg',
        alt: 'Gallery photo slot 2 placeholder — replace with campus or hackathon moment',
        caption: 'Slot 02 · Campus / Hackathon [Placeholder]',
        year: '2026',
        isPlaceholder: true,
        placeholderHint: 'Upload public/images/gallery-2.jpg',
        layoutSpan: 'tall',
      },
      {
        id: 'gallery-3',
        src: '/images/gallery-3.jpg',
        alt: 'Gallery photo slot 3 placeholder — replace with workspace or coding setup',
        caption: 'Slot 03 · Build Setup [Placeholder]',
        year: '2026',
        isPlaceholder: true,
        placeholderHint: 'Upload public/images/gallery-3.jpg',
        layoutSpan: 'square',
      },
      {
        id: 'gallery-4',
        src: '/images/gallery-4.jpg',
        alt: 'Gallery photo slot 4 placeholder — replace with volunteering or NSS photo',
        caption: 'Slot 04 · Volunteering [Placeholder]',
        year: '2026',
        isPlaceholder: true,
        placeholderHint: 'Upload public/images/gallery-4.jpg',
        layoutSpan: 'square',
      },
      {
        id: 'gallery-5',
        src: '/images/gallery-5.jpg',
        alt: 'Gallery photo slot 5 placeholder — replace with portrait or team snapshot',
        caption: 'Slot 05 · Community [Placeholder]',
        year: '2026',
        isPlaceholder: true,
        placeholderHint: 'Upload public/images/gallery-5.jpg',
        layoutSpan: 'wide',
      },
    ] as GalleryItem[],
  },
  contact: {
    eyebrow: 'CONTACT',
    headlineWhite: "LET'S WORK",
    headlineAccent: 'TOGETHER.',
    subHeadlineWhite: 'SHIP IT',
    subHeadlineAccent: 'FOR REAL.',
    lead:
      'Open to internships, collaborative web builds, and early AI-powered projects. Reach out directly by email, phone, or social links.',
    email: 'nashibbinu@gmail.com',
    phoneDisplay: '+91 8848290922',
    phoneHref: 'tel:+918848290922',
    location: 'Malappuram, Kerala, India',
    socials: [
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'linkedin.com/in/nashib-p',
        href: 'https://www.linkedin.com/in/nashib-p',
      },
      {
        id: 'github',
        label: 'GitHub',
        handle: 'github.com/naashiiib',
        href: 'https://github.com/naashiiib',
      },
      {
        id: 'instagram',
        label: 'Instagram',
        handle: '@naashiiib.___',
        href: 'https://www.instagram.com/naashiiib.___/',
      },
    ],
  },
  agents: [
    { id: 'layout', name: 'Layout', role: 'Grid & Spacing', verb: 'aligning', color: '#3B82F6' },
    { id: 'typeset', name: 'Typeset', role: 'Display Type', verb: 'typing', color: '#E8391D' },
    { id: 'copy', name: 'Copy', role: 'Editorial Copy', verb: 'editing', color: '#10B981' },
    { id: 'palette', name: 'Palette', role: 'Contrast & Ink', verb: 'tuning', color: '#F59E0B' },
    { id: 'motion', name: 'Motion', role: 'Parallax & Spring', verb: 'easing', color: '#8B5CF6' },
    { id: 'frontend', name: 'Frontend', role: 'React + TS', verb: 'hydrating', color: '#06B6D4' },
    { id: 'database', name: 'Database', role: 'Data Schema', verb: 'indexing', color: '#EC4899' },
    { id: 'git', name: 'Git', role: 'Repo Sync', verb: 'diffing', color: '#F97316' },
    { id: 'qa', name: 'QA', role: 'A11y & Contrast', verb: 'checking', color: '#14B8A6' },
    { id: 'review', name: 'Review', role: 'Polish Pass', verb: 'reviewing', color: '#6366F1' },
    { id: 'deploy', name: 'Deploy', role: 'Edge Build', verb: 'bundling', color: '#22C55E' },
    { id: 'index', name: 'Index', role: 'SEO & Meta', verb: 'tagging', color: '#EAB308' },
  ] as AgentProfile[],
};
