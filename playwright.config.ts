import { defineConfig } from '@playwright/test';

/**
 * Cross-device smoke tests, mobile-first.
 *
 * The suite runs against the production build via `vite preview`.
 * Set PLAYWRIGHT_CHROMIUM_EXECUTABLE to point at a specific Chromium if the
 * bundled one is not installed (e.g. `npx playwright install chromium` is the
 * normal path; the env var is a fallback for constrained environments).
 */
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
const PORT = 4173;

export default defineConfig({
	testDir: './tests',
	timeout: 45_000,
	expect: { timeout: 8_000 },
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 1 : 0,
	// The page hosts a WebGL shader; keep concurrency modest so software-GL
	// runners don't starve each other and produce false timeouts.
	workers: 2,
	reporter: [['list']],
	use: {
		baseURL: `http://127.0.0.1:${PORT}`,
		trace: 'on-first-retry',
		...(executablePath ? { launchOptions: { executablePath } } : {})
	},
	projects: [
		{
			name: 'mobile-360',
			use: { viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }
		},
		{
			name: 'iphone',
			use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 3 }
		},
		{
			name: 'tablet',
			use: { viewport: { width: 768, height: 1024 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }
		},
		{
			name: 'desktop',
			use: { viewport: { width: 1440, height: 900 } }
		}
	],
	webServer: {
		command: `bun run build && bun run preview --port ${PORT} --host 127.0.0.1`,
		url: `http://127.0.0.1:${PORT}/`,
		reuseExistingServer: !process.env.CI,
		timeout: 120_000
	}
});
