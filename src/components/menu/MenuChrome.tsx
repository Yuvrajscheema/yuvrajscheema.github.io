import { Crosshair, Diamond, Trophy } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, ReactNode, useEffect } from 'react';
import { arsenal } from '@/data/arsenal';
import { challenges } from '@/data/challenges';
import { runes } from '@/data/runes';
import { D } from './DoomText';

export type MenuTab = 'profile' | 'arsenal' | 'suit' | 'runes' | 'codex' | 'challenges';

/** Set as a static `menu` property on a page component to render it inside the menu. */
export interface MenuConfig {
  tab: MenuTab;
}

export const MENU_TABS: { id: MenuTab; label: string; href: string }[] = [
  { id: 'profile', label: 'Profile', href: '/' },
  { id: 'arsenal', label: 'Arsenal', href: '/arsenal/' },
  { id: 'suit', label: 'Suit', href: '/suit/' },
  { id: 'runes', label: 'Runes', href: '/runes/' },
  { id: 'codex', label: 'Codex', href: '/codex/' },
  { id: 'challenges', label: 'Challenges', href: '/challenges/' },
];

/** True when a key press should be left alone (typing, or a modifier shortcut). */
export const ignoreKey = (e: KeyboardEvent) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return true;
  const el = e.target as HTMLElement | null;
  return !!el && (el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName));
};

const cleared = challenges.filter((c) => typeof c.progress === 'number' && c.progress >= c.target).length;

const COUNTERS = [
  { icon: Crosshair, value: arsenal.length, label: 'Projects' },
  { icon: Diamond, value: runes.length, label: 'Runes' },
  { icon: Trophy, value: cleared, label: 'Challenges cleared' },
];

/**
 * The pause-menu frame around every page (mounted once in _app.tsx, so it
 * stays put between tabs): the tab bar, cycled with Q / E, and the counters.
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
      <header className="menu-bar">
        <div className="menu-bar-band">
          <nav className="tabs" aria-label="Main navigation">
            <kbd className="tab-key" aria-hidden="true">Q</kbd>
            <ul>
              {MENU_TABS.map((tab) => {
                const isActive = tab.id === config.tab;
                return (
                  <li key={tab.id}>
                    <Link
                      href={tab.href}
                      className={`tab${isActive ? ' is-active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                      // A mouse click would leave focus on this link, and Enter
                      // would then re-open the tab instead of reaching the
                      // page's prompts. Keyboard (Tab + Enter) keeps focus.
                      onClick={(e) => {
                        if (e.detail > 0) e.currentTarget.blur();
                      }}
                    >
                      <D>{tab.label}</D>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <kbd className="tab-key" aria-hidden="true">E</kbd>
          </nav>

          <ul className="counters">
            {COUNTERS.map(({ icon: Icon, value, label }) => (
              <li key={label} className="counter-item" title={label}>
                <Icon size={22} aria-hidden="true" />
                <span className="visually-hidden">{label}: </span>
                {value}
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* key: replays the short open animation when the tab changes */}
      <main key={config.tab} className="menu-main">
        {children}
      </main>
    </div>
  );
};

export default MenuChrome;
