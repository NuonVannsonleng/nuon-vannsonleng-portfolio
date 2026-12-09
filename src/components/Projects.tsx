import { useLayoutEffect, useRef, useState } from 'react';
import type { IconName, Project, ProjectCategory } from '../types';
import { useTilt } from '../hooks/useTilt';
import { Icon } from './icons';
import { TechIcon } from './TechIcon';
import { Lightbox, type LightboxSlide } from './Lightbox';
import './Projects.css';

interface CategoryDef {
  id: ProjectCategory;
  label: string;
  icon: IconName;
  /** Copy for the panel shown while a category has nothing in it */
  emptyTitle: string;
  emptyText: string;
}

/* Display order of the filter pills; the first one is selected on load */
const categories: CategoryDef[] = [
  {
    id: 'design',
    label: 'Design',
    icon: 'pen-tool',
    emptyTitle: 'Designs are on the way',
    emptyText:
      "I'm gathering my graphic design work into one collection. Check back soon.",
  },
  {
    id: 'web',
    label: 'Web',
    icon: 'globe',
    emptyTitle: 'Web projects are on the way',
    emptyText: 'New sites are being built right now. They will show up here once they are live.',
  },
  {
    id: 'app',
    label: 'App',
    icon: 'smartphone',
    emptyTitle: 'Mobile apps are on the way',
    emptyText:
      "I'm putting the finishing touches on my mobile app projects. They'll show up here once they're ready.",
  },
];

/* ========================================
   Shared pieces
   ======================================== */

function MediaPlaceholder({ title, compact = false }: { title: string; compact?: boolean }) {
  return (
    <div className="project-placeholder" role="img" aria-label={`Preview of ${title} coming soon`}>
      <Icon name="code" size={compact ? 22 : 30} />
      <span>{compact ? 'Coming soon' : 'Preview coming soon'}</span>
    </div>
  );
}

function StackList({ stack, label, className = '' }: { stack: string[]; label: string; className?: string }) {
  return (
    <ul className={`project-stack ${className}`} role="list" aria-label={label}>
      {stack.map((tech) => (
        <li key={tech}>
          <TechIcon name={tech} size={14} />
          {tech}
        </li>
      ))}
    </ul>
  );
}

/* ========================================
   Web + App cards
   ======================================== */

function ProjectMedia({ project }: { project: Project }) {
  const image = project.imageUrl ? (
    <img
      src={project.imageUrl}
      alt={project.imageAlt ?? `Screenshot of ${project.title}`}
      loading="lazy"
    />
  ) : null;

  // Apps sit inside a phone that rises out of the bottom of the frame
  if (project.category === 'app') {
    return (
      <div className="project-media is-app">
        <div className="phone-frame">
          <span className="phone-notch" aria-hidden="true" />
          <div className="phone-screen">
            {image ?? <MediaPlaceholder title={project.title} compact />}
          </div>
        </div>
      </div>
    );
  }

  return <div className="project-media">{image ?? <MediaPlaceholder title={project.title} />}</div>;
}

/** Glass card with mouse-tracking 3D tilt + glare */
function ProjectCard({ project }: { project: Project }) {
  const { ref, onPointerMove, onPointerLeave } = useTilt<HTMLElement>(6);

  return (
    <article
      ref={ref}
      className={`project-card glass-card tilt is-${project.category}`}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <span className="tilt-glare" aria-hidden="true" />
      <ProjectMedia project={project} />
      <h3>{project.title}</h3>
      <p className="project-description">{project.description}</p>
      <StackList stack={project.stack} label="Technologies used" />
      {project.status && (
        <p className="project-status">
          <span className="project-status-dot" aria-hidden="true" />
          {project.status}
        </p>
      )}
      <div className="project-links">
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            className="btn btn-sm"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Live demo of ${project.title}`}
          >
            <Icon name="external" size={14} />
            Live Demo
          </a>
        )}
        {project.downloadUrl && (
          <a
            href={project.downloadUrl}
            className={`btn btn-sm ${project.demoUrl ? 'btn-secondary' : ''}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Download ${project.title}`}
          >
            <Icon name="download" size={14} />
            Download
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            className="btn btn-sm btn-secondary"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`GitHub repository for ${project.title}`}
          >
            <Icon name="github" size={14} />
            GitHub
          </a>
        )}
        {!project.repoUrl && project.repoNote && (
          <span className="project-repo-note" role="note">
            <Icon name="lock" size={13} />
            {project.repoNote}
          </span>
        )}
      </div>
    </article>
  );
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className={`project-grid ${projects[0]?.category === 'app' ? 'is-app-grid' : ''}`}>
      {projects.map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
    </div>
  );
}

/* ========================================
   Design gallery — masonry, every piece at its own shape
   ======================================== */

/** Cover first, then any further pages or variants */
function designPages(design: Project): string[] {
  return design.imageUrl ? [design.imageUrl, ...(design.gallery ?? [])] : [];
}

function DesignCard({ design, onOpen }: { design: Project; onOpen?: () => void }) {
  const { ref, onPointerMove, onPointerLeave } = useTilt<HTMLElement>(4);
  const pageCount = designPages(design).length;
  const cover = design.thumbUrl ?? design.imageUrl;

  return (
    <article
      ref={ref}
      className="design-card glass-card tilt"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <span className="tilt-glare" aria-hidden="true" />
      <button
        type="button"
        className="design-frame"
        onClick={onOpen}
        disabled={!onOpen}
        aria-label={`View ${design.title} full size${pageCount > 1 ? `, ${pageCount} images` : ''}`}
      >
        {cover ? (
          <img src={cover} alt={design.imageAlt ?? design.title} />
        ) : (
          <div className="design-frame-empty">
            <MediaPlaceholder title={design.title} />
          </div>
        )}
        {pageCount > 1 && (
          <span className="design-count" aria-hidden="true">
            <Icon name="stack" size={12} />
            {pageCount}
          </span>
        )}
        {onOpen && (
          <span className="design-cue" aria-hidden="true">
            <Icon name="expand" size={14} />
            {pageCount > 1 ? `View all ${pageCount}` : 'View full size'}
          </span>
        )}
      </button>
      <div className="design-body">
        {design.format && <span className="design-format">{design.format}</span>}
        <h3>{design.title}</h3>
        <p className="design-description">{design.description}</p>
        {design.stack.length > 0 && (
          <StackList stack={design.stack} label="Tools used" className="design-tools" />
        )}
      </div>
    </article>
  );
}

/** Kept in step with .design-grid in Projects.css */
const DESIGN_MIN_COLUMN = 280;
const DESIGN_GAP = 24;
const DESIGN_MAX_COLUMNS = 3;

/** How many masonry columns fit the container, updated as it resizes */
function useColumnCount<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [count, setCount] = useState(DESIGN_MAX_COLUMNS);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const fit = Math.floor((el.clientWidth + DESIGN_GAP) / (DESIGN_MIN_COLUMN + DESIGN_GAP));
      setCount(Math.min(DESIGN_MAX_COLUMNS, Math.max(1, fit)));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, count };
}

function DesignGrid({ designs }: { designs: Project[] }) {
  // One slide per page, across every design, so the arrows walk the whole set
  const slides: LightboxSlide[] = [];
  const firstSlide = new Map<string, number>();
  for (const design of designs) {
    const pages = designPages(design);
    if (pages.length === 0) continue;
    firstSlide.set(design.title, slides.length);
    pages.forEach((src, i) =>
      slides.push({
        src,
        alt: `${design.imageAlt ?? design.title}${pages.length > 1 ? ` (${i + 1} of ${pages.length})` : ''}`,
        title: design.title,
        subtitle:
          [pages.length > 1 ? `${i + 1} / ${pages.length}` : '', design.format ?? '']
            .filter(Boolean)
            .join(' · ') || undefined,
      }),
    );
  }

  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { ref, count } = useColumnCount<HTMLDivElement>();

  // Deal the cards out left → right, row by row, so the top row is the first
  // designs in data.ts (CSS `columns` would fill top → bottom instead)
  const columns: Project[][] = Array.from({ length: count }, () => []);
  designs.forEach((design, i) => columns[i % count].push(design));

  return (
    <div className="design-grid" ref={ref}>
      {columns.map((column, c) => (
        <div className="design-column" key={c}>
          {column.map((design) => {
            const start = firstSlide.get(design.title);
            return (
              <DesignCard
                key={design.title}
                design={design}
                onOpen={start === undefined ? undefined : () => setOpenIndex(start)}
              />
            );
          })}
        </div>
      ))}

      {openIndex !== null && (
        <Lightbox
          slides={slides}
          index={openIndex}
          onIndexChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
          itemNoun="image"
        />
      )}
    </div>
  );
}

/* ========================================
   Empty category
   ======================================== */

function EmptyCategory({ category }: { category: CategoryDef }) {
  return (
    <div className={`project-empty glass-card is-${category.id}`}>
      {/* Ghost silhouettes hint at what will fill this space */}
      <div className="project-empty-ghosts" aria-hidden="true">
        <span />
        <span>
          <Icon name={category.icon} size={22} />
        </span>
        <span />
      </div>
      <h3>{category.emptyTitle}</h3>
      <p>{category.emptyText}</p>
      <span className="project-status project-empty-pill">
        <span className="project-status-dot" aria-hidden="true" />
        Coming soon
      </span>
    </div>
  );
}

/* ========================================
   Projects tab: Design / Web / App filter
   ======================================== */

export function ProjectsPanel({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<ProjectCategory>(categories[0].id);
  const current = categories.find((c) => c.id === active) ?? categories[0];
  const visible = projects.filter((project) => project.category === active);

  return (
    <>
      <div className="project-filters" role="tablist" aria-label="Project categories">
        {categories.map((category) => {
          const count = projects.filter((project) => project.category === category.id).length;
          const isActive = category.id === active;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`project-filter ${isActive ? 'is-active' : ''}`}
              onClick={() => setActive(category.id)}
            >
              <Icon name={category.icon} size={16} />
              <span>{category.label}</span>
              <span className="project-filter-count" aria-label={`${count} projects`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div key={active} className="project-filter-panel" role="tabpanel" aria-label={`${current.label} projects`}>
        {visible.length === 0 ? (
          <EmptyCategory category={current} />
        ) : active === 'design' ? (
          <DesignGrid designs={visible} />
        ) : (
          <ProjectGrid projects={visible} />
        )}
      </div>
    </>
  );
}
