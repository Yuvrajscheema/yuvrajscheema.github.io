import { FC, ReactNode } from 'react';
import { D } from './DoomText';

/** Screen title: an arrow-shaped plate, with an optional small breadcrumb above it ("CAMPAIGN / MISSION"). */
const Plate: FC<{ crumb?: string; title: string; children?: ReactNode }> = ({ crumb, title, children }) => (
  <div className="plate-wrap">
    {crumb && <p className="plate-crumb">{crumb}</p>}
    <h1 className="plate">
      <D>{title}</D>
    </h1>
    {children}
  </div>
);

export default Plate;
