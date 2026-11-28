import type { CaseStudyGalleryItem, Project } from '$lib/data';

/**
 * Real pixel dimensions of the vendored screenshots, keyed by file name.
 * Keeping them here lets the browser frames reserve space before the image
 * loads, so the page never shifts.
 */
const dimensions: Record<string, [number, number]> = {
	'bcs-1.webp': [800, 411],
	'bcs-2.webp': [800, 409],
	'bcs-3.webp': [800, 411],
	'css-1.webp': [800, 409],
	'css-2.webp': [800, 411],
	'css-3.webp': [800, 409],
	'nutrify-1.webp': [800, 412],
	'nutrify-2.webp': [800, 411],
	'nutrify-3.webp': [800, 413],
	'origin-1.webp': [800, 424],
	'origin-2.webp': [800, 423],
	'sia-asrama-1.webp': [800, 411],
	'sia-asrama-2.webp': [800, 412],
	'tsa-1.webp': [800, 412],
	'tsa-2.webp': [800, 409],
	'wise-1.webp': [800, 450],
	'wise-2.webp': [800, 450],
	'wise-3.webp': [800, 450],
	'wise-4.webp': [800, 450],
	'wise-5.webp': [800, 450],
	'wise-6.webp': [800, 450],
	'wise-7.webp': [800, 450]
};

export function projectGallery(project: Project): CaseStudyGalleryItem[] {
	return project.images.map((src) => {
		const file = src.split('/').pop() ?? '';
		const [w, h] = dimensions[file] ?? [800, 412];
		return { src, w, h };
	});
}
