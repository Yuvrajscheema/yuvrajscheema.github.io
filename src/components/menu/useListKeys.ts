import { useEffect } from 'react';
import { ignoreKey } from './MenuChrome';

/**
 * Up/down (or W/S) moves through a menu list. With `numberKeys`, 1–9 jump
 * straight to a slot. Pass index -1 for "nothing selected": ↓ then picks the
 * first item and ↑ the last. (Enter is handled by the page's PromptBar.)
 */
export function useListKeys(
  length: number,
  index: number,
  onSelect: (i: number) => void,
  { numberKeys = false }: { numberKeys?: boolean } = {}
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
      } else if (numberKeys && /^[1-9]$/.test(key) && Number(key) <= length) {
        onSelect(Number(key) - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [length, index, onSelect, numberKeys]);
}

/** A / D cycle sub-tabs, as in the game. */
export function useSubtabKeys(length: number, index: number, onSelect: (i: number) => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (ignoreKey(e)) return;
      const key = e.key.toLowerCase();
      if (key === 'a') onSelect((index - 1 + length) % length);
      else if (key === 'd') onSelect((index + 1) % length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [length, index, onSelect]);
}
