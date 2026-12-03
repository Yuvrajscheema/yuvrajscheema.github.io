import { Check, Gift, Lock } from 'lucide-react';
import type { GetStaticProps } from 'next';
import { useState } from 'react';
import PageMeta from '@/components/menu/PageMeta';
import { challenges, challengeTiers, type ChallengeTier } from '@/data/challenges';
import { getCodexIndex } from '@/lib/codex';
import type { MenuPage } from './_app';

interface Props {
  codexCount: number;
}

type Filter = 'all' | ChallengeTier;

const Challenges: MenuPage<Props> = ({ codexCount }) => {
  const [filter, setFilter] = useState<Filter>('all');

  const resolved = challenges.map((c) => {
    const progress = Math.min(c.progress === 'codex' ? codexCount : c.progress, c.target);
    return { ...c, progress, done: progress >= c.target };
  });
  const doneCount = resolved.filter((c) => c.done).length;
  const pct = Math.round((doneCount / resolved.length) * 100);

  const tiers = challengeTiers.filter((t) => filter === 'all' || t.id === filter);

  return (
    <>
      <PageMeta
        title="Challenges"
        description="Goals Yuvraj Cheema is working toward: from flying a from-scratch drone to long-term engineering milestones."
        path="/challenges/"
      />

      <div className="challenges">
        <header className="challenges-head panel">
          <div>
            <h1 className="panel-title">Challenges</h1>
            <p className="challenges-intro">
              Goals I&apos;m working toward, tracked like in-game challenges.
            </p>
          </div>
          <div className="challenges-total">
            <span className="challenges-total-num">
              {doneCount}<small>/{resolved.length}</small>
            </span>
            <span className="eyebrow">Complete · {pct}%</span>
            <div className="bar bar-lg" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Overall completion">
              <span className="bar-fill bar-fill-grow" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </header>

        <div className="segmented" role="tablist" aria-label="Filter challenges">
          {(['all', ...challengeTiers.map((t) => t.id)] as Filter[]).map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              className={`segmented-btn${filter === f ? ' is-active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'All' : challengeTiers.find((t) => t.id === f)!.name}
            </button>
          ))}
        </div>

        {tiers.map((tier) => {
          const rows = resolved.filter((c) => c.tier === tier.id);
          return (
            <section className="challenge-tier" key={tier.id} aria-labelledby={`tier-${tier.id}`}>
              <h2 className="section-label" id={`tier-${tier.id}`}>
                {tier.name}
                <span className="panel-count">
                  {rows.filter((r) => r.done).length}/{rows.length}
                </span>
              </h2>
              <p className="challenge-tier-blurb">{tier.blurb}</p>
              <ul className="challenge-list">
                {rows.map((c) => {
                  const rowPct = Math.round((c.progress / c.target) * 100);
                  return (
                    <li
                      key={c.title}
                      className={`challenge${c.done ? ' is-done' : ''}${tier.id === 'mastery' ? ' is-mastery' : ''}`}
                    >
                      <div className="challenge-badge" aria-hidden="true">
                        {c.done ? <Check size={26} strokeWidth={3} /> : c.progress === 0 ? <Lock size={20} /> : `${rowPct}%`}
                      </div>
                      <div className="challenge-body">
                        <h3 className="challenge-title">{c.title}</h3>
                        <p className="challenge-desc">{c.description}</p>
                        <div className="challenge-progress">
                          <div className="bar" role="progressbar" aria-valuenow={c.progress} aria-valuemin={0} aria-valuemax={c.target} aria-label={`${c.title} progress`}>
                            <span className="bar-fill" style={{ width: `${rowPct}%` }} />
                          </div>
                          <span className="challenge-count">
                            {c.progress}/{c.target}
                          </span>
                        </div>
                      </div>
                      <div className="challenge-reward">
                        <span className="eyebrow">
                          <Gift size={12} aria-hidden="true" /> {c.done ? `Earned${c.completed ? ` · ${c.completed}` : ''}` : 'Reward'}
                        </span>
                        <span>{c.reward}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
};

Challenges.menu = { tab: 'challenges' };

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: { codexCount: getCodexIndex().length },
});

export default Challenges;
