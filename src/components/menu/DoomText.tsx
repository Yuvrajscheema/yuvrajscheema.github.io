import { FC, Fragment } from 'react';

/**
 * Display text with the menu font's signature capital O: a square with a small
 * diamond inside (as in "C◇DEX"). The letter stays a real "O" for screen
 * readers, search and copy-paste; CSS (.o-glyph in _ui.scss) only redraws it.
 */
const DoomText: FC<{ children: string }> = ({ children }) => {
  const parts = children.split(/(O)/);
  return (
    <>
      {parts.map((part, i) =>
        part === 'O' ? (
          <span key={i} className="o-glyph">O</span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
};

/** Uppercases first, so lowercase o's in data get the glyph too. */
export const D: FC<{ children: string }> = ({ children }) => <DoomText>{children.toUpperCase()}</DoomText>;

export default DoomText;
