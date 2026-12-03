# Portfolio Website — Project Guide

A portfolio site for Yuvraj Cheema, built with **Next.js 14 (Pages Router)** and deployed as a **fully static export** to **GitHub Pages** at [yuvrajscheema.github.io](https://yuvrajscheema.github.io). It is styled as a **game pause menu** (inspired by the inventory screens in Doom Eternal): a tab bar across the top, list-and-detail panels underneath.

**This guide is the primary documentation for anyone (human or AI agent) working on this codebase. Read the Hard Rules (§2) before changing anything.** For common changes, jump straight to the Recipes (§7). Last major revision: December 2026.

---

## 1. What this project is, in plain words

- A personal website made of six "menu tabs" plus project write-up pages:
  - **Profile** (`/`), as the in-game map: the Untitled Spacecraft model in 3D, recoloured like the map (`MapStage.tsx`; loads by itself on desktop, on tap on phones; C centres, +/- zoom), with the objective (name, portrait in the diamond), a service-record track (one group per role, red cell = ongoing) and an "Items found" honeycomb of links. Bio ("Dossier") and work history ("Service Record") follow below.
  - **Arsenal** (`/arsenal/`): every project, as the weapon screen: a strip of slots (A/D), then name, briefing, mods, and a preview.
  - **Suit** (`/suit/`): skills, as the sentinel-crystal screen: a routing panel, gold upgrade cards, and the crystal wheel (`CrystalWheel.tsx`).
  - **Runes** (`/runes/`): achievements as leaning icon tiles; three are "equipped" at the top, the catalog lists all.
  - **Codex** (`/codex/`): the blog, as the in-game codex: icon filter tabs (A/D), the list by month, a tall picture (the entry's `image`), then the text. One Markdown file per entry.
  - **Challenges** (`/challenges/`): goals with progress bars.
- There is **no database, no CMS, no server**. Content lives in `src/data/*.ts` (arrays) and `content/codex/*.md` (blog posts). Changing content means editing a file and re-deploying.
- `npm run build` turns everything into plain HTML/CSS/JS in `out/`. GitHub Pages serves those files. That is the entire production system.

## 2. Hard Rules (violating these breaks the site in non-obvious ways)

1. **This is a static export. There is no server.** Never add `headers()`, `redirects()`, `rewrites()`, API routes (`src/pages/api/`), middleware, `getServerSideProps`, or Next.js image optimization. `getStaticProps` / `getStaticPaths` are fine — they run at build time.
2. **Tailwind is NOT installed.** Utility class strings do nothing. All styling is SCSS in `src/scss/` using the CSS variables from `globals.css`.
3. **Images are served exactly as committed.** Compress every image in `public/` to **under 200 KB** (Recipe 7.7).
4. **Branch layout:** source lives on `master`. `npm run deploy` force-pushes the *built output* to `main`, which GitHub Pages serves. **Never merge `main` into `master`, never edit files on `main`.**
5. **Never hide content until JavaScript runs.** No `if (!mounted) return null`, no timers, and no Framer Motion `initial={{ opacity: 0 }}` on page content — Framer writes that initial style into the exported HTML, so the page is invisible until JS loads (this happened during the redesign). Use the CSS entrance animations (`menuEnter` in `_chrome.scss`) or `AnimatePresence initial={false}`.
6. **Secrets cannot be hidden.** Anything in the JS bundle is public. Do not add API keys.
7. **`src/lib/codex.ts` uses `fs`.** Import it only from `getStaticProps`/`getStaticPaths`. Client components import types from `src/lib/codexTypes.ts`.
8. **When you add a page, update this guide.** (The sitemap regenerates itself on build.)

## 3. Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at http://localhost:3000 with hot reload |
| `npm run build` | Regenerate sitemap, then static export to `out/` (also type-checks and lints) |
| `npm run deploy` | Build, then force-push `out/` to the `main` branch → site goes live |
| `npm run lint` | ESLint only |
| `python3 -m http.server 8080 -d out` | Preview the built site exactly as GitHub Pages serves it |

## 4. Codebase map

```
content/codex/                  BLOG POSTS. One .md file per Codex entry (Recipe 7.3).
  _template.md                  Copy this to start a post (files starting with _ are ignored).
src/data/                       ALL OTHER CONTENT, as typed arrays:
  profile.ts                    Bio, links, résumé URL, skill trees, work experience.
  arsenal.ts                    Projects (Arsenal tab). Order = list order = slot number.
  challenges.ts                 Goals (Challenges tab) and their tiers.
  suit.ts                       Skill groups and skills (Suit tab).
  runes.ts                      Achievements (Runes tab).
  refs.ts                       resolveRef(): an Arsenal slug or role name → label + link.
src/pages/                      One file = one URL.
  _app.tsx                      Fonts, global styles; wraps pages that set `.menu` in MenuChrome.
  _document.tsx                 HTML shell (lang, theme-color, manifest).
  index.tsx                     Profile tab (also holds JSON-LD + site verification meta).
  arsenal.tsx                   Arsenal tab.
  challenges.tsx                Challenges tab.
  suit.tsx                      Suit tab.
  runes.tsx                     Runes tab.
  codex/index.tsx               Codex home.
  codex/[slug].tsx              One page per content/codex/*.md, generated at build.
  untitled_spacecraft.tsx       Project write-up — CANONICAL TEMPLATE for new write-ups.
  ardupilot_crazyflie.tsx       Project write-up.
src/components/
  menu/MenuChrome.tsx           Tab bar (Q/E), stat counters. MENU_TABS lives here.
  menu/PromptBar.tsx            "[ESC] BACK" prompts fixed bottom-left; each is a link and a keyboard shortcut.
  menu/Plate.tsx                Screen title plate with breadcrumb.
  menu/DoomText.tsx             <D>: the diamond-O display text.
  menu/Hex.tsx                  Hexagon icon socket.
  menu/PageMeta.tsx             <title>, description, canonical, Open Graph — every page uses it.
  menu/CodexScreen.tsx          Codex two-pane layout (list + entry), shared by both codex pages.
  menu/useListKeys.ts           ↑/↓ (W/S) and 1–9 list navigation; useSubtabKeys for A/D sub-tabs.
  menu/useHashSelect.ts         List selection mirrored in the URL hash (#slug deep links).
  menu/icons.tsx                Arsenal icon names → lucide-react icons.
  ProjectLayout.tsx             Layout for project write-ups ("inspect" screen).
  CadViewer.tsx                 Click-to-load 3D model viewer (Recipe 7.8).
src/lib/
  codex.ts                      Build-time Markdown loader (gray-matter + marked). Server only.
  codexTypes.ts                 Codex types, safe for client code.
src/scss/
  globals.css                   THEME: every colour as a CSS variable (§6). Reset + base elements.
  index.scss                    Imports every partial below. A new partial must be added here.
  _mixins.scss                  `mobile`, `caps`, `outlined` mixins and the `lean()` shape (+ 900px breakpoint).
  _chrome.scss                  Tab bar, title plate, sub-tabs, prompts.
  _ui.scss                      Shared pieces: .o-glyph, .frame, .row, .hex, .tag, .inset, progress, .btn.
  _prose.scss                   Long-form text: Codex entries and write-ups (.prose, figures).
  screens/_<name>.scss          One per screen: profile, arsenal, codex, challenges, project-page, cad-viewer.
scripts/generate-sitemap.mjs    Writes public/sitemap.xml from src/pages + content/codex. Runs on build.
public/                         Served verbatim: images (projects/, etc/), models/, draco/, favicon, manifest.
```

## 5. How the site works

### 5.1 Rendering

1. At **build time** Next.js renders every page to HTML in `out/` (`trailingSlash: true` → `out/<slug>/index.html`). Codex pages are produced by `getStaticPaths` from the Markdown files.
2. In the **browser** the HTML shows immediately; React hydrates and the keyboard controls/animations start.

### 5.2 The menu chrome

A page joins the menu by setting a static property: `MyPage.menu = { tab: 'arsenal' }` (type `MenuPage` from `_app.tsx`). `_app.tsx` wraps it in `MenuChrome`, which stays mounted across navigations. Each page renders its own `<Plate>` title and, if it has actions, a `<PromptBar prompts={[{ key: 'ESC', label: 'Back', href: '/codex/' }]} />`. Pages without `.menu` render bare.

### 5.3 Keyboard controls

- **Q / E** — previous / next tab (MenuChrome).
- **↑ / ↓ or W / S** — move through the current list (`useListKeys`): service record, arsenal, suit, runes, codex.
- **1–9** — jump to an Arsenal slot.
- **A / D** — previous / next sub-tab (Challenges filters).
- **Prompt keys** — whatever the bottom-left prompts show: Enter (inspect / read), Esc (back), C (source), R/G/L/M on Profile.
- Keys are ignored while typing in a field or when Cmd/Ctrl/Alt is held.

### 5.4 Deep links

`/arsenal/#<slug>` selects that project (the `slug` field in `arsenal.ts`); selecting a project updates the hash. Write-up back-links use this to return to the right entry. The same works on `/suit/#<slug>`, `/runes/#<slug>` and `/#<role>` (Profile; the role's name lowercased with dashes, e.g. `/#reach-technologies`), all through `useHashSelect`.

### 5.5 Deployment

```
npm run deploy
  └─ predeploy → npm run build
       └─ node scripts/generate-sitemap.mjs
       └─ next build              # static export to out/
       └─ touch out/.nojekyll
  └─ gh-pages -d out --dotfiles -b main
```

## 6. Theme reference

The look copies the in-game pause menu of Doom Eternal (the MAP / ARSENAL / CODEX / CHALLENGES screens): black, acid-lime titles, olive striped panels, orange for whatever is selected. Reference screenshots of the real menus were used to sample every colour; keep to this vocabulary rather than adding new effects (no gradients, glows, or rounded "cards" except the challenge cards, which are rounded in the game too).

All colours are CSS variables in `src/scss/globals.css`:

| Variable | Value | Role |
|---|---|---|
| `--black` | `#000` | Page background (pure black, as in the game) |
| `--lime` | `#d8fc18` | Titles, card outlines, hex sockets, progress fill |
| `--olive-edge` / `--olive-dim` | `#8f9e4c` / `#5a6832` | Outlines of tabs, rows, panels; dividers |
| `--olive-a` / `--olive-b` | `#3e4622` / `#161a0a` | Stripe colours of olive fills |
| `--orange` / `--orange-dark` / `--orange-edge` | `#f88020` / `#c86018` / `#f8d868` | Selected tab or row; completed challenges; mastery |
| `--white` / `--text-dim` | `#f8f8f8` / `#b9bea6` | Body text / secondary text |
| `--stripe-olive`, `--stripe-dark`, `--stripe-orange`, `--stripe-brown` | | The horizontal-stripe fills every panel uses |

**Font:** Chakra Petch only (set in `_app.tsx` as `--font`): bold caps for menu text, medium sentence case for reading.

**Reference screenshots** of the real Map, Runes, Suit (sentinel crystals), Arsenal, Codex and Challenges screens were supplied by the owner and each tab copies its layout; keep to them when changing a screen. Screen titles (`Plate`) appear only where the game has them: Codex and Challenges. Profile follows the Map screen.

**Shapes** (all in `_mixins.scss` / `_ui.scss`): the `outlined($shape, $border, $fill)` mixin draws a clip-path shape with a real outline; `lean()` is the parallelogram used by tabs, prompts, tags and buttons. Building blocks: `.tab`, `.plate` (arrow-shaped title), `.frame` + `.frame-head` (chamfered panel with striped title strip), `.row` (selectable list button), `.hex` (`Hex.tsx`), `.mod` (hex + panel row), `.card` (challenge card), `.inset` (black picture box with lime rounded outline), `.prompt` (`[KEY] ACTION`), `.strip-head` (small lime label on a leaning band: EQUIPPED, CATALOG, MODS). Screen-specific pieces live in `screens/_<tab>.scss`.

**The diamond O:** the game's font draws capital O as a square with a diamond inside. `DoomText.tsx` (`<D>`) wraps each O in `.o-glyph`, which CSS redraws; the letter stays a real "O" for search and screen readers. Use `<D>` for headings, tabs, row names and card titles only — not for small meta text, where it reads as a missing glyph.

## 7. Recipes — exact steps for common changes

> After any recipe: run the verification checklist in §8.

### 7.1 Change simple text

| To change... | Edit... |
|---|---|
| Bio, links, résumé URL, "callsign" | `profile` in `src/data/profile.ts` |
| Skills (Suit tab) | `suit` in `src/data/suit.ts` |
| Achievements (Runes tab) | `runes` in `src/data/runes.ts` |
| Tab names / order | `MENU_TABS` in `src/components/menu/MenuChrome.tsx` |
| A page's browser title / description | the `<PageMeta>` at the top of that page |

### 7.2 Add or edit a project (Arsenal)

Add an object to `arsenal` in `src/data/arsenal.ts` — the TypeScript interface above it documents every field. Required: `slug`, `name`, `type`, `icon`, `description`, `status`, `year`, `tech`. Optional: `image` (shown in the display frame; without one a schematic icon is shown), `mods` (2–3 key subsystems), `mastery` (an award), `pagePath`, `source`, `external`. Position in the array = slot number. To add an icon name, extend `ArsenalIcon` and map it in `src/components/menu/icons.tsx`.

### 7.3 Write a Codex (blog) entry

1. Copy `content/codex/_template.md` to `content/codex/<slug>.md`. The filename becomes `/codex/<slug>/`.
2. Fill in the frontmatter: `title`, `category` (entries are grouped by it), `date` (YYYY-MM-DD; entries from the last 30 days get a **New** badge), `summary`, optional `image`.
3. Write Markdown below. Put images in `public/codex/` (Recipe 7.7) and reference them as `/codex/file.webp`.
4. Build. The page, the list, the sitemap, and the "Open the Codex" challenge counter all update automatically.

To hide a draft, rename it to start with `_`.

### 7.4 Add or update a goal (Challenges)

Edit `challenges` in `src/data/challenges.ts`. `tier` is `active`, `mastery` or `completed`; a goal counts as done when `progress >= target` (use `target: 1` for yes/no goals). `progress: 'codex'` counts Codex entries automatically. To finish a goal, set `progress` to `target`, move it to `tier: 'completed'` and add `completed: '<date>'`.

### 7.4a Add a skill or an achievement

**Skill:** add `{ name, used: [...] }` to a group's `upgrades` in `src/data/suit.ts` (each group's `tone` is its colour on the crystal wheel and routing panel). Each `used` entry is an Arsenal `slug` or an experience `name` from `profile.ts`; the build fails on an unknown one, so typos can't ship a broken link.

**Achievement:** add to `runes` in `src/data/runes.ts` (`source` works like `used`). Set `equipped: true` on exactly three: those fill the slots at the top, in array order. `icon` is one of the `RuneIcon` names, mapped to lucide icons at the top of `src/pages/runes.tsx`.

### 7.5 Add a work experience entry

Add to `experiences` in `src/data/profile.ts`, **most recent first** (index 0 is selected on load and shown as "Current deployment").

### 7.6 Add a project write-up page

1. Copy `src/pages/untitled_spacecraft.tsx` to `src/pages/<slug>.tsx`; rename the component and its `.menu` line.
2. Set the `ProjectLayout` props: `arsenalSlug` (the project's `slug` in arsenal.ts), `path: '/<slug>/'`, title, description, image, tech, links.
3. Write `<section>`s with `<h2>` headings inside it (styled by `.prose`).
4. Set `pagePath: '/<slug>/'` on the project in `src/data/arsenal.ts`.

### 7.7 Add or replace an image

1. Convert/compress to WebP, longest side ≤ 1200 px, quality ~80, **target < 200 KB**:
   ```bash
   cwebp -q 80 -resize 1200 0 input.png -o public/projects/my-project.webp
   # if the source is already .webp, decode first:
   dwebp old.webp -o /tmp/tmp.png && cwebp -q 80 -resize 1200 0 /tmp/tmp.png -o public/projects/my-project.webp
   ```
2. Check the size: `ls -la public/projects/` — if any image is over ~200 KB, compress harder (lower `-q` or smaller `-resize`).
3. Reference it by absolute path from the site root: `/projects/my-project.webp` (never `../public/...`).

### 7.8 Add an interactive 3D CAD model to a page

The Untitled Spacecraft page shows a spinnable CAD model via `src/components/CadViewer.tsx`. The viewer is **click-to-load**: the page ships zero extra JS until the visitor presses "Load interactive 3D model", which dynamically imports `@google/model-viewer` (its own chunk) and streams the model. To add one to another page:

1. **Convert the CAD file (STEP) to GLB** — one-off, the source CAD file is *not* committed:
   ```bash
   pip install cascadio
   python3 -c "import cascadio; cascadio.step_to_glb('robot.step', 'raw.glb', tol_linear=0.25, tol_angular=0.5)"
   ```
2. **Compress with Draco** (35 MB STEP → 8 MB GLB → ~1 MB in the robot's case):
   ```bash
   npx @gltf-transform/cli optimize raw.glb public/models/my-model.glb --compress draco --join false --flatten false
   ```
   Keep `--join false`: CAD assemblies reuse geometry (screws etc.) via GPU instancing, and joining *inflates* the file.
3. **Use it in a page:**
   ```tsx
   <CadViewer
     src="/models/my-model.glb"
     alt="What the model shows"
     downloadSize="~1 MB"
     orientation="0deg -90deg 0deg"   // CAD exports are usually Z-up; glTF is Y-up.
   />                                  // Remove if the model already sits upright.
   ```
4. **Decoder:** `public/draco/` is the self-hosted Draco decoder CadViewer points model-viewer at — already in place, nothing to do.

⚠️ Never import `@google/model-viewer` at the top of a module — it must stay inside CadViewer's click handler or it lands in the page bundle.

### 7.9 Change a theme colour

Change the variable in `src/scss/globals.css` (§6). Also update `theme-color` in `_document.tsx` and `public/manifest.json` if you change `--bg`.

### 7.10 Add figures (images with captions) to a project page

Inside a `<section>` of a project page, use a `<figure>` — styles come from `src/scss/_prose.scss`:

```tsx
<figure>                {/* full-width image */}
<figure className="figure-narrow">   {/* small diagram shown at natural size, centered */}
  <Image src="/projects/robot/pd.webp" alt="..." width={512} height={246} />
  <figcaption>Caption in mono, centered.</figcaption>
</figure>
```

Two figures side-by-side on desktop: wrap them in `<div className="figure-grid">`. Diagrams exported with a transparent background (e.g. Excalidraw dark mode) look best — they sit directly on the page background.

## 8. Verifying changes (do this before committing)

```bash
npm run build                        # must finish with "✓ Generating static pages" and no errors
grep -c "Yuvraj" out/index.html      # must print a number > 0 (guards Hard Rule 5)
python3 -m http.server 8080 -d out   # then open http://localhost:8080 and click through
```

Manual checks:
- Every tab renders with content immediately; Q/E switch tabs; ↑/↓ move through lists; prompt keys work.
- Arsenal: each project with a write-up opens it with Enter / Inspect; the back-link returns to the same project.
- Codex: every entry opens; ↑/↓ move between entries.
- At a phone-sized width (≤ 390 px) nothing scrolls sideways and the tab bar fits.
- No errors in the browser console.

## 9. Troubleshooting

| Symptom | Likely cause → fix |
|---|---|
| Build fails with a TypeScript error | The message names the file and line. Data entries must match the interface above their array. |
| Build fails: `content/codex/x.md: missing frontmatter "date"` | Add the missing field to that post's frontmatter. |
| `Comments inside children section of tag` lint error | A literal `//` in JSX text — write it as `{'//'}`. |
| New styles don't apply | The partial isn't imported in `src/scss/index.scss`, or the className doesn't match. |
| A style is ignored only on mobile | A later rule with equal specificity overrides the media query; raise specificity or move the rule after it. |
| A clipped shape lost its outline | Shapes using `outlined()` paint the outline as the element background and the fill in `::before`; a `background` override on the element replaces the outline colour, so set the fill on `&::before`. |
| Page is blank until JS loads | Hard Rule 5 — remove Framer `initial` opacity from page content. |
| `Module not found: fs` in the browser bundle | Hard Rule 7 — a client component imported `src/lib/codex.ts`. |
| New page 404s | Filename must be lowercase; URL uses the trailing-slash form `/slug/`. |
| Deployed site didn't update | Commit isn't deploy — run `npm run deploy`, then hard-refresh. |

## 10. Known quirks

- lucide-react's `Github` icon is deprecated; this codebase no longer uses it.
- The sitemap's `lastmod` for static pages is the build date.
- `next.config.js` intentionally contains almost nothing — see Hard Rule 1.

## 11. Changelog

### December 2026 — Game-menu redesign (branch `doom-eternal-overhaul`)

- Replaced the single scrolling page + Everforest theme with a full-screen game-menu UI modelled on Doom Eternal's pause menu (colours sampled from real menu screenshots): tab bar (Profile / Arsenal / Suit / Runes / Codex / Challenges, cycled with Q/E), lime-on-black with olive striped panels and orange selection, Chakra Petch with the diamond O, `[KEY] ACTION` prompts.
- New pages: `/arsenal/` (all projects as a weapon list; merged the old featured cards and the "other projects" grid), `/codex/` + `/codex/<slug>/` (Markdown blog), `/challenges/` (goals with progress bars), `/suit/` (skills, moved off Profile), `/runes/` (achievements).
- Content moved out of components into `src/data/` (profile, arsenal, challenges) and `content/codex/` (Markdown).
- `public/sitemap.xml` is now generated by `scripts/generate-sitemap.mjs` during `npm run build`.
- Removed: `src/sections/*`, Button/Button3D/Email/SocialIcons/FloatingButton, `src/utils/OtherProjectsProp.js`, all old SCSS, `react-animated-cursor`. Added: `gray-matter`, `marked`.
- Entrance animations are CSS (not Framer `initial` styles) so exported HTML is visible before JS loads.

### July 18, 2026 — Untitled Spacecraft expansion

- Rewrote `/untitled_spacecraft/` with the full robot-summer write-up: overview + course map, mechanical/electrical/firmware/controls sections, and war stories. Six figures added under `public/projects/robot/`.
- Added the click-to-load interactive CAD viewer (`CadViewer.tsx` + `_cad-viewer.scss` + `src/types/model-viewer.d.ts`, Recipe 7.8). New dependency: `@google/model-viewer` (lazy chunk only). Model at `public/models/robot.glb` (1 MB, Draco), decoder self-hosted at `public/draco/`.
- Added `figure` / `.figure-narrow` / `.figure-grid` styles to `_project-page.scss` (Recipe 7.10).

### July 2026 cleanup

Fixed in this pass (details in git history):

- **Empty static export**: removed the `if (!mounted) return null` guard in `_app.tsx` — exported HTML now contains the full page (~34 KB vs 2.4 KB), restoring SEO/social previews and instant first paint.
- **Artificial delays**: removed the 3.5 s `showContent` timer in `index.tsx` and the loader state machine in `_app.tsx`.
- **Images**: `robot.webp` 2.1 MB → 127 KB, `cf2.webp` 1.4 MB → 74 KB; About now uses the 37 KB `profilePicture.webp`; deleted ~3.5 MB of unused images.
- **Hero jitter**: keyword positions memoized; parallax now uses Framer motion values (no React re-render per scroll event).
- **Everforest re-theme**: all colors mapped in `globals.css` (§6), using the **hard** background variant for a darker feel per the owner's preference; fixed the previously **undefined `--navy` variable**.
- **Per-project pages**: added `ProjectLayout` + `/untitled_spacecraft/` + `/ardupilot_crazyflie/` with `trailingSlash: true`; featured cards now link to internal write-ups (the old "View Project" button duplicated the GitHub link).
- **Removed dead code**: Contact section (+ `@emailjs/browser`), `geminiService.ts` (+ `@google/generative-ai` — its `NEXT_PUBLIC` key would have been public in the bundle), unregistered/broken `service-worker.js`, empty `Logo.tsx`, `ThemeContext`, `scrollAnimation.ts`, `MosaicLoader`, duplicate `.eslintrc.js`, stale `yarn.lock`, `prop-types`, unused CSS files, inert Tailwind class strings.
- **Fixed**: invalid JSON in `manifest.json` (trailing comma); duplicate "Some Things I've Built" heading (second grid is now "Other Noteworthy Projects"); empty navbar brand link (now "YC" → `/`); Navbar event-listener leaks; `next.config.js` no-op server options removed; Fira Code 5 weights → 2; sitemap updated; README rewritten (was the upstream template author's).
