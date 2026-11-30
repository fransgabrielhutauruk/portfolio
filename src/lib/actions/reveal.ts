export interface RevealOptions {
	delay?: number;
	y?: number;
}

const trackedNodes = new Set<HTMLElement>();
let listenersAttached = false;
let rafId = 0;

function syncNode(node: HTMLElement) {
	const rect = node.getBoundingClientRect();
	const vh = window.innerHeight;

	if (rect.top >= vh) {
		if (!node.classList.contains('reveal-pending')) {
			node.classList.remove('reveal-visible');
			node.classList.add('reveal-pending');
		}
	} else if (rect.bottom <= 0 || rect.top <= vh - 16) {
		if (!node.classList.contains('reveal-visible')) {
			node.classList.remove('reveal-pending');
			node.classList.add('reveal-visible');
		}
	}
}

function syncAllTrackedNodes() {
	for (const node of trackedNodes) {
		syncNode(node);
	}
}

function scheduleSync() {
	cancelAnimationFrame(rafId);
	rafId = requestAnimationFrame(syncAllTrackedNodes);
}

/**
 * Downward-only repeating scroll reveal action using IntersectionObserver
 * plus a RAF-throttled scroll sync. Elements above the viewport remain visible
 * so upward scrolling never replays animations, while elements exiting below the
 * bottom edge reset offscreen so every subsequent downward scroll replays cleanly.
 */
export function reveal(node: HTMLElement, options: RevealOptions = {}) {
	const { delay = 0, y = 22 } = options;

	if (
		typeof window === 'undefined' ||
		!('IntersectionObserver' in window) ||
		!window.matchMedia('(prefers-reduced-motion: no-preference)').matches
	) {
		return;
	}

	node.style.setProperty('--reveal-delay', `${delay}ms`);
	node.style.setProperty('--reveal-y', `${y}px`);
	node.classList.add('reveal-item');

	const initialRect = node.getBoundingClientRect();
	if (initialRect.top > window.innerHeight - 16) {
		node.classList.add('reveal-pending');
	} else {
		node.classList.add('reveal-visible');
	}

	const enterObserver = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					node.classList.remove('reveal-pending');
					node.classList.add('reveal-visible');
				}
			}
		},
		{ threshold: 0.01, rootMargin: '0px 0px -16px 0px' }
	);

	const exitObserver = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) {
					syncNode(node);
				}
			}
		},
		{ threshold: 0, rootMargin: '0px 0px 0px 0px' }
	);

	trackedNodes.add(node);
	enterObserver.observe(node);
	exitObserver.observe(node);

	if (!listenersAttached) {
		window.addEventListener('scroll', scheduleSync, { passive: true });
		window.addEventListener('resize', scheduleSync, { passive: true });
		listenersAttached = true;
	}

	return {
		destroy() {
			enterObserver.disconnect();
			exitObserver.disconnect();
			trackedNodes.delete(node);
			if (trackedNodes.size === 0 && listenersAttached) {
				cancelAnimationFrame(rafId);
				window.removeEventListener('scroll', scheduleSync);
				window.removeEventListener('resize', scheduleSync);
				listenersAttached = false;
			}
		}
	};
}
