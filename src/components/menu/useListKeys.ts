import { useEffect } from 'react';
import { ignoreKey } from './MenuChrome';

/**
 * Arrow-key (and W/S) navigation for a menu list. `onSelect` receives the new
 * index; `onConfirm` (Enter) is optional. Number keys 1–9 jump directly when
 * `numberKeys` is set, like a weapon slot. Pass index -1 for "nothing selected".
 */
export function useListKeys(
  length: number,
  index: number,
  onSelect: (i: number) => void,
  { onConfirm, numberKeys = false }: { onConfirm?: (i: number) => void; numberKeys?: boolean } = {}
) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (ignoreKey(e) || length === 0) return;
      const key = e.key.toLowerCase();
      if (key === 'arrowdown' || key === 's') {
        e.preventDefault();
        onSelect((index + 1) % length);
      } else if (key === 'arrowup' || key === 'w') {
        e.preventDefault();
        onSelect(index < 0 ? length - 1 : (index - 1 + length) % length);
      } else if (key === 'enter' && onConfirm) {
        // Let Enter on a focused link/button do its own thing.
        const el = e.target as HTMLElement | null;
        if (el && (el.tagName === 'A' || el.tagName === 'BUTTON')) return;
        onConfirm(index);
      } else if (numberKeys && /^[1-9]$/.test(key) && Number(key) <= length) {
        onSelect(Number(key) - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [length, index, onSelect, onConfirm, numberKeys]);
}
