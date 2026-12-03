import { Award } from 'lucide-react';
import Image from 'next/image';
import { FC, ReactNode } from 'react';
import { D } from '@/components/menu/DoomText';
import Hex from '@/components/menu/Hex';
import PageMeta from '@/components/menu/PageMeta';
import Plate from '@/components/menu/Plate';
import PromptBar, { type Prompt } from '@/components/menu/PromptBar';
import { arsenal } from '@/data/arsenal';

interface ProjectLayoutProps {
  /** Project name — used for the page heading and the <title>. */
  title: string;
  /** Matching `slug` in src/data/arsenal.ts — [ESC] returns to it. */
  arsenalSlug: string;
  /** Page path with trailing slash, e.g. '/untitled_spacecraft/'. */
  path: string;
  /** One-to-two sentence summary — used for the intro paragraph and meta description. */
  description: string;
  /** Hero image path under public/, e.g. '/projects/robot.webp'. */
  image: string;
  /** Technologies used — rendered as tags. */
  /** Defaults to the Arsenal entry's loadout. */
  tech?: string[];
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
 * Project write-up pages (e.g. /untitled_spacecraft/): the "inspect" view of
 * an Arsenal entry. Pages must also set `Page.menu = { tab: 'arsenal' }` —
 * see untitled_spacecraft.tsx.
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
}) => {
  const prompts: Prompt[] = [{ key: 'ESC', label: 'Back', href: `/arsenal/#${arsenalSlug}` }];
  if (github) prompts.push({ key: 'C', label: 'Source code', href: github, external: true });
  if (resource) prompts.push({ key: 'V', label: resource.label, href: resource.href, external: true });

  return (
    <div className="project-page">
      <PageMeta title={title} description={description} path={path} image={image} />

      <Plate crumb={`Arsenal / Inspect${timeframe ? ` / ${timeframe}` : ''}`} title={title} />

      <div className="frame project-frame">
        <h2 className="frame-head"><D>Briefing</D></h2>

        <div className="inset arsenal-stage">
          <Image src={image} alt={title} fill priority sizes="(max-width: 900px) 100vw, 960px" style={{ objectFit: 'cover' }} />
        </div>

        <p className="arsenal-desc">{description}</p>

        {accolades && (
          <div className="mod mod-mastery">
            <Hex size="sm" tone="orange">
              <Award size={20} />
            </Hex>
            <div className="mod-panel">
              <h3 className="mod-name"><D>Mastery</D></h3>
              <p className="mod-detail">{accolades}</p>
            </div>
          </div>
        )}

        <h2 className="frame-sub"><D>Loadout</D></h2>
        <ul className="tags">
          {(arsenal.find((a) => a.slug === arsenalSlug)?.tech ?? tech ?? []).map((item) => (
            <li key={item} className="tag">{item}</li>
          ))}
        </ul>

        <article className="prose project-page-content">{children}</article>
      </div>

      <PromptBar prompts={prompts} />
    </div>
  );
};

export default ProjectLayout;
