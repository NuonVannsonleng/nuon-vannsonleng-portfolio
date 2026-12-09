import type {
  Certificate,
  HeroTag,
  Highlight,
  NavLink,
  Project,
  SkillCategory,
  SocialLink,
  TimelineEntry,
} from '../types';

/*
 * All site content lives here — edit this file and every section
 * updates automatically, no JSX edits needed.
 */

export const siteMeta = {
  name: 'Nuon Vannsonleng',
  logoText: 'Nuon Vannsonleng',
  heroGreeting: "Hi, I'm Nuon Vannsonleng",
  footerTagline: 'Crafted with passion and code.',
  email: 'vannsonlengonline567@gmail.com',
  phone: '096 225 4806',
  location: 'Phnom Penh, Cambodia',
  /**
   * Profile photo shown in the hero (served from the `public/` folder).
   */
  profileImage: '/profile.jpg',
  /**
   * Downloadable CV/résumé for the hero button — drop your PDF at
   * `public/cv.pdf` (same convention as profileImage above).
   */
  cvUrl: '/cv.pdf',
  /** The Canva portfolio exported to PDF, served from `public/` */
  portfolioUrl: '/portfolio.pdf',
  /**
   * The same portfolio as a live Canva deck. Must be a `/view` link —
   * the short canva.link share URL redirects to `/edit`, which would let
   * visitors change the design and shows non-Canva users a login wall.
   */
  canvaUrl: 'https://www.canva.com/design/DAHPbBfkELk/mY1YSb93zAobdpEw2AQxeQ/view',
};

/**
 * Hero profile card: the eyebrow line over the photo and the three
 * fact chips under it.
 */
export const heroRole = 'ITE Student · Web Developer';

export const heroTags: HeroTag[] = [
  { value: 'ITE', label: 'Student' },
  { value: 'Web', label: 'Developer' },
  { value: 'UI', label: 'Focused' },
];

export const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

/**
 * Rotating hero role text — derived from the RUPP Faculty of Engineering
 * Information Technology Engineering (BITE) program focus areas: software
 * engineering, web systems, and mobile application development.
 */
export const typingPhrases: string[] = [
  'IT Engineering Student',
  'Full-Stack Web Developer',
  'Mobile App Developer',
  'Software Engineer in Training',
];

export const aboutIntro: string =
  "I'm Sonleng, a passionate individual who thrives in community and " +
  'technology activities. I enjoy stepping out of my comfort zone to take on ' +
  'new challenges, allowing me to grow both personally and professionally. I ' +
  'believe in continuous learning, embracing new experiences, and pushing my ' +
  'limits to develop new skills and perspectives.';

export const highlights: Highlight[] = [
  {
    icon: 'lightbulb',
    title: 'Passion',
    description:
      'I thrive in community and technology activities — turning ideas into reality through design, media, and code.',
  },
  {
    icon: 'book',
    title: 'Learning',
    description:
      'I believe in continuous learning, embracing new experiences, and pushing my limits to develop new skills.',
  },
  {
    icon: 'target',
    title: 'Goals',
    description:
      'My goal is to grow as an IT engineer and contribute to meaningful projects that make a positive difference.',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'React' },
    ],
  },
  {
    title: 'Backend',
    skills: [{ name: 'Node.js' }, { name: 'Python' }, { name: 'SQL' }],
  },
  {
    title: 'Tools',
    skills: [{ name: 'Git' }, { name: 'GitHub' }, { name: 'Figma' }, { name: 'Vite' }],
  },
];

export const timelineEntries: TimelineEntry[] = [
  {
    period: '2025 — Present',
    title: 'Bachelor of Information Technology Engineering',
    organization: 'Royal University of Phnom Penh',
    description:
      'Studying Information Technology Engineering, building a foundation in programming, web technology, and problem solving.',
  },
  {
    period: '2025',
    title: 'Intern — Graphic Designer, Cameraman & Content Creator',
    organization: 'RUPP UICC',
    description:
      'Created visual designs and digital content for various projects, assisted in filming, photography, and video production, and developed creative thinking and teamwork through hands-on experience.',
  },
  {
    period: '2025',
    title: 'Volunteer',
    organization: 'RUPP Sangkran & Angkor Sangkran',
    description:
      'Helped organize community events — learned to work with different kinds of people, communicate effectively as part of a team, and solve problems on the spot.',
  },
  {
    period: '2012 — 2024',
    title: 'High School Education (BACII)',
    organization: 'Golden Valley Academy of HOPE worldwide',
    description:
      'Graduated with the BACII diploma. Joined the GVA Study Tour to Singapore (2023) and the GVA Charity Event in Kampot (2022), building confidence, independence, and a global perspective.',
  },
];

/*
 * Project thumbnails live in `public/` and are referenced from the site
 * root, e.g. a file at `public/clipflow.png` is `imageUrl: '/clipflow.png'`.
 * A card without an imageUrl falls back to a "Preview coming soon"
 * placeholder.
 *
 * `category` decides which filter (Web / App / Poster) a project appears
 * under. A filter with nothing in it shows a "coming soon" panel.
 *
 * Adding a mobile app — use a portrait phone screenshot (about 9:19):
 *   {
 *     category: 'app',
 *     title: 'My App — Short Tagline',
 *     description: 'What it does…',
 *     stack: ['Flutter', 'Dart', 'Firebase'],
 *     imageUrl: '/my-app.png',
 *     downloadUrl: 'https://…',          // APK / Play Store / App Store (optional)
 *     repoUrl: 'https://github.com/NuonVannsonleng/…',
 *   },
 *
 * Adding a poster — any portrait image; the tile shows it at 4:5 and a
 * click opens the full image:
 *   {
 *     category: 'poster',
 *     title: 'Poster Name',
 *     description: 'One or two lines about the brief or idea.',
 *     stack: ['Photoshop', 'Illustrator'],
 *     imageUrl: '/poster-name.jpg',
 *   },
 */
export const projects: Project[] = [
  {
    category: 'web',
    title: 'Meh Rean — Study-Sharing Community',
    description:
      'A place for students to share lecture notes, slides, past papers, videos and photos, where every note carries its own discussion, ratings and a private chat with its author. On top sits a BacII study space: past papers by year, track and subject, timed mock exams, a daily question with a streak, a mistake notebook that brings wrong answers back for review, and a photo-to-solution helper. AI-drafted solutions and quizzes are labelled as checked or not yet checked, and demo questions are never passed off as official exam ones. Works in Khmer and English.',
    stack: ['React', 'TypeScript', 'SQL', 'CSS3'],
    status: 'In development',
    imageUrl: '/meh-rean.png',
    imageAlt: 'Meh Rean logo — a stack of green books with a teal bookmark',
    demoUrl: 'https://meh-rean.vercel.app',
    repoUrl: 'https://github.com/NuonVannsonleng/Meh-Rean',
  },
  {
    category: 'web',
    title: 'RUPPER Connect — University Learning Portal',
    description:
      'A classroom management platform for RUPP with separate spaces for students and staff. Students get a dashboard, courses, assignments and quizzes, attendance, a gradebook and transcript, timetable and academic calendar, announcements and messaging; administrators get user management and course oversight on top. It also carries the unglamorous half — email and OAuth sign-in with password reset, role-guarded routes, global search, in-app document preview, avatar cropping and a light/dark theme.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'],
    status: 'In development',
    imageUrl: '/rupper-connect.png',
    imageAlt: 'RUPPER Connect university learning portal homepage',
    demoUrl: 'https://class-connect-pro-rupp.vercel.app',
    repoUrl: 'https://github.com/NuonVannsonleng/RUPPER_Connect',
  },
  {
    category: 'web',
    title: 'ClipFlow — Public Media Downloader',
    description:
      'Paste a link to a publicly accessible video and ClipFlow returns the formats that are genuinely available for it — MP4 and WEBM for video, MP3, M4A, WAV and OPUS for audio — across a dozen platforms. Downloads need no account, files are swept away on a timer, and anything behind DRM, a login, or a paywall is refused outright rather than worked around.',
    stack: ['Next.js 15', 'TypeScript', 'Express', 'FFmpeg'],
    status: 'In development',
    imageUrl: '/clipflow.png',
    imageAlt: 'ClipFlow downloader page with a pasted video link',
    demoUrl: 'https://clip-flow-swart.vercel.app',
    repoUrl: 'https://github.com/NuonVannsonleng/ClipFlow',
  },
  {
    category: 'web',
    title: 'FileFlow Converter — Convert Anything',
    description:
      'A file conversion app for documents, images, audio, video and archives: upload a file, pick a target format, download the result. The format picker is generated from the server\'s conversion registry filtered by the engines actually installed, so every option on screen is one the backend can really perform — the UI never offers a dead end.',
    stack: ['React', 'TypeScript', 'Express', 'FFmpeg'],
    status: 'In development',
    imageUrl: '/fileflow.png',
    imageAlt: 'FileFlow Converter upload screen with format options',
    demoUrl: 'https://fileflow-converter.onrender.com',
    repoUrl: 'https://github.com/NuonVannsonleng/FileFlow-Converter',
  },
  {
    category: 'web',
    title: 'RyzzQuizz — Live Quiz Game',
    description:
      'A real-time, Kahoot-style quiz game. The host opens a room and shows a join code, players join with a nickname, and everyone answers against a synced timer while scores update live. Client and server share one typed WebSocket event contract, so a changed payload is a compile error on both sides instead of a runtime surprise.',
    stack: ['React', 'TypeScript', 'Socket.IO', 'Express'],
    status: 'In development',
    imageUrl: '/ryzzquizz.png',
    imageAlt: 'RyzzQuizz lobby showing the room join code',
    demoUrl: 'https://ryzzquizz.onrender.com',
    repoUrl: 'https://github.com/NuonVannsonleng/RyzzQuizz',
  },
  {
    category: 'web',
    title: 'Still Here (For You)',
    description:
      'A quiet, cinematic single-page experience about waiting for someone: a monochrome moonlit palette, canvas rain and drifting stars, and sections for letters, memories, a diary, a mood tracker and a confession wall. What you write persists in local storage, and every animation stands down when the visitor prefers reduced motion.',
    stack: ['React', 'Framer Motion', 'Tailwind CSS', 'Vite'],
    status: 'In development',
    imageUrl: '/still-here.png',
    imageAlt: 'Still Here (For You) landing screen at night',
    demoUrl: 'https://still-here-for-you.vercel.app',
    repoUrl: 'https://github.com/NuonVannsonleng/Still-Here-For-You-',
  },
  {
    category: 'web',
    title: 'Nike Store — Front-End Clone',
    description:
      'A study rebuild of the Nike storefront: the utility bar, navigation across New & Featured, Men, Women, Kids and Sale, a full-bleed campaign hero, product grids and a live cart counter. It is front-end only — everything runs on local mock data, with no backend, checkout or accounts behind it yet. Built with Vitest and Playwright accessibility checks wired in from the start.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    status: 'In development',
    imageUrl: '/Nike.png',
    imageAlt: 'Nike clone homepage with the Engineered For Every Move campaign hero',
    demoUrl: 'https://nike-clone-three-wine.vercel.app',
    repoUrl: 'https://github.com/NuonVannsonleng/Nike-Clone',
  },
  {
    category: 'web',
    title: 'Starbucks — Front-End Clone',
    description:
      'A study rebuild of the Starbucks homepage — menu, rewards and gift-card navigation, the split green campaign hero, and the store-finder and sign-in entry points. The page says so itself: no payment, account or live store data is involved. It is the interface only; the backend is still ahead.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    status: 'In development',
    imageUrl: '/Starbucks.png',
    imageAlt: 'Starbucks clone homepage with the Refresh your day hero',
    demoUrl: 'https://starbucks-clone-two-gold.vercel.app',
    repoUrl: 'https://github.com/NuonVannsonleng/Starbucks-Clone',
  },
  {
    category: 'web',
    title: "McDonald's — Front-End Clone",
    description:
      "A study rebuild of the McDonald's homepage: menu, deals and rewards navigation, the Good Food Good Mood campaign hero, and the quick-action row for ordering, finding a restaurant, browsing the menu and catching deals. A demo project — no real orders, payments or offers, and no backend wired up yet.",
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    status: 'In development',
    imageUrl: '/McDonald.png',
    imageAlt: "McDonald's clone homepage with the Good food Good mood hero",
    demoUrl: 'https://mc-donald-s-clone-nine.vercel.app',
    repoUrl: 'https://github.com/NuonVannsonleng/McDonald-s-Clone',
  },
  {
    category: 'web',
    title: 'Nexora — Premium Tech Storefront',
    description:
      'An original storefront rather than a clone: one shop covering laptops, phones, tablets, watches, audio, gaming and accessories, with product cards and pricing, search, a wishlist and a cart, routed across pages with React Router. The catalogue is local data for now — the backend and checkout are the next piece, and the build ships with unit and accessibility tests.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    status: 'In development',
    imageUrl: '/Nexora.png',
    imageAlt: 'Nexora tech storefront homepage with The next era of technology hero',
    demoUrl: 'https://nexora-wheat-beta.vercel.app',
    repoUrl: 'https://github.com/NuonVannsonleng/Nexora',
  },
];

/* Certificate photos live in `public/` alongside the project thumbnails. */
export const certificates: Certificate[] = [
  {
    title: 'Learn HTML and CSS from Beginning to Advanced',
    issuer: 'Udemy · Marcus Menti and Zechariah Tech',
    date: 'April 2025',
    description:
      'A five-hour course taking HTML and CSS from the fundamentals through to advanced layout and styling — semantic markup, the box model, flexbox and grid, and responsive design. It is the groundwork the front end of every project here is built on.',
    imageUrl: '/certificate-3.jpg',
    imageAlt: 'Udemy certificate of completion for Learn HTML and CSS from Beginning to Advanced',
    credentialUrl: 'https://www.udemy.com/certificate/UC-9a681893-f787-4715-87e6-8e34ab07bc70/',
  },
  {
    title: 'Angkor Sangkranta 2025 — Volunteer',
    issuer: 'Union of Youth Federations of Cambodia',
    date: 'April 2025',
    description:
      'Letter of appreciation for volunteering at Angkor Sangkranta 2025 in Siem Reap, held 14–16 April under the theme "Smiles Welcoming the Khmer New Year". The festival draws crowds from across the country for traditional games, music and Khmer culture, and volunteers keep the programme running on the ground. Signed by the President of the UYFC.',
    imageUrl: '/certificate-1.jpg',
    imageAlt: 'Certificate of appreciation for volunteering at Angkor Sangkranta 2025',
  },
  {
    title: 'RUPP Sangkranta 2025 — Volunteer',
    issuer: 'Royal University of Phnom Penh · UYFC RUPP Branch',
    date: 'April 2025',
    description:
      "Letter of appreciation for volunteering at Sangkranta at the Royal University of Phnom Penh on 5–6 April 2025 — my own university's Khmer New Year celebration, two days of traditional games, music and food for students and visitors. Signed by the Rector of RUPP.",
    imageUrl: '/certificate-2.jpg',
    imageAlt: 'RUPP certificate of appreciation for volunteering at Sangkranta 2025',
  },
];

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', url: 'https://github.com/NuonVannsonleng', icon: 'github' },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/nuon-vannsonleng-708006422', icon: 'linkedin' },
  { label: 'Facebook', url: 'https://www.facebook.com/jay.p.oftdy', icon: 'facebook' },
  { label: 'Instagram', url: 'https://www.instagram.com/j_oftdy/', icon: 'instagram' },
  { label: 'Telegram', url: 'https://t.me/j_oftdy', icon: 'telegram' },
  { label: 'Email', url: `mailto:${siteMeta.email}`, icon: 'mail' },
];
