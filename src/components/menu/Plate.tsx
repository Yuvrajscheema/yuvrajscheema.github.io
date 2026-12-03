import { FC, ReactNode } from 'react';
import { D } from './DoomText';

/** Screen title: small breadcrumb above an arrow-shaped plate, like "CAMPAIGN / MISSION". */
const Plate: FC<{ crumb: string; title: string; children?: ReactNode }> = ({ crumb, title, children }) => (
  <div className="plate-wrap">
    <p className="plate-crumb">{crumb}</p>
    <h1 className="plate">
      <D>{title}</D>
    </h1>
    {children}
  </div>
);

export default Plate;
