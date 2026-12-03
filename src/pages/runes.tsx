import { Activity, Gauge, Medal, Plane, Radar, Trophy, Users, Wrench, type LucideIcon } from 'lucide-react';
import { D } from '@/components/menu/DoomText';
import PageMeta from '@/components/menu/PageMeta';
import Plate from '@/components/menu/Plate';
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
};

// Equipped runes first, so list order matches what is on screen.
const ORDER: Rune[] = [...runes.filter((r) => r.equipped), ...runes.filter((r) => !r.equipped)];
const SLUGS = ORDER.map((r) => r.slug);
const EQUIPPED = ORDER.filter((r) => r.equipped);
const COLLECTED = ORDER.filter((r) => !r.equipped);

const Runes: MenuPage = () => {
  const [selected, select] = useHashSelect(SLUGS);
  const rune = ORDER[selected];
  const Icon = icons[rune.icon];
  const source = resolveRef(rune.source);
  useListKeys(ORDER.length, selected, select);

  const tile = (r: Rune, big = false) => {
    const i = ORDER.indexOf(r);
    const RIcon = icons[r.icon];
    return (
      <li key={r.slug}>
        <button
          type="button"
          role="tab"
          aria-selected={i === selected}
          aria-controls="rune-detail"
          className={`rune${big ? ' rune-equipped' : ''}${i === selected ? ' is-selected' : ''}`}
          onClick={() => select(i)}
        >
          <span className="rune-gem" aria-hidden="true">
            <RIcon size={big ? 34 : 26} strokeWidth={1.75} />
          </span>
          <span className="rune-name"><D>{r.name}</D></span>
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

      <Plate crumb="Portfolio / Runes" title="Runes" />

      <div className="runes">
        <nav className="frame runes-board" aria-label="Achievements">
          <h2 className="frame-head"><D>Equipped</D></h2>
          <ul className="rune-slots" role="tablist">
            {EQUIPPED.map((r) => tile(r, true))}
          </ul>

          <h2 className="frame-sub"><D>Collected</D></h2>
          <ul className="rune-grid" role="tablist">
            {COLLECTED.map((r) => tile(r))}
          </ul>
        </nav>

        <article id="rune-detail" role="tabpanel" className="frame" key={rune.slug}>
          <h2 className="frame-head"><D>{rune.name}</D></h2>
          <p className="arsenal-info">
            <span>Earned {rune.earned}</span>
            <span className={rune.equipped ? 'status-ok' : undefined}>{rune.equipped ? 'Equipped' : 'Collected'}</span>
          </p>

          <div className="rune-feature">
            <span className="rune-gem rune-gem-xl" aria-hidden="true">
              <Icon size={64} strokeWidth={1.5} />
            </span>
            <p className="rune-desc">{rune.description}</p>
          </div>

          <div className="mod mod-mastery rune-trial">
            <div className="mod-panel">
              <h3 className="mod-name"><D>Rune trial</D></h3>
              <p className="mod-detail">{rune.trial}</p>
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
