import { FC, ReactNode } from 'react';

/** Hexagon icon socket (double outline), used on cards, mods and skill trees. */
const Hex: FC<{ children: ReactNode; tone?: 'lime' | 'orange'; size?: 'sm' | 'md' }> = ({
  children,
  tone = 'lime',
  size = 'md',
}) => (
  <span className={`hex hex-${tone} hex-${size}`} aria-hidden="true">
    <span className="hex-ring" />
    <span className="hex-core">{children}</span>
  </span>
);

export default Hex;
