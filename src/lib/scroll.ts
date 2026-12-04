import type Lenis from 'lenis';

let instance: Lenis | undefined;

export function setLenis(next: Lenis | undefined) {
	instance = next;
}

export function getLenis(): Lenis | undefined {
	return instance;
}
