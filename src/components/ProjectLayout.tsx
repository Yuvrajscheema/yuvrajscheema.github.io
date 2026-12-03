import { ArrowLeft, ArrowUpRight, Award } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { FC, ReactNode } from 'react';
import PageMeta from '@/components/menu/PageMeta';

interface ProjectLayoutProps {
  /** Project name — used for the page heading and the <title>. */
  title: string;
  /** Matching `slug` in src/data/arsenal.ts — the back link returns to it. */
  arsenalSlug: string;
  /** Page path with trailing slash, e.g. '/untitled_spacecraft/'. */
  path: string;
  /** One-to-two sentence summary — used for the intro paragraph and meta description. */
  description: string;
  /** Hero image path under public/, e.g. '/projects/robot.webp'. */
  image: string;
  /** Technologies used — rendered as chips. */
  tech: string[];
  /** GitHub repository URL. */
  github?: string;
  /** Optional extra external resource (demo, paper, guide, ...). */
  resource?: { label: string; href: string };
  /** e.g. '2025'. */
  timeframe?: string;
  /** Optional award / result line. */
  accolades?: string;
  /** Page body — write-up sections go here. */
  children: ReactNode;
}

/**
 * Shared layout for project write-up pages (e.g. /untitled_spacecraft/), shown
 * inside the menu under the Arsenal tab like an "inspect weapon" screen. Pages
 * must also set `Page.menu = { tab: 'arsenal' }` — see untitled_spacecraft.tsx.
 */
const ProjectLayout: FC<ProjectLayoutProps> = ({
  title,
  arsenalSlug,
  path,
  description,
  image,
  tech,
  github,
  resource,
  timeframe,
  accolades,
  children,
}) => (
  <div className="project-page">
    <PageMeta title={title} description={description} path={path} image={image} />

    <Link href={`/arsenal/#${arsenalSlug}`} className="back-link">
      <ArrowLeft size={16} aria-hidden="true" />
      Back to arsenal
    </Link>

    <header className="project-page-header">
      <p className="eyebrow">Inspect{timeframe ? ` // ${timeframe}` : ''}</p>
      <h1 className="arsenal-name">{title}</h1>

      {accolades && (
        <div className="mastery">
          <Award size={22} aria-hidden="true" />
          <div>
            <span className="mastery-label">Mastery unlocked</span>
            <span className="mastery-text">{accolades}</span>
          </div>
        </div>
      )}

      <ul className="chips">
        {tech.map((item) => (
          <li key={item} className="chip">{item}</li>
        ))}
      </ul>

      <div className="arsenal-actions">
        {github && (
          <a href={github} target="_blank" rel="noopener noreferrer" className="btn">
            Source <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )}
        {resource && (
          <a href={resource.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            {resource.label} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )}
      </div>
    </header>

    <div className="arsenal-stage project-page-image">
      <Image src={image} alt={title} fill priority sizes="(max-width: 900px) 100vw, 900px" style={{ objectFit: 'cover' }} />
      <span className="arsenal-stage-corner tl" aria-hidden="true" />
      <span className="arsenal-stage-corner br" aria-hidden="true" />
    </div>

    <p className="codex-summary">{description}</p>

    <article className="prose project-page-content">{children}</article>
  </div>
);

export default ProjectLayout;
