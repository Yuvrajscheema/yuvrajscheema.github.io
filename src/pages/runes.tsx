import { Activity, CircuitBoard, Gauge, Ghost, Medal, Plane, Radar, Timer, Trophy, Users, Wrench, type LucideIcon } from 'lucide-react';
import Image from 'next/image';
import { D } from '@/components/menu/DoomText';
import PageMeta from '@/components/menu/PageMeta';
import PromptBar from '@/components/menu/PromptBar';
import { useHashSelect } from '@/components/menu/useHashSelect';
import { useListKeys } from '@/components/menu/useListKeys';
import { resolveRef } from '@/data/refs';
import { runes, type Rune, type RuneIcon } from '@/data/runes';
import type { MenuPage } from './_app';

const icons: Record<RuneIcon, LucideIcon> = {
  trophy: Trophy,
  radar: Radar,
  drone: Plane,
  medal: Medal,
  team: Users,
  gauge: Gauge,
  probe: Activity,
  wrench: Wrench,
  ghost: Ghost,
  timer: Timer,
  board: CircuitBoard,
};

const SLUGS = runes.map((r) => r.slug);
const EQUIPPED = runes.filter((r) => r.equipped);
/** Slot number (1–3) of an equipped rune, else 0. */
const slotOf = (r: Rune) => EQUIPPED.indexOf(r) + 1;

const Runes: MenuPage = () => {
  const [selected, select] = useHashSelect(SLUGS);
  const rune = runes[selected];
  const Icon = icons[rune.icon];
  const source = resolveRef(rune.source);
  useListKeys(runes.length, selected, select);

  // Icon-only tiles, as in the game; the name is in the preview and the label.
  const tile = (r: Rune, where: string) => {
    const i = runes.indexOf(r);
    const slot = slotOf(r);
    const TileIcon = icons[r.icon];
    return (
      <li key={where + r.slug}>
        <button
          type="button"
          className={`rune-tile${slot ? ' is-equipped' : ''}${i === selected ? ' is-selected' : ''}`}
          aria-pressed={i === selected}
          aria-label={`${r.name}${slot ? `, equipped in slot ${slot}` : ''}`}
          title={r.name}
          onClick={() => {
            select(i);
            // On phones the preview sits below the tiles: bring it into view.
            if (window.matchMedia('(max-width: 900px)').matches) {
              const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
              requestAnimationFrame(() =>
                document.getElementById('rune-preview')?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' })
              );
            }
          }}
        >
          <TileIcon size={40} strokeWidth={1.6} aria-hidden="true" />
          {slot > 0 && <span className="rune-slot" aria-hidden="true">{slot}</span>}
        </button>
      </li>
    );
  };

  return (
    <>
      <PageMeta
        title="Runes"
        description="Achievements of Yuvraj Cheema: competition wins, a flight stack port, a reverse-engineered radar and more."
        path="/runes/"
      />
      <h1 className="visually-hidden">Runes</h1>

      <div className="runes">
        <nav className="runes-board" aria-label="Achievements">
          <h2 className="strip-head"><D>Equipped</D></h2>
          <ul className="rune-tiles">{EQUIPPED.map((r) => tile(r, 'eq-'))}</ul>

          <h2 className="strip-head"><D>Catalog</D></h2>
          <ul className="rune-tiles">{runes.map((r) => tile(r, 'cat-'))}</ul>
        </nav>

        <article id="rune-preview" className="rune-preview" key={rune.slug} aria-live="polite">
          <h2 className="rune-title"><D>{rune.name}</D></h2>
          <div className="rune-screen">
            <div className="rune-picture">
              {source.image ? (
                <Image src={source.image} alt="" fill sizes="(max-width: 900px) 100vw, 55vw" style={{ objectFit: 'cover' }} />
              ) : (
                <Icon size={120} strokeWidth={1.25} aria-hidden="true" />
              )}
            </div>
            <div className="rune-text">
              <p>{rune.description}</p>
              <p className="rune-trial">
                <b>Rune trial</b> {rune.trial}
              </p>
              <p className="rune-meta">
                Earned {rune.earned}
                {slotOf(rune) > 0 && <> &nbsp;/&nbsp; Equipped in slot {slotOf(rune)}</>}
              </p>
            </div>
          </div>
        </article>
      </div>

      <PromptBar prompts={[{ key: 'ENTER', label: source.label, href: source.href }]} />
    </>
  );
};

Runes.menu = { tab: 'runes' };

export default Runes;
