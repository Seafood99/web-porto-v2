# Brief — Projects Bento Grid Revamp

> Dokumen ini adalah brief yang dipakai untuk revamp `/projects` menjadi bento grid (Decision #20).
> Simpan sebagai referensi desain/animasi. Implementasi aktual mengikuti stack proyek (Svelte 5 +
> scoped CSS + native animation APIs), bukan Tailwind/GSAP yang tidak terpasang.

## Peran

You are a senior front-end engineer and UI designer. Redesign the `/projects` page of my existing
portfolio website. Make it feel outstanding and memorable, not like a generic template, while
staying lightweight.

## Existing project (do NOT break)

- Stack: SvelteKit + Tailwind CSS + GSAP (already installed). First read `package.json` and the
  existing files so you match the installed versions (Svelte 4 vs 5 syntax, Tailwind 3 vs 4) and
  the existing code style.
- Current visual language: pale sky-blue gradient background, editorial serif display font
  (Instrument Serif style) mixed with a clean sans for body text, a floating glass navbar, a
  light/dark theme toggle, rounded corners, calm and premium mood.
- Pages already exist: Home, About (drum-scroll timeline), Contact. Only touch the `/projects`
  route and the components it needs. Reuse existing design tokens, fonts, and theme logic.

## What to build

Replace the current `/projects` page (a long list of one project per row with large screenshots)
with a **bento grid**.

### Page structure

1. **Thin header**, one row only. Do NOT copy the Home hero layout (no giant two-line title plus
   right meta column). Use: small title "Selected *work.*" (serif, one italic word), and on the
   right three small stats that count up from 0 on load: Projects 08, Live sites 05, Years 24-26.
2. **Bento grid** directly below, visible in the first viewport on desktop.
3. Optional small footer line linking to Contact.

### Grid layout (desktop >= 1024px)

- 4 columns, auto rows ~200px, gap 14px, card radius ~22px.
- Card 1 (featured): 2 cols x 2 rows. Card 2: 2 cols x 1 row. All other cards: 1x1.
- Order: Taktik Sejahtera Abadi (featured), BCS x PSS Sleman, CSS, SIA Komplek M, Nutrify,
  Origin, Wise, K-Pop Ranking.
- Tablet: 2 columns. Mobile (<= 520px): 1 column, all cards the same size.

### Card anatomy

- Full-bleed cover image (webp, `object-fit: cover`) with a dark bottom gradient overlay for
  legibility.
- Top-left status badge: Live / Private / Source. Top-right circular arrow button.
- Bottom: project name (serif), subtitle, and on hover also a 1-2 line description plus tech chips.
- Live projects open the site in a new tab (`rel="noopener"`). Private projects show a lock badge,
  no external link. Every card also links to its case study page at `/projects/<slug>/`.
- If a cover image is missing (K-Pop), render a generated gradient fallback with a simple skeleton
  layout. Never use external placeholder services.

## Animations

1. **Entrance:** cards fade, rise and scale in with a stagger (~70ms each) when scrolled into view
   (GSAP ScrollTrigger or IntersectionObserver).
2. **Cursor spotlight:** a soft radial white glow follows the cursor inside the hovered card
   (CSS variables `--mx` / `--my` updated on pointermove).
3. **3D tilt:** hovered card tilts subtly (max ~6-7deg) toward the cursor with perspective on the
   grid. Disable on touch devices.
4. **Image slideshow on hover:** crossfade through that project's screenshots (~1.1s interval)
   with a slow zoom (scale ~1.07). Reset to the first image on leave.
5. **Reveal on hover:** description and chips expand upward smoothly (max-height + opacity),
   arrow button spins in with a slight overshoot.
6. **Dim siblings:** while one card is hovered, the others fade to ~55% opacity and desaturate.
7. **Count-up** numbers in the header (ease-out cubic, ~1.1s).
8. **Shared-element transition:** clicking a card to open its case study morphs the cover image
   into the case study hero. Use the View Transitions API (SvelteKit `onNavigate` +
   `view-transition-name` per slug), with a GSAP Flip fallback if unsupported. Keep it to one clean
   transition.
9. Respect `prefers-reduced-motion`: disable tilt, slideshow, and entrance motion, and show final
   states instantly.

## Tech stack constraints

- Use only: SvelteKit, Tailwind CSS, GSAP (core + ScrollTrigger, optionally Flip), native CSS and
  the Web Animations API, View Transitions API.
- Optional: Lenis for smooth scrolling (~3KB), only if it does not conflict with the About page
  drum-scroll.
- Do NOT add: Three.js, Framer Motion, React-based libraries, or any big UI component library.
  Hand-build the components.
- Build a reusable `ProjectCard.svelte` and keep project data in a typed data file
  (e.g. `src/lib/data/projects.ts`).

## Performance and quality

- Images: webp, `loading="lazy"` (eager for the first 2 cards), explicit `width`/`height` or
  `aspect-ratio` to avoid layout shift, `decoding="async"`.
- Animate only `transform` and `opacity` (and `filter` sparingly). No layout-thrashing animations.
- Keyboard accessible: cards focusable, visible focus ring, hover reveals also trigger on focus.
- On touch devices (`hover: none`): show description and arrow button by default, no tilt, no
  hover-only information.
- Full light/dark theme support using the existing toggle and tokens. Card text stays white over
  the image overlay in both themes.
- Semantic HTML (`<main>`, `<ul>/<li>` or `<article>` for cards), alt text on images.
- Target Lighthouse Performance 90+ and no console errors.

## Project data

Image path pattern: `/assets/projects/<slug>/<slug>-<n>.webp` (2-7 screenshots per project).

1. `tsa` — "Taktik Sejahtera Abadi", "Company Profile & CMS", live,
   https://taktikgroup.co.id/, 2 images. Full-stack company profile for a construction & property
   company with an integrated CMS admin panel. Tech: SvelteKit, PostgreSQL, Drizzle ORM,
   Tailwind CSS, GSAP.
2. `bcs` — "BCS x PSS Sleman", "Fan Platform", live, https://bcsxpss.com/, 3 images. Production
   fan engagement platform with a Laravel CMS and CI/CD deploy. Tech: Next.js, Laravel,
   GitHub Actions.
3. `css` — "CSS", "E-Commerce Platform", live, https://curvasudshop.com/, 3 images. Tech: TODO.
4. `sia-asrama` — "SIA Komplek M", "Dormitory Information System", live,
   https://www.komplekm.my.id/, 2 images. Personal project for my own dormitory. Tech: TODO.
5. `nutrify` — "Nutrify", "Health Food Landing Page", live, https://nutrifyy.vercel.app/, 3 images.
   Business plan competition website. Tech: SvelteKit, Tailwind CSS.
6. `origin` — "Origin Entertainment", "Event Platform", PRIVATE (link to `/contact`), 2 images. CMS
   for a music event organizer. Tech: Laravel, Next.js.
7. `wise` — "Wise", "AI Wound Identification System", source code
   https://github.com/muhafiq/wise, 7 images (use max 4 in the slideshow). Bangkit capstone, cloud
   backend. Tech: TODO.
8. `kpop` — "K-Pop Song Ranking Classifier", PRIVATE (link to `/contact`), no real images yet (use
   the generated fallback). Tech: TODO.

## Output format

1. First list the files you will create or change, then wait for nothing and proceed.
2. Provide complete code for each file (no "rest of the code here" placeholders).
3. Briefly explain how to add a new project and how to tune the animations (tilt strength, stagger,
   slideshow interval).
4. Mention any assumptions you made about my existing code.
