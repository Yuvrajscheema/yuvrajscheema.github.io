import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Award } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useCallback, useEffect, useState } from 'react';
import { arsenalIcons } from '@/components/menu/icons';
import PageMeta from '@/components/menu/PageMeta';
import { useListKeys } from '@/components/menu/useListKeys';
import { arsenal } from '@/data/arsenal';
import type { MenuPage } from './_app';

const Arsenal: MenuPage = () => {
  const router = useRouter();
  const [selected, setSelected] = useState(0);
  const item = arsenal[selected];
  const Icon = arsenalIcons[item.icon];

  // Deep links: /arsenal/#<slug> selects that entry.
  useEffect(() => {
    const fromHash = () => {
      const i = arsenal.findIndex((a) => a.slug === window.location.hash.slice(1));
      if (i >= 0) setSelected(i);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const select = useCallback((i: number) => {
    setSelected(i);
    window.history.replaceState(null, '', `#${arsenal[i].slug}`);
  }, []);

  const open = useCallback(
    (i: number) => {
      const a = arsenal[i];
      if (a.pagePath) router.push(a.pagePath);
      else if (a.source) window.open(a.source, '_blank', 'noopener');
    },
    [router]
  );

  useListKeys(arsenal.length, selected, select, { onConfirm: open, numberKeys: true });

  const operational = arsenal.filter((a) => a.status === 'Operational').length;

  return (
    <>
      <PageMeta
        title="Arsenal"
        description="Projects by Yuvraj Cheema: an autonomous rescue robot, an ArduPilot port for the Crazyflie, a from-scratch racing drone ESC, and more."
        path="/arsenal/"
        image="/projects/robot.webp"
      />

      <div className="arsenal">
        {/* ── Weapon list ───────────────────────────── */}
        <nav className="arsenal-list panel" aria-label="Projects">
          <h1 className="panel-title">
            Arsenal
            <span className="panel-count">
              {operational}/{arsenal.length} operational
            </span>
          </h1>
          <ul role="tablist" aria-orientation="vertical">
            {arsenal.map((a, i) => {
              const ItemIcon = arsenalIcons[a.icon];
              return (
                <li key={a.slug}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={i === selected}
                    aria-controls="arsenal-detail"
                    className={`list-item arsenal-item${i === selected ? ' is-selected' : ''}`}
                    onClick={() => select(i)}
                    onDoubleClick={() => open(i)}
                  >
                    <kbd className="menu-key list-item-slot" aria-hidden="true">{i + 1}</kbd>
                    <ItemIcon className="arsenal-item-icon" size={20} aria-hidden="true" />
                    <span className="list-item-text">
                      <span className="list-item-name">{a.name}</span>
                      <span className="list-item-sub">{a.type}</span>
                    </span>
                    {a.status === 'In development' && <span className="tag tag-warn">WIP</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* ── Selected weapon ───────────────────────── */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={item.slug}
            id="arsenal-detail"
            role="tabpanel"
            className="arsenal-detail"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <header className="arsenal-head">
              <p className="eyebrow">
                Slot {String(selected + 1).padStart(2, '0')} {'//'} {item.type} {'//'} {item.year}
              </p>
              <h2 className="arsenal-name">{item.name}</h2>
              <span className={`tag ${item.status === 'Operational' ? 'tag-ok' : 'tag-warn'}`}>
                {item.status}
              </span>
            </header>

            <div className="arsenal-stage">
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 900px) 100vw, 60vw"
                  style={{ objectFit: 'cover' }}
                  priority={selected === 0}
                />
              ) : (
                <div className="arsenal-schematic" aria-hidden="true">
                  <Icon size={120} strokeWidth={1} />
                  <span>Schematic only</span>
                </div>
              )}
              <span className="arsenal-stage-corner tl" aria-hidden="true" />
              <span className="arsenal-stage-corner br" aria-hidden="true" />
            </div>

            <p className="arsenal-desc">{item.description}</p>

            {item.mods && (
              <section className="arsenal-mods" aria-label="Key subsystems">
                <h3 className="section-label">Mods</h3>
                <div className="arsenal-mods-grid">
                  {item.mods.map((m, i) => (
                    <div className="mod" key={m.name}>
                      <span className="mod-index">Mod {String(i + 1).padStart(2, '0')}</span>
                      <h4 className="mod-name">{m.name}</h4>
                      <p className="mod-detail">{m.detail}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section aria-label="Technologies">
              <h3 className="section-label">Loadout</h3>
              <ul className="chips">
                {item.tech.map((t) => (
                  <li key={t} className="chip">{t}</li>
                ))}
              </ul>
            </section>

            {item.mastery && (
              <section className="mastery" aria-label="Mastery">
                <Award size={22} aria-hidden="true" />
                <div>
                  <span className="mastery-label">Mastery unlocked</span>
                  <span className="mastery-text">{item.mastery}</span>
                </div>
              </section>
            )}

            <div className="arsenal-actions">
              {item.pagePath && (
                <Link href={item.pagePath} className="btn">
                  <kbd className="menu-key">Enter</kbd> Inspect
                </Link>
              )}
              {item.source && (
                <a href={item.source} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  Source <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
              {item.external && (
                <a href={item.external.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  {item.external.label} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </>
  );
};

Arsenal.menu = {
  tab: 'arsenal',
  hints: [
    [['1', '9'], 'Slot'],
    [['↑', '↓'], 'Select'],
    [['Enter'], 'Inspect'],
  ],
};

export default Arsenal;
