import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, useCallback, useMemo, useState } from 'react';
import type { CodexEntry, CodexMeta } from '@/lib/codexTypes';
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
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });

const entryHref = (slug: string) => `/codex/${slug}/`;

/** Two-pane Codex: categories of entries on the left, the open entry on the right. */
const CodexScreen: FC<CodexScreenProps> = ({ index, newSlugs, entry }) => {
  const router = useRouter();

  // Group by category, keeping the newest-first order inside each group.
  const groups = useMemo(() => {
    const map = new Map<string, CodexMeta[]>();
    for (const e of index) map.set(e.category, [...(map.get(e.category) ?? []), e]);
    return Array.from(map, ([name, entries]) => ({ name, entries }));
  }, [index]);

  // Flat order as listed, for arrow-key navigation.
  const flat = useMemo(() => groups.flatMap((g) => g.entries), [groups]);
  const current = entry ? flat.findIndex((e) => e.slug === entry.slug) : -1;

  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const toggle = (name: string) => setCollapsed((c) => ({ ...c, [name]: !c[name] }));

  const go = useCallback(
    (i: number) => router.push(entryHref(flat[i].slug), undefined, { scroll: false }),
    [router, flat]
  );
  // On /codex/ itself nothing is selected (-1): ↓ opens the first entry, ↑ the last.
  useListKeys(flat.length, current, go, { onConfirm: entry ? undefined : () => go(0) });

  return (
    <div className={`codex${entry ? " has-entry" : ""}`}>
      <nav className="codex-list panel" aria-label="Codex entries">
        <h1 className="panel-title">
          Codex
          <span className="panel-count">{index.length} entries</span>
        </h1>
        {groups.map((g) => (
          <div className="codex-group" key={g.name}>
            <button
              type="button"
              className="codex-group-head"
              aria-expanded={!collapsed[g.name]}
              onClick={() => toggle(g.name)}
            >
              <ChevronDown size={16} className="codex-group-chevron" aria-hidden="true" />
              {g.name}
              <span className="codex-group-count">{g.entries.length}</span>
            </button>
            {!collapsed[g.name] && (
              <ul>
                {g.entries.map((e) => {
                  const isOpen = entry?.slug === e.slug;
                  return (
                    <li key={e.slug}>
                      <Link
                        href={entryHref(e.slug)}
                        scroll={false}
                        className={`list-item codex-item${isOpen ? ' is-selected' : ''}`}
                        aria-current={isOpen ? 'page' : undefined}
                      >
                        <span className="list-item-text">
                          <span className="list-item-name">{e.title}</span>
                          <span className="list-item-sub">{formatDate(e.date)}</span>
                        </span>
                        {newSlugs.includes(e.slug) && <span className="tag tag-new">New</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        ))}
      </nav>

      <AnimatePresence mode="wait" initial={false}>
        <motion.article
          key={entry?.slug ?? 'codex-home'}
          className="codex-entry panel"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {entry ? (
            <>
              <p className="eyebrow">
                {entry.category} {'//'} {formatDate(entry.date)} {'//'} {entry.readMinutes} min read
              </p>
              <h2 className="codex-title">{entry.title}</h2>
              <p className="codex-summary">{entry.summary}</p>
              {entry.image && (
                <div className="codex-image">
                  <Image src={entry.image} alt="" fill sizes="(max-width: 900px) 100vw, 60vw" style={{ objectFit: 'cover' }} />
                </div>
              )}
              <div className="prose" dangerouslySetInnerHTML={{ __html: entry.html }} />
              <nav className="codex-pager" aria-label="More entries">
                {current < flat.length - 1 && (
                  <Link href={entryHref(flat[current + 1].slug)} scroll={false} className="btn btn-ghost">
                    <kbd className="menu-key">↓</kbd> {flat[current + 1].title}
                  </Link>
                )}
              </nav>
            </>
          ) : (
            <>
              <p className="eyebrow">Database {'//'} {index.length} entries recovered</p>
              <h2 className="codex-title">Codex</h2>
              <p className="codex-summary">
                Build logs, debugging stories, and field notes from the things I make. Pick an
                entry from the list, or use the arrow keys.
              </p>
              <ul className="codex-latest">
                {index.map((e) => (
                  <li key={e.slug}>
                    <Link href={entryHref(e.slug)} scroll={false} className="codex-card">
                      <span className="eyebrow">{e.category} {'//'} {formatDate(e.date)}</span>
                      <span className="codex-card-title">{e.title}</span>
                      <span className="codex-card-summary">{e.summary}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </motion.article>
      </AnimatePresence>
    </div>
  );
};

export default CodexScreen;
