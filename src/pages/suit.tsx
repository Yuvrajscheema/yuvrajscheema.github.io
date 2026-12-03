import { Activity, Briefcase, CircuitBoard, Code, Cpu, Crosshair, Network, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import CrystalWheel from '@/components/menu/CrystalWheel';
import { D } from '@/components/menu/DoomText';
import Hex from '@/components/menu/Hex';
import { arsenalIcons } from '@/components/menu/icons';
import PageMeta from '@/components/menu/PageMeta';
import { useHashSelect } from '@/components/menu/useHashSelect';
import { useListKeys, useSubtabKeys } from '@/components/menu/useListKeys';
import { arsenal } from '@/data/arsenal';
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
const isProject = (id: string) => arsenal.some((a) => a.slug === id);
/** The card's picture: the first project it was used in, else a briefcase (a job). */
const iconFor = (used: string[]): LucideIcon => {
  const project = arsenal.find((a) => used.includes(a.slug));
  return project ? arsenalIcons[project.icon] : Briefcase;
};

/** Segmented bar, as in the crystal routing panel; six segments. */
const Bar = ({ value }: { value: number }) => (
  <span className="routing-bar" aria-hidden="true">
    {Array.from({ length: 6 }, (_, i) => (
      <span key={i} className={i < value ? 'is-on' : undefined} />
    ))}
  </span>
);

const Suit: MenuPage = () => {
  const [selected, select] = useHashSelect(SLUGS);
  const tree = suit[selected];
  const Icon = icons[tree.icon];
  useListKeys(suit.length, selected, select, { numberKeys: true });
  useSubtabKeys(suit.length, selected, select);

  const used = new Set(tree.upgrades.flatMap((u) => u.used));
  const projects = Array.from(used).filter(isProject).length;
  const roles = used.size - projects;
  const stats = [
    { label: 'Skills', value: tree.upgrades.length },
    { label: 'Projects', value: projects },
    { label: 'Roles', value: roles },
  ];

  return (
    <>
      <PageMeta
        title="Suit"
        description="Skills of Yuvraj Cheema, grouped into firmware, hardware, control, systems and software, each linked to where it was used."
        path="/suit/"
      />
      <h1 className="visually-hidden">Suit</h1>

      <div className="suit" style={{ '--tone': tree.tone } as CSSProperties}>
        <div className="suit-main">
          <div className="subtabs suit-tabs" role="tablist" aria-label="Skill groups">
            <kbd className="tab-key" aria-hidden="true">A</kbd>
            {suit.map((t, i) => (
              <button
                key={t.slug}
                type="button"
                role="tab"
                aria-selected={i === selected}
                aria-controls="suit-detail"
                className={`tab${i === selected ? ' is-active' : ''}`}
                onClick={() => select(i)}
              >
                <D>{t.name}</D>
              </button>
            ))}
            <kbd className="tab-key" aria-hidden="true">D</kbd>
          </div>

          <section id="suit-detail" role="tabpanel" key={tree.slug} aria-labelledby="routing-title">
            <div className="routing">
              <span className="routing-icon" aria-hidden="true">
                <Icon size={34} strokeWidth={1.75} />
              </span>
              <div className="routing-body">
                <h2 id="routing-title" className="routing-title"><D>{`${tree.name} routing`}</D></h2>
                <dl className="routing-stats">
                  {stats.map((s) => (
                    <div key={s.label}>
                      <dt>{s.label}</dt>
                      <dd>
                        <Bar value={s.value} />
                        <span className="visually-hidden">{s.value}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <ul className="upgrade-cards">
              {tree.upgrades.map((u) => {
                const CardIcon = iconFor(u.used);
                const nProjects = u.used.filter(isProject).length;
                const nRoles = u.used.length - nProjects;
                return (
                  <li key={u.name} className="upgrade-card">
                    <span className="upgrade-icon" aria-hidden="true">
                      <CardIcon size={40} strokeWidth={1.75} />
                    </span>
                    <div className="upgrade-text">
                      <h3 className="upgrade-name"><D>{u.name}</D></h3>
                      <p className="upgrade-used">
                        Used in{' '}
                        {u.used.map((id, k) => {
                          const ref = resolveRef(id);
                          return (
                            <span key={id}>
                              {k > 0 && (k === u.used.length - 1 ? ' and ' : ', ')}
                              <Link href={ref.href}>{ref.label}</Link>
                            </span>
                          );
                        })}
                        .
                      </p>
                    </div>
                    <span className="upgrade-boxes" aria-hidden="true">
                      <span className={nProjects ? undefined : 'is-off'} title={`${nProjects} projects`}>
                        <Crosshair size={18} /> {nProjects}
                      </span>
                      <span className={nRoles ? undefined : 'is-off'} title={`${nRoles} roles`}>
                        <Briefcase size={18} /> {nRoles}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        <aside className="suit-wheel" aria-label={`${tree.name}: ${tree.summary}`}>
          <CrystalWheel trees={suit} selected={selected} onSelect={select}>
            <Hex size="sm">
              <Icon size={20} />
            </Hex>
            <p className="wheel-name"><D>{tree.name}</D></p>
            <p className="wheel-summary">{tree.summary}</p>
          </CrystalWheel>
        </aside>
      </div>
    </>
  );
};

Suit.menu = { tab: 'suit' };

export default Suit;
