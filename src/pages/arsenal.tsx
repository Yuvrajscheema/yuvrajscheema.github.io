import { Award } from 'lucide-react';
import Image from 'next/image';
import { D } from '@/components/menu/DoomText';
import { arsenalIcons } from '@/components/menu/icons';
import PageMeta from '@/components/menu/PageMeta';
import PromptBar, { type Prompt } from '@/components/menu/PromptBar';
import { useHashSelect } from '@/components/menu/useHashSelect';
import { useListKeys, useSubtabKeys } from '@/components/menu/useListKeys';
import { arsenal, type ArsenalEntry } from '@/data/arsenal';
import type { MenuPage } from './_app';

function promptsFor(item: ArsenalEntry): Prompt[] {
  const p: Prompt[] = [];
  if (item.pagePath) p.push({ key: 'ENTER', label: 'Inspect', href: item.pagePath });
  if (item.source) p.push({ key: 'C', label: 'Source code', href: item.source, external: true });
  if (item.external) p.push({ key: 'V', label: item.external.label, href: item.external.href, external: true });
  return p;
}

const SLUGS = arsenal.map((a) => a.slug);

const Arsenal: MenuPage = () => {
  const [selected, select] = useHashSelect(SLUGS);
  const item = arsenal[selected];
  const Icon = arsenalIcons[item.icon];

  useListKeys(arsenal.length, selected, select, { numberKeys: true });
  useSubtabKeys(arsenal.length, selected, select);

  return (
    <>
      <PageMeta
        title="Arsenal"
        description="Projects by Yuvraj Cheema: an autonomous rescue robot, an ArduPilot port for the Crazyflie, a from-scratch racing drone ESC, and more."
        path="/arsenal/"
        image="/projects/robot.webp"
      />
      <h1 className="visually-hidden">Arsenal</h1>

      {/* Weapon-select strip: one tile per project, pips = mods. */}
      <nav className="loadout" aria-label="Projects">
        <kbd className="tab-key" aria-hidden="true">A</kbd>
        <ul role="tablist">
          {arsenal.map((a, i) => {
            const TileIcon = arsenalIcons[a.icon];
            return (
              <li key={a.slug}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={i === selected}
                  aria-controls="arsenal-detail"
                  aria-label={`${i + 1}. ${a.name}`}
                  title={a.name}
                  className={`slot${i === selected ? ' is-selected' : ''}`}
                  onClick={() => select(i)}
                >
                  <span className="slot-tile">
                    <TileIcon size={34} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="slot-pips" aria-hidden="true">
                    {Array.from({ length: Math.max(a.mods?.length ?? 0, 1) }, (_, k) => (
                      <span key={k} className={a.mods?.length ? 'is-on' : undefined} />
                    ))}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <kbd className="tab-key" aria-hidden="true">D</kbd>
      </nav>

      <div className="arsenal" id="arsenal-detail" role="tabpanel" key={item.slug}>
        <div className="arsenal-main">
          <h2 className="plate plate-sm"><D>{item.name}</D></h2>

          <div className="arsenal-facts">
            <div>
              <h3>Class</h3>
              <p className="arsenal-class">
                <Icon size={20} aria-hidden="true" /> {item.type}
              </p>
              <p className={item.status === 'Operational' ? 'status-ok' : 'status-wip'}>{item.status}</p>
            </div>
            <div>
              <h3>Briefing</h3>
              <p>{item.description}</p>
            </div>
          </div>

          {item.mods && (
            <>
              <h3 className="strip-head mods-head">
                <D>Mods</D>
                <span className="chevrons-sm" aria-hidden="true"><span /><span /><span /></span>
              </h3>
              <ul className="mod-cards">
                {item.mods.map((m, i) => (
                  <li key={m.name} className="mod-card" tabIndex={0}>
                    <span className="mod-card-hex" aria-hidden="true">{i + 1}</span>
                    <div className="mod-card-body">
                      <h4 className="mod-card-name"><D>{m.name}</D></h4>
                      <p className="mod-card-detail">{m.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <div className="arsenal-side">
          <figure className="preview">
            <figcaption className="preview-tab"><D>Preview</D></figcaption>
            <div className="preview-screen">
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                  priority={selected === 0}
                />
              ) : (
                <Icon size={110} strokeWidth={1.2} aria-hidden="true" />
              )}
            </div>
          </figure>

          <dl className="side-notes">
            <div>
              <dt className="side-head"><D>Loadout</D></dt>
              <dd>{item.tech.join(', ')}</dd>
            </div>
            <div>
              <dt className="side-head"><D>Year</D></dt>
              <dd>{item.year}</dd>
            </div>
            {item.mastery && (
              <div>
                <dt className="side-head side-head-mastery">
                  <Award size={16} aria-hidden="true" /> <D>Mastery</D>
                </dt>
                <dd>{item.mastery}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      <PromptBar prompts={promptsFor(item)} />
    </>
  );
};

Arsenal.menu = { tab: 'arsenal' };

export default Arsenal;
