import { useCallback, useEffect, useState } from 'react';

/**
 * Selection for a menu list that is mirrored in the URL hash, so
 * /arsenal/#dotfiles opens with that entry selected. Selecting an entry
 * replaces the hash without adding a history step.
 */
export function useHashSelect(slugs: string[]): [number, (i: number) => void] {
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const fromHash = () => {
      const i = slugs.indexOf(window.location.hash.slice(1));
      if (i >= 0) setSelected(i);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [slugs]);

  const select = useCallback(
    (i: number) => {
      setSelected(i);
      window.history.replaceState(null, '', `#${slugs[i]}`);
    },
    [slugs]
  );

  return [selected, select];
}
