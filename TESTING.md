# Testing

Cross-device smoke tests (mobile-first) plus Lighthouse. Both run against the
production build via `vite preview`.

## One-time setup

```bash
bun install
npx playwright install chromium   # install the matching Playwright browser
```

If the bundled browser version does not match, point Playwright at an existing
Chromium instead of reinstalling:

```bash
PLAYWRIGHT_CHROMIUM_EXECUTABLE=/path/to/chrome bun run test:e2e
```

## Playwright smoke tests

```bash
bun run test:e2e       # builds, previews, runs the suite
bun run test:e2e:ui    # interactive UI mode
```

The suite runs every check across four device profiles: `mobile-360`,
`iphone` (390×844), `tablet` (768×1024), and `desktop` (1440×900).

What it verifies:

- Every route (`/`, `/about`, `/projects`, a case study, `/contact`) and all
  eight case studies load with **HTTP < 400**.
- **No console errors or uncaught exceptions**, and **no failed same-origin
  requests** (catches broken images / 404 assets).
- **No horizontal overflow** and **no broken images** after scrolling.
- Mobile hamburger menu, dark-mode toggle, and menu navigation work.
- The pinned scroll sections actually advance (`ContactFlood` progress,
  `DrumScroll` turn).

## Lighthouse

```bash
# Requires a real Chrome/Chromium. Point CHROME_PATH at it if not auto-detected.
CHROME_PATH=/path/to/google-chrome bun run test:lighthouse
```

Reports are written to `.lighthouseci/` (HTML + JSON).

> **Note on performance scores:** the site renders an animated WebGL shader. On a
> GPU-less CI runner Lighthouse falls back to software rendering (SwiftShader),
> which inflates Total Blocking Time enormously and tanks the performance score.
> Treat **accessibility, best-practices and SEO** as the meaningful gates in this
> environment; measure real performance on a physical device with a GPU. The
> performance/TBT assertions are set to `warn` (non-failing) in `lighthouserc.json`.

Current baseline (software-GL runner): a11y 100, best-practices 100, SEO 100 on
all pages; CLS ≈ 0.
