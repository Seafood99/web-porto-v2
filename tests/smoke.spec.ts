import { test, expect, type Page } from '@playwright/test';

const routes = ['/', '/about/', '/projects/', '/projects/tsa/', '/contact/'];
const caseStudies = [
	'tsa',
	'bcs',
	'css',
	'sia-asrama',
	'nutrify',
	'origin',
	'wise',
	'kpop'
];

/** Collect console errors, uncaught exceptions, and failed same-origin requests. */
function watchErrors(page: Page, baseURL: string | undefined) {
	const errors: string[] = [];
	const failed: string[] = [];

	page.on('console', (msg) => {
		if (msg.type() !== 'error') return;
		const text = msg.text();
		// Ignore third-party font/CDN noise so the check works offline too.
		if (/fonts\.(googleapis|gstatic)\.com/.test(text)) return;
		errors.push(text);
	});
	page.on('pageerror', (err) => errors.push(err.message));
	page.on('response', (res) => {
		if (res.status() < 400) return;
		if (baseURL && !res.url().startsWith(baseURL)) return;
		failed.push(`${res.status()} ${res.url()}`);
	});

	return { errors, failed };
}

/** Scroll the whole page so lazy images and IntersectionObservers fire. */
async function scrollThrough(page: Page) {
	await page.evaluate(async () => {
		const step = Math.max(240, Math.floor(window.innerHeight * 0.8));
		for (let y = 0; y < document.body.scrollHeight; y += step) {
			window.scrollTo(0, y);
			await new Promise((r) => requestAnimationFrame(r));
		}
		window.scrollTo(0, document.body.scrollHeight);
		await new Promise((r) => setTimeout(r, 300));
	});
}

async function layoutHealth(page: Page) {
	return page.evaluate(() => ({
		overflowX:
			document.documentElement.scrollWidth - document.documentElement.clientWidth,
		brokenImages: Array.from(document.images)
			.filter((img) => img.complete && img.naturalWidth === 0)
			.map((img) => img.currentSrc || img.src)
	}));
}

test.describe('routes render cleanly', () => {
	for (const route of routes) {
		test(`${route}`, async ({ page, baseURL }) => {
			const { errors, failed } = watchErrors(page, baseURL);

			const response = await page.goto(route, { waitUntil: 'load' });
			expect(response?.status(), 'document status').toBeLessThan(400);
			await page.waitForTimeout(400);
			await scrollThrough(page);

			const { overflowX, brokenImages } = await layoutHealth(page);
			expect(overflowX, 'no horizontal overflow').toBeLessThanOrEqual(1);
			expect(brokenImages, 'no broken images').toEqual([]);
			expect(failed, 'no failed same-origin requests').toEqual([]);
			expect(errors, 'no console errors / uncaught exceptions').toEqual([]);
		});
	}
});

test.describe('mobile interactions', () => {
	test('hamburger menu, theme toggle, and navigation', async ({ page }, testInfo) => {
		test.skip((page.viewportSize()?.width ?? 0) >= 768, 'mobile only');

		const { errors } = watchErrors(page, testInfo.project.use.baseURL as string);
		await page.goto('/', { waitUntil: 'load' });
		await page.waitForTimeout(400);

		await page.locator('.hamburger').click();
		await expect(page.locator('.mobile-menu-overlay')).toBeVisible();

		const wasDark = await page.evaluate(() =>
			document.documentElement.classList.contains('dark')
		);
		await page.locator('.mode-toggle-mobile').click();
		const nowDark = await page.evaluate(() =>
			document.documentElement.classList.contains('dark')
		);
		expect(nowDark).not.toBe(wasDark);

		await Promise.all([
			page.waitForURL('**/about/'),
			page.locator('.mobile-link').first().click()
		]);
		expect(new URL(page.url()).pathname).toBe('/about/');
		expect(errors).toEqual([]);
	});
});

test.describe('pinned scroll sections advance', () => {
	test('contact flood progress (projects page)', async ({ page }) => {
		await page.goto('/projects/', { waitUntil: 'load' });
		await page.waitForTimeout(700);
		const before = await page.evaluate(() =>
			document.querySelector<HTMLElement>('.flood')?.style.getPropertyValue('--p')
		);
		await page.evaluate(async () => {
			document.querySelector<HTMLElement>('.flood')?.scrollIntoView();
			for (let i = 0; i < 30; i++) {
				window.scrollBy(0, 60);
				await new Promise((r) => requestAnimationFrame(r));
			}
		});
		await page.waitForTimeout(150);
		const after = await page.evaluate(() =>
			document.querySelector<HTMLElement>('.flood')?.style.getPropertyValue('--p')
		);
		expect(before).not.toBe(after);
		expect(Number(after)).toBeGreaterThan(0.5);
	});

	test('drum scroll turn (about page)', async ({ page }) => {
		await page.goto('/about/', { waitUntil: 'load' });
		await page.waitForTimeout(700);
		const before = await page.evaluate(() =>
			document.querySelector<HTMLElement>('.drum')?.style.getPropertyValue('--drum-turn')
		);
		await page.evaluate(async () => {
			for (let i = 0; i < 40; i++) {
				window.scrollBy(0, 80);
				await new Promise((r) => requestAnimationFrame(r));
			}
		});
		await page.waitForTimeout(150);
		const after = await page.evaluate(() =>
			document.querySelector<HTMLElement>('.drum')?.style.getPropertyValue('--drum-turn')
		);
		expect(before).not.toBe(after);
		expect(Math.abs(Number.parseFloat(after ?? '0'))).toBeGreaterThan(10);
	});
});

// One test per case study so each gets a fresh page/context. Reusing a single page
// across many navigations lets listeners and the app's scroll-navigation state leak
// between routes, which produces false failures unrelated to the page itself.
test.describe('all case studies', () => {
	for (const slug of caseStudies) {
		test(`${slug} renders without errors or overflow (mobile)`, async ({ page, baseURL }) => {
			test.skip((page.viewportSize()?.width ?? 0) >= 768, 'mobile only');

			const { errors, failed } = watchErrors(page, baseURL);
			const response = await page.goto(`/projects/${slug}/`, { waitUntil: 'load' });
			expect(response?.status(), `${slug} document status`).toBeLessThan(400);

			await page.waitForTimeout(350);
			await scrollThrough(page);

			const { overflowX, brokenImages } = await layoutHealth(page);
			const title = (await page.locator('h1').first().textContent())?.trim() ?? '';
			expect(title.length, `${slug} has a title`).toBeGreaterThan(0);
			expect(title, `${slug} is not the 404 page`).not.toBe('404');
			expect(overflowX, `${slug} no horizontal overflow`).toBeLessThanOrEqual(1);
			expect(brokenImages, `${slug} no broken images`).toEqual([]);
			expect(failed, `${slug} no failed requests`).toEqual([]);
			expect(errors, `${slug} no console errors`).toEqual([]);
		});
	}
});
