export interface NavItem {
  id: string;
  label: string;
  code: string;
}

export interface JourneyMilestone {
  id: string;
  index: string;
  period: string;
  category: string;
  institution: string;
  role: string;
  highlightLabel: string;
  highlightValue: string;
  details: string;
  markerType: 'diamond-cyan' | 'diamond-tech' | 'diamond-violet' | 'orbital-active';
  badge?: string;
  accentHex: string;
  borderHex: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  subtitle: string;
  accentHex: string;
  items: string[];
}

export interface LikeItem {
  label: string;
  tag: string;
  accentHex: string;
}

export interface BuildingNowItem {
  id: string;
  title: string;
  status: string;
  description: string;
  tags: string[];
  accentHex: string;
  liveUrl?: string;
  /** Optional local image path (e.g. '/assets/game/preview.png' or '/assets/hotel/preview.png'). Only renders when non-empty. */
  image?: string;
  assetDirHint?: string;
}

export interface BuildingNowGroup {
  id: 'building' | 'learning' | 'exploring';
  label: 'BUILDING' | 'LEARNING' | 'EXPLORING';
  command: string;
  subtitle: string;
  accentHex: string;
  items: BuildingNowItem[];
}

export interface ProjectItem {
  id: string;
  index: string;
  visible: boolean;
  title: string;
  client: string;
  category: string;
  year: string;
  urlDisplay: string;
  liveUrl: string;
  repoUrl: string;
  image: string;
  screenshots: string[];
  accentHex: string;
  accentSecondaryHex: string;
  vibeTag: string;
  tagline: string;
  summary: string;
  whatItDoes: string;
  whatIBuilt: string;
  keyFeatures: string[];
  impactMetric: string;
  stack: string[];
}

/**
 * CENTRALIZED PORTFOLIO CONFIG — ANIRUDDHA NITIN GUJAR (ANI)
 */
export const PORTFOLIO_DATA = {
  brand: {
    name: 'ANI',
    fullName: 'Aniruddha Nitin Gujar',
    handle: 'aniruddhangujar',
    email: 'aniruddhangujar@gmail.com',
    location: 'Mumbai, India // UTC+5:30',
    availability: 'OPEN TO INTERNSHIPS',
    copyrightYear: '2026',
  },

  nav: [
    { id: 'about', label: 'ABOUT', code: '01' },
    { id: 'projects', label: 'PROJECTS', code: '02' },
    { id: 'journey', label: 'MY JOURNEY', code: '03' },
    { id: 'skills', label: 'SKILLS', code: '04' },
    { id: 'building', label: 'BUILDING NOW', code: '05' },
    { id: 'contact', label: 'CONTACT', code: '06' },
  ] satisfies NavItem[],

  hero: {
    greetingLine: "HI, I'M",
    name: 'ANI',
    roleTitle: 'FULL STACK DEVELOPER • ENGINEERING STUDENT',
    taglineBody:
      "I'm a full stack developer and engineering student in Mumbai. I like making things, exploring ideas, and turning imagination into working products, from web apps to interactive experiments.",
    ctaLabel: 'EXPLORE MY WORK',
    headImage: '/images/ani-head.png',
  },

  about: {
    heading: 'ABOUT ME',
    leadParagraph:
      "I'm Aniruddha Nitin Gujar (Ani), an engineering student in Mumbai who genuinely enjoys making things and exploring how new technologies work. I like sitting right where design and engineering meet — sketching out an idea, figuring out the architecture, and building it into something people can actually use.",
    secondaryParagraph:
      'Before writing code, I spent a lot of time drawing and designing characters. That art background still shapes everything I build today, whether I am experimenting with AI tools, crafting full-stack web apps, or prototyping interactive experiences and games.',
    ctaLabel: 'EXPLORE MY WORK',
    storyCards: [
      {
        code: '01',
        title: 'Making & Exploring',
        text: 'I learn best by building. Whenever a new framework, AI model, or creative idea catches my attention, I like turning it into a small working prototype and seeing how far it can go.',
      },
      {
        code: '02',
        title: 'Design Meets Engineering',
        text: 'Coming from drawing and character design, I care deeply about how a product feels — typography, motion, color, and layout — right alongside clean TypeScript, React, and backend logic.',
      },
      {
        code: '03',
        title: 'Web Apps, AI & Games',
        text: 'My projects span mindful productivity apps, legal workspaces, multimodal AI civic tools, sticker generators, and interactive web games. I enjoy mixing playful visuals with practical engineering.',
      },
    ],
    likes: [
      { label: 'Drawing', tag: 'ART', accentHex: '#FF2EF5' },
      { label: 'Character Design', tag: 'VISUALS', accentHex: '#00F0FF' },
      { label: 'Pixel Art', tag: 'CRAFT', accentHex: '#7A3BFF' },
      { label: 'Music', tag: 'AUDIO', accentHex: '#FF944D' },
      { label: 'Gaming', tag: 'PLAY', accentHex: '#00F0FF' },
      { label: 'Building Things', tag: 'MAKE', accentHex: '#FF2EF5' },
      { label: 'Creative Experiments', tag: 'LAB', accentHex: '#7A3BFF' },
      { label: 'Exploring New Technologies', tag: 'TECH', accentHex: '#FF944D' },
    ] satisfies LikeItem[],
  },

  journey: {
    capsule: 'MY JOURNEY / 2023 — PRESENT',
    titlePrefix: 'FROM LEARNING TO ',
    titleAccent: 'BUILDING.',
    subtitle: 'Every chapter added something to the way I think, create, and develop.',
    milestones: [
      {
        id: 'foundations',
        index: '01',
        period: '2023 – 2026',
        category: 'FOUNDATIONS',
        institution: 'M. H. Saboo Siddik Polytechnic, Mumbai',
        role: 'Diploma in Computer Engineering',
        highlightLabel: 'FINAL RESULT',
        highlightValue: '89.71%',
        details:
          'Built core computer engineering foundations across programming, data structures, systems, and hands-on software projects.',
        markerType: 'diamond-cyan',
        accentHex: '#00F0FF',
        borderHex: 'rgba(0, 240, 255, 0.32)',
      },
      {
        id: 'industry-experience',
        index: '02',
        period: 'June 2 – August 29, 2025',
        category: 'INDUSTRY EXPERIENCE',
        institution: 'Hertzsoft Technologies Pvt. Ltd.',
        role: 'MSBTE Implant Training Intern',
        highlightLabel: 'RECOGNITION',
        highlightValue: 'Star Performer and Outstanding Contributor',
        details: 'Web development, Python, GenAI and data science.',
        markerType: 'diamond-tech',
        accentHex: '#00F0FF',
        borderHex: 'rgba(0, 240, 255, 0.36)',
      },
      {
        id: 'engineering',
        index: '03',
        period: '2026 – 2029',
        category: 'ENGINEERING',
        institution: 'Xavier Institute of Engineering, Mumbai',
        role: 'B.E. Electronics and Computer Engineering',
        highlightLabel: 'STATUS',
        highlightValue: 'IN PROGRESS',
        details: 'Direct Second Year admission',
        markerType: 'orbital-active',
        badge: 'YOU ARE HERE',
        accentHex: '#FF2EF5',
        borderHex: 'rgba(122, 59, 255, 0.45)',
      },
    ] satisfies JourneyMilestone[],
  },

  skills: {
    eyebrow: '04 // SKILLS',
    heading: 'MY TOOLKIT',
    description:
      'An honest snapshot of the tools I have shipped projects with, languages learned in engineering coursework, and areas I am actively diving deeper into.',
    groups: [
      {
        id: 'projects',
        category: 'USED IN MY PROJECTS',
        subtitle: 'Tools and frameworks I have actively used to build and ship real projects.',
        accentHex: '#00F0FF',
        items: [
          'React',
          'Next.js',
          'TypeScript',
          'JavaScript',
          'Python',
          'Tailwind CSS',
          'Three.js',
          'React Three Fiber',
          'GSAP',
          'ScrollTrigger',
          'Lenis',
          'Gemini AI',
          'Figma',
          'Vercel',
        ],
      },
      {
        id: 'coursework',
        category: 'LEARNED IN COURSEWORK',
        subtitle: 'Core programming languages studied through computer engineering coursework.',
        accentHex: '#FF2EF5',
        items: ['Java', 'C', 'C++'],
      },
      {
        id: 'learning',
        category: 'CURRENTLY LEARNING / EXPLORING',
        subtitle: 'Foundations and domains I am actively studying and experimenting with next.',
        accentHex: '#FF944D',
        items: [
          'JavaScript and TypeScript fundamentals',
          'full-stack architecture',
          'backend development',
          'AI integration',
          'game development',
        ],
      },
    ] satisfies SkillGroup[],
  },

  buildingNow: {
    eyebrow: '05 // BUILDING NOW',
    heading: 'BUILDING NOW',
    description:
      'A live log of what I am actively building, studying, and experimenting with right now — no fake progress bars, just real work in motion.',
    groups: [
      {
        id: 'building',
        label: 'BUILDING',
        command: 'ani@mumbai:~/active-builds$',
        subtitle: 'Ongoing projects and interactive experiments currently on my desk.',
        accentHex: '#00F0FF',
        items: [
          {
            id: 'creature-adventure-game',
            title: 'Creature-Collecting Adventure Game',
            status: 'IN DEVELOPMENT',
            description:
              'An original top-down creature-collecting adventure game experiment built from scratch to explore tilemaps, turn-based mechanics, and pixel-art worldbuilding.',
            tags: ['TypeScript', 'Game Loop', 'Pixel Art', 'State Systems'],
            accentHex: '#00F0FF',
            image: '',
            assetDirHint: '/assets/game/',
          },
          {
            id: 'personal-portfolio-evolution',
            title: 'Personal Portfolio Evolution',
            status: 'ITERATING',
            description:
              'This site itself — an ongoing playground for interactive storytelling, custom pixel sprites, GSAP choreography, and lightweight Three.js scenes.',
            tags: ['React', 'TypeScript', 'GSAP', 'Three.js', 'Storytelling'],
            accentHex: '#FF2EF5',
          },
        ],
      },
      {
        id: 'learning',
        label: 'LEARNING',
        command: 'ani@mumbai:~/study-notes$',
        subtitle: 'Core engineering foundations I am deliberately sharpening.',
        accentHex: '#FF2EF5',
        items: [
          {
            id: 'js-ts-fundamentals',
            title: 'JavaScript & TypeScript Fundamentals',
            status: 'DEEPENING',
            description:
              'Strengthening mental models around closures, async control flow, type narrowing, generics, and clean module boundaries.',
            tags: ['JavaScript', 'TypeScript', 'Type Safety'],
            accentHex: '#FF2EF5',
          },
          {
            id: 'fullstack-architecture',
            title: 'Full-Stack Architecture',
            status: 'STUDYING',
            description:
              'Understanding how frontend state, API contracts, data modeling, authentication, and deployment fit together cleanly.',
            tags: ['REST APIs', 'Data Modeling', 'System Design'],
            accentHex: '#7A3BFF',
          },
          {
            id: 'better-app-engineering',
            title: 'Better Approaches to Building Applications',
            status: 'PRACTICING',
            description:
              'Writing maintainable components, structuring state predictably, and verifying real user flows with automated testing.',
            tags: ['Architecture', 'Testing', 'Maintainability'],
            accentHex: '#00F0FF',
          },
        ],
      },
      {
        id: 'exploring',
        label: 'EXPLORING',
        command: 'ani@mumbai:~/experiments$',
        subtitle: 'Creative directions and technologies I enjoy prototyping with.',
        accentHex: '#FF944D',
        items: [
          {
            id: 'ai-powered-experiences',
            title: 'AI-Powered Experiences',
            status: 'EXPLORING',
            description:
              'Designing practical, human-friendly interfaces around multimodal models and generative workflows.',
            tags: ['Multimodal AI', 'UX', 'Prototyping'],
            accentHex: '#00F0FF',
          },
          {
            id: 'interactive-web-dev',
            title: 'Interactive Web Development',
            status: 'EXPLORING',
            description:
              'Combining scroll choreography, micro-interactions, and responsive motion to make web pages feel alive.',
            tags: ['GSAP', 'Motion', 'Canvas'],
            accentHex: '#FF2EF5',
          },
          {
            id: 'game-development',
            title: 'Game Development',
            status: 'EXPLORING',
            description:
              'Experimenting with game loops, character animation states, collision logic, and playful browser mechanics.',
            tags: ['Game Loops', 'Sprites', 'Mechanics'],
            accentHex: '#FF944D',
          },
          {
            id: 'creative-coding',
            title: 'Creative Coding',
            status: 'EXPLORING',
            description:
              'Procedural visuals, generative shaders, and expressive visual systems where art and code overlap.',
            tags: ['Procedural', 'Shaders', 'Visuals'],
            accentHex: '#7A3BFF',
          },
          {
            id: 'web-3d',
            title: '3D on the Web',
            status: 'EXPLORING',
            description:
              'Building performant real-time 3D scenes and lighting setups with Three.js and React Three Fiber.',
            tags: ['Three.js', 'R3F', 'WebGL'],
            accentHex: '#00F0FF',
          },
        ],
      },
    ] satisfies BuildingNowGroup[],
  },

  projects: [
    {
      id: 'claybound',
      index: '01',
      visible: true,
      title: 'CLAYBOUND',
      client: 'Interactive Web Game',
      category: 'Browser Game Experiment',
      year: '2026',
      urlDisplay: 'claybound-game.vercel.app',
      liveUrl: 'https://claybound-game.vercel.app/',
      repoUrl: 'https://github.com/aniruddhangujar',
      image: '/assets/claybound/placeholder.svg',
      screenshots: ['/assets/claybound/placeholder.svg'],
      accentHex: '#F59E0B',
      accentSecondaryHex: '#FF944D',
      vibeTag: 'TACTILE // GAME',
      tagline: 'Interactive browser game experiment built to explore tactile web gameplay.',
      summary:
        'A playable web game project hosted on Vercel. Currently displaying a temporary placeholder visual while official gameplay screenshots are prepared.',
      whatItDoes:
        'Provides an interactive browser-based game experience hosted live on Vercel.',
      whatIBuilt:
        'Designed and built the playable web game experience and deployed it to Vercel.',
      keyFeatures: [
        'Playable directly in the browser on Vercel',
        'Custom game loop and interactive tactile controls',
      ],
      impactMetric: 'Live on Vercel • Web Game',
      stack: ['TypeScript', 'React', 'Vercel'],
    },
    {
      id: 'sapling-groove',
      index: '02',
      visible: true,
      title: 'SAPLING GROOVE',
      client: 'Personal Flagship Project',
      category: 'Cyber-Botanical Focus App',
      year: '2026',
      urlDisplay: 'sapling-groove.vercel.app',
      liveUrl: 'https://sapling-groove.vercel.app',
      repoUrl: 'https://github.com/aniruddhangujar/sapling-groove',
      image: '/images/project-sapling.png',
      screenshots: ['/images/project-sapling.png'],
      accentHex: '#00F0FF',
      accentSecondaryHex: '#10B981',
      vibeTag: 'BOTANICAL // CALM',
      tagline: 'Mindful productivity sanctuary where focused time grows living pixel-art trees.',
      summary:
        'A cyber-organic Pomodoro and goal-tracking web app featuring procedural botanical growth, animated nature scenes, ambient soundscapes, and an AI companion named Ani.',
      whatItDoes:
        'Turns daily focus sessions into a calm, rewarding ritual. As you complete focus timers and goals, pixel-art saplings grow in your personal grove while layered ambient soundscapes keep you in flow.',
      whatIBuilt:
        'Designed the pixel-art botanical aesthetic, built the Pomodoro and goal-tracking frontend in Next.js, React, and TypeScript, integrated the AI companion experience, and deployed the app on Vercel.',
      keyFeatures: [
        'Procedural pixel-art tree growth tied to completed focus sessions',
        'Animated cyber-botanical scenes with layered ambient audio',
        'Built-in AI companion (Ani) for gentle check-ins and reflection',
        'Daily goal tracking without stressful streak-punishment mechanics',
      ],
      impactMetric: 'Live on Vercel • AI Companion',
      stack: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Gemini AI', 'Vercel'],
    },
    {
      id: 'luxury-hotel',
      index: '03',
      visible: true,
      title: 'LUXURY HOTEL',
      client: 'Hospitality Web Experience',
      category: 'Luxury Hospitality Website',
      year: '2026',
      urlDisplay: 'abc-hotel-udaipur.web.app',
      liveUrl: 'https://abc-hotel-udaipur.web.app/',
      repoUrl: 'https://github.com/aniruddhangujar',
      image: '/assets/hotel/placeholder.svg',
      screenshots: ['/assets/hotel/placeholder.svg'],
      accentHex: '#F59E0B',
      accentSecondaryHex: '#FF2EF5',
      vibeTag: 'HOSPITALITY // LUXURY',
      tagline: 'Editorial hospitality web experience for a luxury property in Udaipur.',
      summary:
        'A refined hospitality website for a luxury hotel in Udaipur, crafted with editorial typography, smooth visual pacing, and responsive booking flows hosted on Firebase.',
      whatItDoes:
        'Showcases suites, dining, and heritage experiences with an immersive visual flow that guides guests smoothly toward reservations.',
      whatIBuilt:
        'Designed and developed the responsive hospitality frontend, structured editorial sections and booking layouts, and deployed the live site on Firebase Hosting.',
      keyFeatures: [
        'Editorial hospitality presentation tailored for a Udaipur luxury property',
        'Responsive layouts across desktop, tablet, and mobile viewports',
        'Smooth visual pacing and intuitive inquiry/booking flow',
        'Deployed live on Firebase Hosting',
      ],
      impactMetric: 'Live on Firebase • Hospitality UI',
      stack: ['Web UI', 'Responsive Design', 'Frontend', 'Firebase Hosting'],
    },
    {
      id: 'counseldesk',
      index: '04',
      visible: true,
      title: 'COUNSELDESK',
      client: 'Legal Practice Management SaaS',
      category: 'Legal-Tech Web Platform',
      year: '2026',
      urlDisplay: 'counseldesk-silk.vercel.app',
      liveUrl: 'https://counseldesk-silk.vercel.app',
      repoUrl: 'https://github.com/aniruddhangujar/counseldesk',
      image: '/images/project-counseldesk.png',
      screenshots: ['/images/project-counseldesk.png'],
      accentHex: '#FF2EF5',
      accentSecondaryHex: '#7A3BFF',
      vibeTag: 'EDITORIAL // WORKSPACE',
      tagline: 'Modern legal practice management platform for law firms and attorneys.',
      summary:
        'A structured legal workspace designed to help law firms organize active case dockets, client directories, legal documents, tasks, and day-to-day operations.',
      whatItDoes:
        'Centralizes case timelines, client records, document organization, and deadline tracking into a single dark-mode workspace so legal teams do not have to juggle scattered spreadsheets.',
      whatIBuilt:
        'Architected and built the Next.js and TypeScript interface, designed the dark-mode case docket and task views with Tailwind CSS, and shipped the live web application on Vercel.',
      keyFeatures: [
        'Structured case docket and milestone tracking views',
        'Client directory and legal document organization',
        'Task management tailored for filing deadlines',
        'Clean dark-mode UI built for long reading and review sessions',
      ],
      impactMetric: 'Live on Vercel • Legal SaaS',
      stack: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Vercel'],
    },
    {
      id: 'stix-studio',
      index: '05',
      visible: true,
      title: 'STIX AI STUDIO',
      client: 'Creative AI Web Application',
      category: 'AI Sticker Generator',
      year: '2026',
      urlDisplay: 'stickerscharactergenerator.vercel.app',
      liveUrl: 'https://stickerscharactergenerator.vercel.app',
      repoUrl: 'https://github.com/aniruddhangujar/stickers_character_generator',
      image: '/images/project-stix.png',
      screenshots: ['/images/project-stix.png'],
      accentHex: '#FF944D',
      accentSecondaryHex: '#FF2EF5',
      vibeTag: 'PLAYFUL // CHARACTER LAB',
      tagline: 'Full-stack AI sticker character generator with interactive Stix companion.',
      summary:
        'Lets users generate custom die-cut sticker characters across 9 art styles and 8 moods, customize outline thickness and shadows, and export or copy straight to clipboard.',
      whatItDoes:
        'Turns text prompts into ready-to-paste die-cut stickers for messaging apps with instant style presets, live border/shadow customization, and a persistent gallery.',
      whatIBuilt:
        'Built the React and TypeScript studio interface, prompt-shaping pipeline across 9 art styles and 8 moods, live canvas outline/shadow customizer, and cloud + local gallery sync.',
      keyFeatures: [
        '9 curated art styles (Pixel Art, Pixar 3D, Kawaii, Anime, and more) and 8 moods',
        'Live die-cut outline thickness and drop-shadow customizer',
        'One-click clipboard copy and PNG export for WhatsApp, Slack, or iMessage',
        'Cloud and local browser gallery with interactive Stix companion',
      ],
      impactMetric: 'Live on Vercel • 9 Art Styles',
      stack: ['TypeScript', 'React', 'Tailwind CSS', 'Gemini AI', 'Vercel'],
    },
    {
      id: 'civiclens',
      index: '06',
      visible: true,
      title: 'CIVICLENS AI',
      client: 'Civic Infrastructure Intelligence',
      category: 'Multimodal AI Platform',
      year: '2026',
      urlDisplay: 'github.com/aniruddhangujar/civiclens',
      liveUrl: 'https://github.com/aniruddhangujar/civiclens',
      repoUrl: 'https://github.com/aniruddhangujar/civiclens',
      image: '/images/project-civiclens.png',
      screenshots: ['/images/project-civiclens.png'],
      accentHex: '#7A3BFF',
      accentSecondaryHex: '#00F0FF',
      vibeTag: 'CIVIC // MULTIMODAL AI',
      tagline: 'AI-powered civic infrastructure platform connecting citizen reports to municipal ops.',
      summary:
        'Transforms resident hazard observations into coordinated municipal action through multimodal Gemini AI vision analysis, spatial hotspot clustering, and photographic verification.',
      whatItDoes:
        'Accepts citizen-submitted photos of civic hazards, uses Gemini vision to classify and assess severity, deduplicates nearby reports within 150 meters, and routes prioritized tickets through a 4-phase SLA workflow.',
      whatIBuilt:
        'Implemented the Gemini AI vision diagnostic pipeline, 150-meter Euclidean spatial deduplication, Hotspot Severity Index (HSI) scoring logic, and the municipal triage workflow.',
      keyFeatures: [
        'Multimodal Gemini AI vision diagnostics on uploaded hazard photos',
        '150-meter spatial clustering to merge duplicate citizen reports',
        'Hotspot Severity Index (HSI) scoring for urgent triage',
        '4-phase SLA workflow with photographic resolution verification',
      ],
      impactMetric: 'Gemini Vision + 150m Clustering',
      stack: ['JavaScript', 'Python', 'Gemini AI', 'Spatial Clustering', 'REST API'],
    },
    {
      // Reserved extra-project slot: stays hidden and renders nothing until visible is set to true and populated.
      id: 'reserved-project-slot',
      index: '07',
      visible: false,
      title: '',
      client: '',
      category: '',
      year: '',
      urlDisplay: '',
      liveUrl: '',
      repoUrl: '',
      image: '',
      screenshots: [],
      accentHex: '#00F0FF',
      accentSecondaryHex: '#7A3BFF',
      vibeTag: '',
      tagline: '',
      summary: '',
      whatItDoes: '',
      whatIBuilt: '',
      keyFeatures: [],
      impactMetric: '',
      stack: [],
    },
  ] satisfies ProjectItem[],

  socials: [
    {
      label: 'LINKEDIN',
      handle: 'in/aniruddhangujar',
      href: 'https://www.linkedin.com/in/aniruddhangujar',
    },
    {
      label: 'GITHUB',
      handle: '@aniruddhangujar',
      href: 'https://github.com/aniruddhangujar',
    },
    {
      label: 'EMAIL',
      handle: 'aniruddhangujar@gmail.com',
      href: 'mailto:aniruddhangujar@gmail.com',
    },
    {
      label: 'SAPLING GROOVE',
      handle: 'sapling-groove.vercel.app',
      href: 'https://sapling-groove.vercel.app',
    },
  ],
};
