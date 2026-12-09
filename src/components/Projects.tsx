import { useState } from 'react';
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

const categories: CategoryDef[] = [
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
  {
    id: 'poster',
    label: 'Poster',
    icon: 'image',
    emptyTitle: 'Poster designs are on the way',
    emptyText:
      "I'm gathering my graphic design and poster work into one collection. Check back soon.",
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
   Poster gallery
   ======================================== */

function PosterCard({ poster, onOpen }: { poster: Project; onOpen?: () => void }) {
  const { ref, onPointerMove, onPointerLeave } = useTilt<HTMLElement>(5);

  return (
    <article
      ref={ref}
      className="poster-card glass-card tilt"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <span className="tilt-glare" aria-hidden="true" />
      <button
        type="button"
        className="poster-frame"
        onClick={onOpen}
        disabled={!onOpen}
        aria-label={`View the ${poster.title} poster full size`}
      >
        {poster.imageUrl ? (
          <img
            src={poster.imageUrl}
            alt={poster.imageAlt ?? `${poster.title} poster`}
            loading="lazy"
          />
        ) : (
          <MediaPlaceholder title={poster.title} />
        )}
        {onOpen && (
          <span className="poster-cue" aria-hidden="true">
            <Icon name="expand" size={14} />
            View full size
          </span>
        )}
      </button>
      <div className="poster-body">
        <h3>{poster.title}</h3>
        <p className="poster-description">{poster.description}</p>
        {poster.stack.length > 0 && (
          <StackList stack={poster.stack} label="Tools used" className="poster-tools" />
        )}
      </div>
    </article>
  );
}

function PosterGrid({ posters }: { posters: Project[] }) {
  // Only posters with an image can open in the viewer, so it walks that subset
  const slides: LightboxSlide[] = posters
    .filter((poster) => poster.imageUrl)
    .map((poster) => ({
      src: poster.imageUrl as string,
      alt: poster.imageAlt ?? `${poster.title} poster`,
      title: poster.title,
      subtitle: poster.stack.join(' · ') || undefined,
    }));

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="poster-grid">
      {posters.map((poster) => (
        <PosterCard
          key={poster.title}
          poster={poster}
          onOpen={
            poster.imageUrl
              ? () => setOpenIndex(slides.findIndex((slide) => slide.title === poster.title))
              : undefined
          }
        />
      ))}

      {openIndex !== null && (
        <Lightbox
          slides={slides}
          index={openIndex}
          onIndexChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
          itemNoun="poster"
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
   Projects tab: Web / App / Poster filter
   ======================================== */

export function ProjectsPanel({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<ProjectCategory>('web');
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
        ) : active === 'poster' ? (
          <PosterGrid posters={visible} />
        ) : (
          <ProjectGrid projects={visible} />
        )}
      </div>
    </>
  );
}
