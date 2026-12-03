import { FC, ReactNode } from 'react';
import type { SuitTree } from '@/data/suit';

const C = 200; // centre of the 400 × 400 viewBox
const GAP = 2.5; // degrees between arcs

/** Point at radius r and angle a (degrees, 0 = top, clockwise). */
const pt = (r: number, a: number) => {
  const rad = (a * Math.PI) / 180;
  return `${(C + r * Math.sin(rad)).toFixed(2)} ${(C - r * Math.cos(rad)).toFixed(2)}`;
};

const arc = (ri: number, ro: number, a0: number, a1: number) => {
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M ${pt(ro, a0)} A ${ro} ${ro} 0 ${large} 1 ${pt(ro, a1)} L ${pt(ri, a1)} A ${ri} ${ri} 0 ${large} 0 ${pt(ri, a0)} Z`;
};

/**
 * The Suit tab's crystal wheel: one coloured arc per skill group, one socket
 * and one spike per skill. Clicking an arc selects that group; the keyboard
 * route is the group tabs, so the wheel itself is hidden from screen readers.
 */
const CrystalWheel: FC<{
  trees: SuitTree[];
  selected: number;
  onSelect: (i: number) => void;
  children: ReactNode;
}> = ({ trees, selected, onSelect, children }) => {
  const total = trees.reduce((n, t) => n + t.upgrades.length, 0);
  let start = -(360 * trees[0].upgrades.length) / total / 2; // first group centred at the top

  return (
    <div className="wheel">
      <svg viewBox="0 0 400 400" aria-hidden="true">
        <circle cx={C} cy={C} r={164} className="wheel-rim" />
        {trees.map((t, i) => {
          const span = (360 * t.upgrades.length) / total;
          const a0 = start + GAP / 2;
          const a1 = start + span - GAP / 2;
          start += span;
          const step = (a1 - a0) / t.upgrades.length;
          return (
            <g
              key={t.slug}
              className={`wheel-group${i === selected ? ' is-selected' : ''}`}
              style={{ color: t.tone }}
              onClick={() => onSelect(i)}
            >
              {t.upgrades.map((u, j) => {
                const a = a0 + step * (j + 0.5);
                return (
                  <polygon
                    key={`s${u.name}`}
                    className="wheel-spike"
                    points={`${pt(166, a - step * 0.28)} ${pt(j % 2 ? 188 : 198, a)} ${pt(166, a + step * 0.28)}`}
                  />
                );
              })}
              <path className="wheel-arc" d={arc(118, 166, a0, a1)} />
              {t.upgrades.map((u, j) => {
                const a = a0 + step * (j + 0.5);
                const [x, y] = pt(142, a).split(' ').map(Number);
                return (
                  <g key={u.name}>
                    <circle className="wheel-socket" cx={x} cy={y} r={14} />
                    <rect className="wheel-gem" x={x - 4} y={y - 4} width={8} height={8} transform={`rotate(45 ${x} ${y})`} />
                  </g>
                );
              })}
            </g>
          );
        })}
        <circle cx={C} cy={C} r={112} className="wheel-core" />
      </svg>
      <div className="wheel-centre">{children}</div>
    </div>
  );
};

export default CrystalWheel;
