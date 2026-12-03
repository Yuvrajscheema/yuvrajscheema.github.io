import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, useCallback, useMemo } from 'react';
import type { CodexEntry, CodexMeta } from '@/lib/codexTypes';
import { D } from './DoomText';
import Plate from './Plate';
import PromptBar, { type Prompt } from './PromptBar';
import { useListKeys } from './useListKeys';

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

const entryHref = (slug: string) => `/codex/${slug}/`;

/** Codex: entries grouped by category on the left, the open entry on the right. */
const CodexScreen: FC<CodexScreenProps> = ({ index, newSlugs, entry }) => {
  const router = useRouter();

  const groups = useMemo(() => {
    const map = new Map<string, CodexMeta[]>();
    for (const e of index) map.set(e.category, [...(map.get(e.category) ?? []), e]);
    return Array.from(map, ([name, entries]) => ({ name, entries }));
  }, [index]);

  // Flat order as listed, for arrow-key navigation.
  const flat = useMemo(() => groups.flatMap((g) => g.entries), [groups]);
  const current = entry ? flat.findIndex((e) => e.slug === entry.slug) : -1;

  const go = useCallback(
    (i: number) => router.push(entryHref(flat[i].slug), undefined, { scroll: false }),
    [router, flat]
  );
  useListKeys(flat.length, current, go);

  const prompts: Prompt[] = entry
    ? [{ key: 'ESC', label: 'Back', href: '/codex/' }]
    : flat.length
      ? [{ key: 'ENTER', label: 'Read latest', href: entryHref(index[0].slug) }]
      : [];

  return (
    <>
      <Plate crumb="Portfolio / Codex" title="Codex" />

      <div className={`codex${entry ? ' has-entry' : ''}`}>
        <nav className="codex-list" aria-label="Codex entries">
          {groups.map((g) => (
            <section key={g.name} className="codex-group">
              <h2 className="codex-group-head">
                <D>{g.name}</D>
              </h2>
              <ul>
                {g.entries.map((e) => {
                  const isOpen = entry?.slug === e.slug;
                  return (
                    <li key={e.slug}>
                      <Link
                        href={entryHref(e.slug)}
                        scroll={false}
                        className={`row${isOpen ? ' is-selected' : ''}`}
                        aria-current={isOpen ? 'page' : undefined}
                      >
                        <span className="row-text">
                          <span className="row-name"><D>{e.title}</D></span>
                          <span className="row-sub">{formatDate(e.date)}</span>
                        </span>
                        {newSlugs.includes(e.slug) && <span className="codex-new">!</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </nav>

        <article className="frame codex-entry" key={entry?.slug ?? 'codex-home'}>
          {entry ? (
            <>
              <h2 className="frame-head">
                <D>{entry.title}</D>
              </h2>
              <p className="codex-info">
                <span>{entry.category}</span>
                <span>{formatDate(entry.date)}</span>
                <span>{entry.readMinutes} min read</span>
              </p>
              <p className="codex-summary">{entry.summary}</p>
              {entry.image && (
                <div className="inset codex-image">
                  <Image src={entry.image} alt="" fill sizes="(max-width: 900px) 100vw, 60vw" style={{ objectFit: 'cover' }} />
                </div>
              )}
              <div className="prose" dangerouslySetInnerHTML={{ __html: entry.html }} />
            </>
          ) : (
            <>
              <h2 className="frame-head">
                <D>Entries</D>
              </h2>
              <p className="codex-summary">
                Build logs, debugging stories and notes from the things I make. Choose an entry
                from the list, or use the arrow keys.
              </p>
              <ul className="codex-cards">
                {index.map((e) => (
                  <li key={e.slug}>
                    <Link href={entryHref(e.slug)} scroll={false} className="codex-card">
                      <span className="codex-card-head"><D>{e.category}</D></span>
                      <span className="codex-card-title"><D>{e.title}</D></span>
                      <span className="codex-card-summary">{e.summary}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </article>
      </div>

      <PromptBar prompts={prompts} />
    </>
  );
};

export default CodexScreen;
