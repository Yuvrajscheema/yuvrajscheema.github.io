import { useRouter } from 'next/router';
import { FC, useEffect } from 'react';
import { ignoreKey } from './MenuChrome';

export interface Prompt {
  /** Key shown in brackets, e.g. 'ESC', 'ENTER', 'R'. */
  key: string;
  label: string;
  href: string;
  external?: boolean;
}

/** KeyboardEvent.key (lowercased) for a prompt's displayed key. */
const eventKey = (k: string) => (k === 'ESC' ? 'escape' : k.toLowerCase());

/**
 * The "[ESC] BACK" style prompt boxes fixed to the bottom-left of the screen.
 * Each prompt is a real link (exported in the HTML) and also a keyboard
 * shortcut for its key.
 */
const PromptBar: FC<{ prompts: Prompt[] }> = ({ prompts }) => {
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (ignoreKey(e)) return;
      const p = prompts.find((x) => eventKey(x.key) === e.key.toLowerCase());
      if (!p) return;
      // Enter on a focused link or ordinary button keeps its normal behaviour.
      // Menu selectors (role="tab" or aria-pressed buttons, e.g. an Arsenal
      // slot or rune tile you just clicked) are different: there Enter means
      // "confirm the selection", like in game.
      const el = e.target as HTMLElement | null;
      const isMenuRow =
        el?.tagName === 'BUTTON' && (el.getAttribute('role') === 'tab' || el.hasAttribute('aria-pressed'));
      if (e.key === 'Enter' && el && !isMenuRow && (el.tagName === 'A' || el.tagName === 'BUTTON')) return;
      e.preventDefault();
      if (p.href.startsWith('/')) router.push(p.href);
      else if (p.href.startsWith('mailto:')) window.location.href = p.href;
      else window.open(p.href, '_blank', 'noopener');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [prompts, router]);

  if (prompts.length === 0) return null;

  return (
    <nav className="prompts" aria-label="Actions">
      {prompts.map((p) => (
        <a
          key={p.key + p.label}
          href={p.href}
          className="prompt"
          {...(p.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          onClick={(e) => {
            if (!p.external && p.href.startsWith('/')) {
              e.preventDefault();
              router.push(p.href);
            }
          }}
        >
          <span className="prompt-key">[{p.key}]</span> {p.label}
        </a>
      ))}
    </nav>
  );
};

export default PromptBar;
