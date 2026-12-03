import {
  BookOpen, Bike, Briefcase, Check, CircuitBoard, Crosshair, GitMerge, GraduationCap, Lock, Plane, Trophy, Wind,
  type LucideIcon,
} from 'lucide-react';
import type { GetStaticProps } from 'next';
import { useState } from 'react';
import { D } from '@/components/menu/DoomText';
import Hex from '@/components/menu/Hex';
import PageMeta from '@/components/menu/PageMeta';
import Plate from '@/components/menu/Plate';
import { useSubtabKeys } from '@/components/menu/useListKeys';
import { challenges, challengeTiers, type ChallengeIcon, type ChallengeTier } from '@/data/challenges';
import { getCodexIndex } from '@/lib/codex';
import type { MenuPage } from './_app';

const icons: Record<ChallengeIcon, LucideIcon> = {
  motor: Wind,
  drone: Plane,
  bike: Bike,
  book: BookOpen,
  board: CircuitBoard,
  grad: GraduationCap,
  git: GitMerge,
  trophy: Trophy,
  plane: Plane,
  briefcase: Briefcase,
};

type Filter = 'all' | ChallengeTier;
const FILTERS: { id: Filter; name: string }[] = [
  { id: 'all', name: 'All' },
  ...challengeTiers.map((t) => ({ id: t.id, name: t.name })),
];

const Challenges: MenuPage<{ codexCount: number }> = ({ codexCount }) => {
  const [filterIndex, setFilterIndex] = useState(0);
  useSubtabKeys(FILTERS.length, filterIndex, setFilterIndex);
  const filter = FILTERS[filterIndex].id;

  const resolved = challenges.map((c) => {
    const progress = Math.min(c.progress === 'codex' ? codexCount : c.progress, c.target);
    return { ...c, progress, done: progress >= c.target };
  });
  const cleared = resolved.filter((c) => c.done).length;
  const shown = resolved.filter((c) => filter === 'all' || c.tier === filter);

  return (
    <>
      <PageMeta
        title="Challenges"
        description="Goals Yuvraj Cheema is working toward, from flying a from-scratch racing drone to longer engineering milestones."
        path="/challenges/"
      />

      <Plate title="Challenges">
        <div className="subtabs" role="tablist" aria-label="Filter challenges">
          <kbd className="tab-key" aria-hidden="true">A</kbd>
          {FILTERS.map((f, i) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={i === filterIndex}
              className={`tab${i === filterIndex ? ' is-active' : ''}`}
              onClick={() => setFilterIndex(i)}
            >
              <D>{f.name}</D>
            </button>
          ))}
          <kbd className="tab-key" aria-hidden="true">D</kbd>
        </div>
      </Plate>

      <div className="challenges">
        <ul className="cards">
          {shown.map((c) => {
            const Art = icons[c.icon];
            const pct = Math.round((c.progress / c.target) * 100);
            return (
              <li key={c.title} className={`card${c.done ? ' is-done' : ''}`}>
                {c.done ? (
                  <>
                    <div className="card-done-hex">
                      <Hex tone="orange">
                        <Art size={26} strokeWidth={1.75} />
                      </Hex>
                    </div>
                    <p className="card-kind"><D>{c.tier === 'mastery' ? 'Mastery challenge' : 'Challenge'}</D></p>
                    <h2 className="card-title"><D>{c.title}</D></h2>
                    <p className="card-desc">{c.description}</p>
                    <p className="card-reward">{c.reward}</p>
                    <span className="card-token" aria-hidden="true">
                      <Check size={26} strokeWidth={3} />
                    </span>
                    <div className="card-banner"><D>Completed</D></div>
                  </>
                ) : (
                  <>
                    <div className="card-badge">
                      <Hex>{c.progress === 0 ? <Lock size={20} /> : <Crosshair size={22} />}</Hex>
                    </div>
                    <div className="card-art" aria-hidden="true">
                      <Art size={64} strokeWidth={1.75} />
                    </div>
                    <h2 className="card-title"><D>{c.title}</D></h2>
                    <p className="card-desc">{c.description}</p>
                    <p className="card-reward">{c.reward}</p>
                    <div className="card-progress">
                      <p className="progress-count">
                        <b>{c.progress}</b>/{c.target}
                      </p>
                      <div
                        className="progress-bar"
                        role="progressbar"
                        aria-valuenow={c.progress}
                        aria-valuemin={0}
                        aria-valuemax={c.target}
                        aria-label={`${c.title} progress`}
                      >
                        <span style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  </>
                )}
              </li>
            );
          })}
        </ul>

        <aside className="challenges-total" aria-label="Overall progress">
          <div className="chevrons" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="total-box">
            <h2 className="total-head"><D>Cleared</D></h2>
            <Trophy size={56} strokeWidth={1.5} className="total-icon" aria-hidden="true" />
            <p className="total-count">
              <b>{cleared}</b>/{resolved.length}
            </p>
          </div>
        </aside>
      </div>
    </>
  );
};

Challenges.menu = { tab: 'challenges' };

export const getStaticProps: GetStaticProps<{ codexCount: number }> = async () => ({
  props: { codexCount: getCodexIndex().length },
});

export default Challenges;
