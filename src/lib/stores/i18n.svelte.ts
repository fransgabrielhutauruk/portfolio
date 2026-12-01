export type Locale = 'en' | 'id';

const STORAGE_KEY = 'frans-portfolio-locale';

let currentLocale = $state<Locale>('en');

export const i18n = {
	get locale(): Locale {
		return currentLocale;
	},
	setLocale(next: Locale) {
		currentLocale = next;
		if (typeof window !== 'undefined') {
			try {
				window.localStorage.setItem(STORAGE_KEY, next);
			} catch {
				// Ignore storage access errors (e.g. private browsing restrictions)
			}
		}
	},
	initLocale() {
		if (typeof window === 'undefined') return;
		try {
			const saved = window.localStorage.getItem(STORAGE_KEY);
			if (saved === 'en' || saved === 'id') {
				currentLocale = saved;
			}
		} catch {
			// Ignore storage access errors and keep default 'en'
		}
	}
};
