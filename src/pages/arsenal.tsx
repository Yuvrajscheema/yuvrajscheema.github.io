import { Award } from 'lucide-react';
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { D } from '@/components/menu/DoomText';
import Hex from '@/components/menu/Hex';
import { arsenalIcons } from '@/components/menu/icons';
import PageMeta from '@/components/menu/PageMeta';
import Plate from '@/components/menu/Plate';
import PromptBar, { type Prompt } from '@/components/menu/PromptBar';
import { useListKeys } from '@/components/menu/useListKeys';
import { arsenal, type ArsenalEntry } from '@/data/arsenal';
import type { MenuPage } from './_app';

function promptsFor(item: ArsenalEntry): Prompt[] {
  const p: Prompt[] = [];
  if (item.pagePath) p.push({ key: 'ENTER', label: 'Inspect', href: item.pagePath });
  if (item.source) p.push({ key: 'C', label: 'Source code', href: item.source, external: true });
  if (item.external) p.push({ key: 'V', label: item.external.label, href: item.external.href, external: true });
  return p;
}

const Arsenal: MenuPage = () => {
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

  useListKeys(arsenal.length, selected, select, { numberKeys: true });

  return (
    <>
      <PageMeta
        title="Arsenal"
        description="Projects by Yuvraj Cheema: an autonomous rescue robot, an ArduPilot port for the Crazyflie, a from-scratch racing drone ESC, and more."
        path="/arsenal/"
        image="/projects/robot.webp"
      />

      <Plate crumb="Portfolio / Arsenal" title="Arsenal" />

      <div className="arsenal">
        <nav className="arsenal-list" aria-label="Projects">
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
                    className={`row${i === selected ? ' is-selected' : ''}`}
                    onClick={() => select(i)}
                  >
                    <span className="row-key" aria-hidden="true">{i + 1}</span>
                    <ItemIcon size={22} aria-hidden="true" />
                    <span className="row-text">
                      <span className="row-name"><D>{a.name}</D></span>
                      <span className="row-sub">{a.type}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <article id="arsenal-detail" role="tabpanel" className="frame arsenal-detail" key={item.slug}>
          <h2 className="frame-head">
            <D>{item.name}</D>
          </h2>

          <p className="arsenal-info">
            <span>{item.type}</span>
            <span>{item.year}</span>
            <span className={item.status === 'Operational' ? 'status-ok' : 'status-wip'}>{item.status}</span>
          </p>

          <div className="inset arsenal-stage">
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
                <Icon size={110} strokeWidth={1.25} />
              </div>
            )}
          </div>

          <p className="arsenal-desc">{item.description}</p>

          {item.mods && (
            <>
              <h3 className="frame-sub"><D>Mods</D></h3>
              <ul className="mods">
                {item.mods.map((m, i) => (
                  <li className="mod" key={m.name}>
                    <Hex size="sm">
                      <span className="mod-num">{i + 1}</span>
                    </Hex>
                    <div className="mod-panel">
                      <h4 className="mod-name"><D>{m.name}</D></h4>
                      <p className="mod-detail">{m.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}

          {item.mastery && (
            <div className="mod mod-mastery">
              <Hex size="sm" tone="orange">
                <Award size={20} />
              </Hex>
              <div className="mod-panel">
                <h4 className="mod-name"><D>Mastery</D></h4>
                <p className="mod-detail">{item.mastery}</p>
              </div>
            </div>
          )}

          <h3 className="frame-sub"><D>Loadout</D></h3>
          <ul className="tags">
            {item.tech.map((t) => (
              <li key={t} className="tag">{t}</li>
            ))}
          </ul>
        </article>
      </div>

      <PromptBar prompts={promptsFor(item)} />
    </>
  );
};

Arsenal.menu = { tab: 'arsenal' };

export default Arsenal;
