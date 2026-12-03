// Regenerates public/sitemap.xml from src/pages/ and content/codex/.
// Runs automatically as part of `npm run build`.
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const SITE = 'https://yuvrajscheema.github.io';
const root = process.cwd();
const today = new Date().toISOString().slice(0, 10);

// Static pages: every src/pages/**/*.tsx except _app/_document and [dynamic] routes.
function pageRoutes(dir, prefix = '') {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    if (d.isDirectory()) return pageRoutes(path.join(dir, d.name), `${prefix}/${d.name}`);
    if (!d.name.endsWith('.tsx') || d.name.startsWith('_') || d.name.startsWith('[')) return [];
    const name = d.name.replace(/\.tsx$/, '');
    return [name === 'index' ? `${prefix}/` : `${prefix}/${name}/`];
  });
}

const urls = pageRoutes(path.join(root, 'src', 'pages')).map((route) => ({
  loc: route,
  lastmod: today,
  priority: route === '/' ? '1.0' : '0.8',
}));

const codexDir = path.join(root, 'content', 'codex');
for (const file of fs.existsSync(codexDir) ? fs.readdirSync(codexDir) : []) {
  if (!file.endsWith('.md') || file.startsWith('_')) continue;
  const { data } = matter(fs.readFileSync(path.join(codexDir, file), 'utf8'));
  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date);
  urls.push({ loc: `/codex/${file.replace(/\.md$/, '')}/`, lastmod: date, priority: '0.6' });
}

urls.sort((a, b) => a.loc.localeCompare(b.loc));
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((u) => `  <url>\n    <loc>${SITE}${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`)
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(root, 'public', 'sitemap.xml'), xml);
console.log(`sitemap.xml: ${urls.length} URLs`);
