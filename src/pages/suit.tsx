import { Cpu, CircuitBoard, Activity, Network, Code, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { D } from '@/components/menu/DoomText';
import Hex from '@/components/menu/Hex';
import PageMeta from '@/components/menu/PageMeta';
import Plate from '@/components/menu/Plate';
import { useHashSelect } from '@/components/menu/useHashSelect';
import { useListKeys } from '@/components/menu/useListKeys';
import { resolveRef } from '@/data/refs';
import { suit, type SuitIcon } from '@/data/suit';
import type { MenuPage } from './_app';

const icons: Record<SuitIcon, LucideIcon> = {
  firmware: Cpu,
  hardware: CircuitBoard,
  control: Activity,
  systems: Network,
  software: Code,
};

const SLUGS = suit.map((t) => t.slug);
const TOTAL = suit.reduce((n, t) => n + t.upgrades.length, 0);

const Suit: MenuPage = () => {
  const [selected, select] = useHashSelect(SLUGS);
  const tree = suit[selected];
  useListKeys(suit.length, selected, select, { numberKeys: true });

  return (
    <>
      <PageMeta
        title="Suit"
        description="Skills of Yuvraj Cheema, grouped into firmware, hardware, control, systems and software, each linked to where it was used."
        path="/suit/"
      />

      <Plate crumb="Portfolio / Suit" title="Suit" />

      <div className="arsenal suit">
        <nav className="arsenal-list" aria-label="Skill groups">
          <ul role="tablist" aria-orientation="vertical">
            {suit.map((t, i) => {
              const Icon = icons[t.icon];
              return (
                <li key={t.slug}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={i === selected}
                    aria-controls="suit-detail"
                    className={`row${i === selected ? ' is-selected' : ''}`}
                    onClick={() => select(i)}
                  >
                    <span className="row-key" aria-hidden="true">{i + 1}</span>
                    <Icon size={22} aria-hidden="true" />
                    <span className="row-text">
                      <span className="row-name"><D>{t.name}</D></span>
                      <span className="row-sub">{t.upgrades.length} upgrades</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="suit-total">
            <span>Upgrades installed</span>
            <b>{TOTAL}</b>
          </p>
        </nav>

        <article id="suit-detail" role="tabpanel" className="frame" key={tree.slug}>
          <h2 className="frame-head"><D>{tree.name}</D></h2>
          <p className="arsenal-desc suit-summary">{tree.summary}</p>

          <ol className="suit-tree">
            {tree.upgrades.map((u, i) => (
              <li className="mod" key={u.name}>
                <Hex size="sm" tone="orange">
                  <span className="mod-num">{i + 1}</span>
                </Hex>
                <div className="mod-panel">
                  <h3 className="mod-name"><D>{u.name}</D></h3>
                  <div className="mod-detail suit-used">
                    <span className="suit-used-label">Used in</span>
                    <ul className="tags">
                      {u.used.map((id) => {
                        const ref = resolveRef(id);
                        return (
                          <li key={id}>
                            <Link className="tag tag-link" href={ref.href}>{ref.label}</Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </>
  );
};

Suit.menu = { tab: 'suit' };

export default Suit;
