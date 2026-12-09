/** Names of the inline SVG icons available in components/icons.tsx */
export type IconName =
  | 'lightbulb'
  | 'book'
  | 'target'
  | 'code'
  | 'award'
  | 'stack'
  | 'file'
  | 'lock'
  | 'github'
  | 'linkedin'
  | 'facebook'
  | 'instagram'
  | 'telegram'
  | 'mail'
  | 'external'
  | 'user'
  | 'close'
  | 'chevron-left'
  | 'chevron-right'
  | 'expand'
  | 'sun'
  | 'moon'
  | 'monitor'
  | 'globe'
  | 'smartphone'
  | 'image'
  | 'download'
  | 'pen-tool';

/** What the user picked in the theme switch — 'system' follows the OS */
export type ThemeMode = 'light' | 'dark' | 'system';

export interface NavLink {
  label: string;
  href: `#${string}`;
}

export interface Highlight {
  icon: IconName;
  title: string;
  description: string;
}

export interface Skill {
  name: string;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  description: string;
  /** Optional "Key work" list: a short bold label, then one line */
  highlights?: { label: string; text: string }[];
  /** Optional tool chips (names match TechIcon, unknown names get a dot) */
  tools?: string[];
}

/** Which filter a project sits under in the Projects tab */
export type ProjectCategory = 'design' | 'web' | 'app';

export interface Project {
  /**
   * 'web'    → landscape browser screenshot, Live Demo + GitHub buttons
   * 'app'    → portrait phone screenshot shown inside a phone frame
   * 'design' → masonry tile shown at its own shape; opens full size, and
   *            `gallery` adds further pages or variants
   */
  category: ProjectCategory;
  title: string;
  description: string;
  stack: string[];
  /** Progress pill on the card, e.g. 'In development' */
  status?: string;
  /** Omit to render the built-in placeholder preview */
  imageUrl?: string;
  imageAlt?: string;
  /** Designs only: smaller copy of the cover for the grid (falls back to imageUrl) */
  thumbUrl?: string;
  /** Designs only: further pages or variants, shown after the cover in the viewer */
  gallery?: string[];
  /** Designs only: small label above the title, e.g. 'Brochure · Print' */
  format?: string;
  demoUrl?: string;
  /** Apps only: APK, Play Store or App Store link */
  downloadUrl?: string;
  repoUrl?: string;
  /** Shown instead of the GitHub button when the repo isn't public yet */
  repoNote?: string;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: IconName;
}

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  description: string;
  /** Photo/scan of the certificate, served from `public/` */
  imageUrl?: string;
  imageAlt?: string;
  /** Omit if there's no public credential page yet */
  credentialUrl?: string;
}

/** Small fact chip in the hero profile card's tag strip */
export interface HeroTag {
  /** Big accent word, e.g. "ITE" */
  value: string;
  /** Small caption under it, e.g. "Student" */
  label: string;
}
