<script lang="ts">
	import { onMount } from 'svelte';
	import { dev } from '$app/environment';
	import { injectAnalytics } from '@vercel/analytics/sveltekit';
	import { injectSpeedInsights } from '@vercel/speed-insights/sveltekit';
	import '../app.css';
	import CursorDot from '$lib/components/CursorDot.svelte';
	import { i18n } from '$lib/stores/i18n.svelte';
	import { getUiText } from '$lib/data/ui';

	injectAnalytics({ mode: dev ? 'development' : 'production' });
	injectSpeedInsights();

	let { children } = $props();

	onMount(() => {
		i18n.initLocale();
	});

	$effect(() => {
		const locale = i18n.locale;
		const ui = getUiText(locale);
		document.documentElement.lang = locale;
		document.title = ui.meta.title;
		const descMeta = document.querySelector('meta[name="description"]');
		if (descMeta) {
			descMeta.setAttribute('content', ui.meta.description);
		}
	});
</script>

<CursorDot />
{@render children()}
