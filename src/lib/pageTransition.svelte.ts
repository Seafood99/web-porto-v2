import { goto } from '$app/navigation';
import { getLenis } from '$lib/scroll';

export const pageTransition = $state({ active: false });

export function transitionTo(href: string, event?: MouseEvent) {
	if (event) {
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
		event.preventDefault();
	}

	if (pageTransition.active || typeof window === 'undefined') return;

	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
		void goto(href);
		return;
	}

	pageTransition.active = true;

	setTimeout(() => {
		void (async () => {
			await goto(href);
			const lenis = getLenis();
			lenis?.resize();
			lenis?.scrollTo(0, { immediate: true, force: true });
		})();
	}, 620);
}
