// Shared Codex types — safe to import from client components.
// (src/lib/codex.ts reads the filesystem and may only be used in getStaticProps.)

export interface CodexMeta {
  slug: string;
  title: string;
  category: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  summary: string;
  /** Optional header image under public/. */
  image?: string;
  readMinutes: number;
}

export interface CodexEntry extends CodexMeta {
  /** Rendered HTML of the Markdown body. */
  html: string;
}
