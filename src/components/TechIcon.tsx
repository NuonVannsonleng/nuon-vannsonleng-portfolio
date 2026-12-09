import type { IconType } from 'react-icons';
import {
  TbBrandAdobeAfterEffect,
  TbBrandAdobeIllustrator,
  TbBrandAdobeIndesign,
  TbBrandAdobePhotoshop,
  TbBrandAdobePremiere,
  TbFileTypeDocx,
  TbFileTypePdf,
  TbFileTypePpt,
} from 'react-icons/tb';
import {
  SiAndroid,
  SiCss,
  SiDart,
  SiExpo,
  SiFirebase,
  SiFlutter,
  SiKotlin,
  SiLaravel,
  SiPostgresql,
  SiSwift,
  SiExpress,
  SiFfmpeg,
  SiFigma,
  SiFramer,
  SiGoogleslides,
  SiWordpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiShadcnui,
  SiSocketdotio,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from 'react-icons/si';

/**
 * CapCut isn't in any react-icons set, so this is a simplified line mark in
 * the same style as the Tabler Adobe icons. currentColor keeps it visible on
 * both themes (CapCut's own mark is black and white).
 */
const CapCutIcon: IconType = ({ size, color }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke={color}
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 6h16" />
    <path d="M4 18h16" />
    <path d="M5.5 6l13 12" />
    <path d="M18.5 6l-13 12" />
  </svg>
);

interface TechIconDef {
  Icon: IconType;
  /**
   * Official brand color, or 'currentColor' for brands whose mark is black
   * (Next.js, Express, shadcn) — those would vanish on the dark theme.
   */
  color: string;
}

/** Skill name → brand logo. Add entries here when you add new skills. */
const techIcons: Record<string, TechIconDef> = {
  HTML5: { Icon: SiHtml5, color: '#E34F26' },
  CSS3: { Icon: SiCss, color: '#663399' },
  JavaScript: { Icon: SiJavascript, color: '#F7DF1E' },
  TypeScript: { Icon: SiTypescript, color: '#3178C6' },
  React: { Icon: SiReact, color: '#61DAFB' },
  'Node.js': { Icon: SiNodedotjs, color: '#5FA04E' },
  Python: { Icon: SiPython, color: '#3776AB' },
  SQL: { Icon: SiMysql, color: '#4479A1' },
  Laravel: { Icon: SiLaravel, color: '#FF2D20' },
  PostgreSQL: { Icon: SiPostgresql, color: '#4169E1' },
  Git: { Icon: SiGit, color: '#F05032' },
  GitHub: { Icon: SiGithub, color: '#161b22' },
  Figma: { Icon: SiFigma, color: '#F24E1E' },
  Vite: { Icon: SiVite, color: '#646CFF' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#38BDF8' },
  'Next.js': { Icon: SiNextdotjs, color: 'currentColor' },
  Express: { Icon: SiExpress, color: 'currentColor' },
  'shadcn/ui': { Icon: SiShadcnui, color: 'currentColor' },
  FFmpeg: { Icon: SiFfmpeg, color: '#66CC33' },
  'Socket.IO': { Icon: SiSocketdotio, color: '#61B0D0' },
  'Framer Motion': { Icon: SiFramer, color: '#BB6BD9' },
  // Mobile
  Flutter: { Icon: SiFlutter, color: '#02569B' },
  Dart: { Icon: SiDart, color: '#0175C2' },
  Kotlin: { Icon: SiKotlin, color: '#7F52FF' },
  Swift: { Icon: SiSwift, color: '#F05138' },
  Android: { Icon: SiAndroid, color: '#3DDC84' },
  Expo: { Icon: SiExpo, color: 'currentColor' },
  'React Native': { Icon: SiReact, color: '#61DAFB' },
  Firebase: { Icon: SiFirebase, color: '#FFCA28' },
  // Graphic design (Adobe marks aren't in Simple Icons, so these are Tabler)
  Photoshop: { Icon: TbBrandAdobePhotoshop, color: '#31A8FF' },
  Illustrator: { Icon: TbBrandAdobeIllustrator, color: '#FF9A00' },
  InDesign: { Icon: TbBrandAdobeIndesign, color: '#FF3366' },
  'Premiere Pro': { Icon: TbBrandAdobePremiere, color: '#EA77FF' },
  'After Effects': { Icon: TbBrandAdobeAfterEffect, color: '#9999FF' },
  CapCut: { Icon: CapCutIcon, color: 'currentColor' },
  Acrobat: { Icon: TbFileTypePdf, color: '#EC1C24' },
  // Web & office
  WordPress: { Icon: SiWordpress, color: '#21759B' },
  'Google Slides': { Icon: SiGoogleslides, color: '#FBBC04' },
  // Microsoft marks aren't in these sets, so these are file-type glyphs
  PowerPoint: { Icon: TbFileTypePpt, color: '#C43E1C' },
  Word: { Icon: TbFileTypeDocx, color: '#2B579A' },
};

/** 'Next.js 15' and 'Tailwind CSS 4' should find their unversioned entry */
function lookup(name: string): TechIconDef | undefined {
  return techIcons[name] ?? techIcons[name.replace(/\s+v?\d[\d.]*$/, '')];
}

interface TechIconProps {
  name: string;
  size?: number;
}

/** Brand logo for a skill; falls back to a gradient dot for unknown names. */
export function TechIcon({ name, size = 18 }: TechIconProps) {
  const def = lookup(name);
  if (!def) {
    return <span className="skill-dot" aria-hidden="true" />;
  }
  return <def.Icon size={size} color={def.color} aria-hidden="true" />;
}
