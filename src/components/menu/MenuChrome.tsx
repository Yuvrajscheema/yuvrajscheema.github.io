import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, ReactNode, useEffect } from 'react';
import { profile } from '@/data/profile';

export type MenuTab = 'profile' | 'arsenal' | 'codex' | 'challenges';

/** Footer key hint: keys shown as keycaps, then a label. */
export type KeyHint = [string[], string];

/** Set as a static `menu` property on a page component to render it inside the menu. */
export interface MenuConfig {
  tab: MenuTab;
  hints?: KeyHint[];
}

export const MENU_TABS: { id: MenuTab; label: string; href: string }[] = [
  { id: 'profile', label: 'Profile', href: '/' },
  { id: 'arsenal', label: 'Arsenal', href: '/arsenal/' },
  { id: 'codex', label: 'Codex', href: '/codex/' },
  { id: 'challenges', label: 'Challenges', href: '/challenges/' },
];

/** True when a key press should be left alone (typing, or a modifier shortcut). */
export const ignoreKey = (e: KeyboardEvent) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return true;
  const el = e.target as HTMLElement | null;
  return !!el && (el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName));
};

/**
 * Full-screen menu chrome around every page (mounted once in _app.tsx so it
 * persists between tabs): tab bar across the top, cycled with Q / E; the dark
 * panel backdrop; and a key-hint footer.
 */
const MenuChrome: FC<{ config: MenuConfig; children: ReactNode }> = ({ config, children }) => {
  const router = useRouter();
  const activeIndex = MENU_TABS.findIndex((t) => t.id === config.tab);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (ignoreKey(e)) return;
      const key = e.key.toLowerCase();
      if (key !== 'q' && key !== 'e') return;
      const step = key === 'q' ? -1 : 1;
      router.push(MENU_TABS[(activeIndex + step + MENU_TABS.length) % MENU_TABS.length].href);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, router]);

  return (
    <div className="menu">
      <div className="menu-backdrop" aria-hidden="true" />

      <header className="menu-bar">
        <Link href="/" className="menu-brand" aria-label="Home">
          <span className="menu-brand-mark">{profile.callsign}</span>
          <span className="menu-brand-name">{profile.name}</span>
        </Link>

        <nav className="menu-tabs" aria-label="Main navigation">
          <kbd className="menu-key menu-tabs-key" aria-hidden="true">Q</kbd>
          <ul>
            {MENU_TABS.map((tab) => {
              const isActive = tab.id === config.tab;
              return (
                <li key={tab.id}>
                  <Link
                    href={tab.href}
                    className={`menu-tab${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {tab.label}
                    {isActive && (
                      <motion.span layoutId="menu-tab-underline" className="menu-tab-underline" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
          <kbd className="menu-key menu-tabs-key" aria-hidden="true">E</kbd>
        </nav>

        <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="menu-resume">
          Resume
        </a>
      </header>

      {/* key: replays the CSS enter animation when the tab changes */}
      <main key={config.tab} className="menu-main">
        {children}
      </main>

      <footer className="menu-footer">
        <div className="menu-footer-links">
          {profile.links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {l.label}
            </a>
          ))}
        </div>
        <div className="menu-footer-hints" aria-hidden="true">
          {(config.hints ?? []).map(([keys, label]) => (
            <span key={label} className="menu-hint">
              {keys.map((k) => (
                <kbd key={k} className="menu-key">{k}</kbd>
              ))}
              {label}
            </span>
          ))}
          <span className="menu-hint">
            <kbd className="menu-key">Q</kbd>
            <kbd className="menu-key">E</kbd>
            Switch tab
          </span>
        </div>
      </footer>
    </div>
  );
};

export default MenuChrome;
