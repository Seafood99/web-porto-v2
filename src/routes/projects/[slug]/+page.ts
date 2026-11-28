import { error } from '@sveltejs/kit';
import { projects } from '$lib/data';
import { projectCards } from '$lib/projects';

export const prerender = true;

export function entries() {
	return projects.map((project) => ({ slug: project.slug }));
}

export function load({ params }) {
	const project = projects.find((entry) => entry.slug === params.slug);
	if (!project) error(404, 'Project not found');

	const index = projectCards.findIndex((card) => card.slug === params.slug);

	return {
		project,
		card: index >= 0 ? projectCards[index] : undefined,
		previous: index > 0 ? projectCards[index - 1] : null,
		next: index >= 0 && index < projectCards.length - 1 ? projectCards[index + 1] : null
	};
}
