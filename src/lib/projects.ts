import { projects as sourceProjects } from '$lib/data';
import type { TechKey } from '$lib/tech';

export type ProjectStatus = 'live' | 'private' | 'source';

export interface ProjectCardData {
	slug: string;
	name: string;
	subtitle: string;
	description: string;
	status: ProjectStatus;
	/** Public destination for the top-right action. Private projects have none. */
	externalUrl?: string;
	externalLabel?: string;
	tech: TechKey[];
	images: string[];
	caseStudy: string;
	featured?: boolean;
}

interface CardMeta {
	name: string;
	subtitle: string;
	status: ProjectStatus;
	imageCount: number;
}

/**
 * Listing-only metadata. The long-form facts (description, tags, links) stay in
 * `src/lib/data.ts` so the case-study pages and this grid never disagree.
 */
const meta: Record<string, CardMeta> = {
	tsa: {
		name: 'Taktik Sejahtera Abadi',
		subtitle: 'Company Profile & CMS',
		status: 'live',
		imageCount: 2
	},
	bcs: {
		name: 'BCS x PSS Sleman',
		subtitle: 'Fan Platform',
		status: 'live',
		imageCount: 3
	},
	css: {
		name: 'CSS',
		subtitle: 'E-Commerce Platform',
		status: 'live',
		imageCount: 3
	},
	'sia-asrama': {
		name: 'SIA Komplek M',
		subtitle: 'Dormitory Information System',
		status: 'live',
		imageCount: 2
	},
	nutrify: {
		name: 'Nutrify',
		subtitle: 'Health Food Landing Page',
		status: 'live',
		imageCount: 3
	},
	origin: {
		name: 'Origin Entertainment',
		subtitle: 'Event Platform',
		status: 'private',
		imageCount: 2
	},
	wise: {
		name: 'Wise',
		subtitle: 'AI Wound Identification System',
		status: 'source',
		imageCount: 7
	},
	kpop: {
		name: 'K-Pop Song Ranking Classifier',
		subtitle: 'Song Popularity Model',
		status: 'private',
		imageCount: 0
	}
};

/** Bento order: featured first, wide second, then the one-cell cards. */
const order = ['tsa', 'bcs', 'css', 'sia-asrama', 'nutrify', 'origin', 'wise', 'kpop'];

function imageSet(slug: string, count: number): string[] {
	return Array.from(
		{ length: count },
		(_, index) => `/assets/projects/${slug}/${slug}-${index + 1}.webp`
	);
}

export const projectCards: ProjectCardData[] = order.map((slug, index) => {
	const source = sourceProjects.find((project) => project.slug === slug);
	if (!source) throw new Error(`Missing project data for "${slug}"`);

	const card = meta[slug];
	const isPrivate = card.status === 'private';

	return {
		slug,
		name: card.name,
		subtitle: card.subtitle,
		description: source.desc,
		status: card.status,
		externalUrl: isPrivate ? undefined : source.link,
		externalLabel: card.status === 'source' ? 'View source' : isPrivate ? undefined : 'Visit site',
		tech: source.tags,
		images: imageSet(slug, card.imageCount),
		caseStudy: `/projects/${slug}/`,
		featured: index === 0
	};
});

export const liveProjectCount = projectCards.filter(
	(project) => project.status === 'live'
).length;
