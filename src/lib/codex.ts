// Build-time Codex loader: reads content/codex/*.md (frontmatter + Markdown).
// Uses `fs`, so import it ONLY from getStaticProps / getStaticPaths.
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';
import type { CodexEntry, CodexMeta } from './codexTypes';

const CODEX_DIR = path.join(process.cwd(), 'content', 'codex');

function readFile(file: string): { meta: CodexMeta; body: string } {
  const slug = file.replace(/\.md$/, '');
  const raw = fs.readFileSync(path.join(CODEX_DIR, file), 'utf8');
  const { data, content } = matter(raw);

  for (const key of ['title', 'category', 'date', 'summary']) {
    if (!data[key]) throw new Error(`content/codex/${file}: missing frontmatter "${key}"`);
  }
  // YAML parses bare dates into Date objects; normalise to YYYY-MM-DD.
  const date =
    data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date);

  const words = content.split(/\s+/).filter(Boolean).length;
  const meta: CodexMeta = {
    slug,
    title: String(data.title),
    category: String(data.category),
    date,
    summary: String(data.summary),
    readMinutes: Math.max(1, Math.round(words / 220)),
  };
  if (data.image) meta.image = String(data.image);
  return { meta, body: content };
}

function publishedFiles(): string[] {
  if (!fs.existsSync(CODEX_DIR)) return [];
  return fs
    .readdirSync(CODEX_DIR)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'));
}

/** All entries' metadata, newest first. */
export function getCodexIndex(): CodexMeta[] {
  return publishedFiles()
    .map((f) => readFile(f).meta)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getCodexEntry(slug: string): CodexEntry {
  const { meta, body } = readFile(`${slug}.md`);
  return { ...meta, html: marked.parse(body, { async: false }) as string };
}

/** Entries dated within the last 30 days of the build get a "New" badge. */
export function getNewSlugs(index: CodexMeta[], days = 30): string[] {
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  return index.filter((e) => Date.parse(`${e.date}T00:00:00Z`) >= cutoff).map((e) => e.slug);
}
