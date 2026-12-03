import { BookOpen, Bug, Layers, Lock, NotebookPen, Wrench, type LucideIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, useCallback, useMemo, useState } from 'react';
import type { CodexEntry, CodexMeta } from '@/lib/codexTypes';
import { D } from './DoomText';
import Plate from './Plate';
import PromptBar, { type Prompt } from './PromptBar';
import { useListKeys, useSubtabKeys } from './useListKeys';

interface CodexScreenProps {
  index: CodexMeta[];
  /** Slugs published within the last 30 days at build time. */
  newSlugs: string[];
  /** The open entry; omitted on /codex/ itself. */
  entry?: CodexEntry;
}

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

const monthOf = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', timeZone: 'UTC' });

const entryHref = (slug: string) => `/codex/${slug}/`;

/** Icon for a category's filter tab; unknown categories get a book. */
const categoryIcon = (category: string): LucideIcon =>
  ({ 'build logs': Wrench, 'debug logs': Bug, 'field notes': NotebookPen })[category.toLowerCase()] ?? BookOpen;

/**
 * Codex, after the in-game codex: icon tabs filter by category (A / D); the
 * list groups entries by month; then the entry's picture and its text.
 */
const CodexScreen: FC<CodexScreenProps> = ({ index, newSlugs, entry }) => {
  const router = useRouter();

  const filters = useMemo(() => ['All entries', ...Array.from(new Set(index.map((e) => e.category)))], [index]);
  const [filterIndex, setFilterIndex] = useState(0);
  useSubtabKeys(filters.length, filterIndex, setFilterIndex);
  const filter = filters[filterIndex];

  const shown = useMemo(
    () => (filterIndex === 0 ? index : index.filter((e) => e.category === filter)),
    [index, filter, filterIndex]
  );
  const months = useMemo(() => {
    const map = new Map<string, CodexMeta[]>();
    for (const e of shown) map.set(monthOf(e.date), [...(map.get(monthOf(e.date)) ?? []), e]);
    return Array.from(map, ([name, entries]) => ({ name, entries }));
  }, [shown]);

  // Arrow keys walk the visible list.
  const current = entry ? shown.findIndex((e) => e.slug === entry.slug) : -1;
  const go = useCallback(
    (i: number) => router.push(entryHref(shown[i].slug), undefined, { scroll: false }),
    [router, shown]
  );
  useListKeys(shown.length, current, go);

  // /codex/ previews the newest entry; an entry page shows itself.
  const shownEntry: CodexMeta | undefined = entry ?? index[0];
  const PictureIcon = shownEntry ? categoryIcon(shownEntry.category) : BookOpen;

  const prompts: Prompt[] = entry
    ? [{ key: 'ESC', label: 'Back', href: '/codex/' }]
    : shownEntry
      ? [{ key: 'ENTER', label: 'Read entry', href: entryHref(shownEntry.slug) }]
      : [];

  return (
    <>
      <Plate title="Codex">
        <div className="codex-filters" role="tablist" aria-label="Filter by category">
          <kbd className="tab-key" aria-hidden="true">A</kbd>
          {filters.map((f, i) => {
            const FIcon = i === 0 ? Layers : categoryIcon(f);
            return (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={i === filterIndex}
                aria-label={f}
                title={f}
                className={`codex-filter${i === filterIndex ? ' is-active' : ''}`}
                onClick={() => setFilterIndex(i)}
              >
                <FIcon size={20} aria-hidden="true" />
              </button>
            );
          })}
          <kbd className="tab-key" aria-hidden="true">D</kbd>
        </div>
      </Plate>

      <div className={`codex${entry ? ' has-entry' : ''}`}>
        <nav className="codex-list" aria-label="Codex entries">
          <h2 className="codex-list-title"><D>{filter}</D></h2>
          {months.map((m) => (
            <section key={m.name} className="codex-group">
              <h3 className="codex-group-head"><D>{m.name}</D></h3>
              <ul>
                {m.entries.map((e) => {
                  const isOpen = entry?.slug === e.slug;
                  return (
                    <li key={e.slug}>
                      <Link
                        href={entryHref(e.slug)}
                        scroll={false}
                        className={`codex-row${isOpen ? ' is-selected' : ''}`}
                        aria-current={isOpen ? 'page' : undefined}
                      >
                        <span className="codex-row-title">
                          ‹ <D>{e.title}</D> ›
                        </span>
                        {newSlugs.includes(e.slug) && <span className="codex-new" title="New">!</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
          {/* An undiscovered entry, as in the game: the next one isn't written yet. */}
          <p className="codex-row is-locked" aria-hidden="true">
            <span className="codex-row-title">‹ ??? ›</span>
            <Lock size={16} />
          </p>
        </nav>

        {shownEntry && (
          <>
            <figure className="codex-picture" key={`pic-${shownEntry.slug}`}>
              <div className="codex-picture-screen">
                {shownEntry.image ? (
                  <Image src={shownEntry.image} alt="" fill sizes="(max-width: 900px) 100vw, 320px" style={{ objectFit: 'cover' }} />
                ) : (
                  <PictureIcon size={96} strokeWidth={1.2} aria-hidden="true" />
                )}
              </div>
            </figure>

            <article className="codex-text" key={shownEntry.slug}>
              <h2 className="codex-title"><D>{shownEntry.title}</D></h2>
              <p className="codex-info">
                <span>{shownEntry.category}</span>
                <span>{formatDate(shownEntry.date)}</span>
                <span>{shownEntry.readMinutes} min read</span>
              </p>
              <p className="codex-summary">{shownEntry.summary}</p>
              {entry && <div className="prose" dangerouslySetInnerHTML={{ __html: entry.html }} />}
            </article>
          </>
        )}

        {!shownEntry && (
          <>
            <figure className="codex-picture">
              <div className="codex-picture-screen">
                <NotebookPen size={96} strokeWidth={1.2} aria-hidden="true" />
              </div>
            </figure>
            <article className="codex-text">
              <h2 className="codex-title"><D>No entries yet</D></h2>
              <p className="codex-summary">
                I&apos;m writing these myself. Build logs, debugging stories, and notes will go up
                here when they&apos;re done.
              </p>
            </article>
          </>
        )}
      </div>

      <PromptBar prompts={prompts} />
    </>
  );
};

export default CodexScreen;
