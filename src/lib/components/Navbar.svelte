<script lang="ts">
	import { onMount } from 'svelte';
	import { Menu, X } from 'lucide-svelte';
	import { i18n } from '$lib/stores/i18n.svelte';
	import { getUiText } from '$lib/data/ui';

	type SectionId =
		| 'hero'
		| 'about'
		| 'experience'
		| 'work'
		| 'capabilities'
		| 'certifications'
		| 'contact';

	let ui = $derived(getUiText(i18n.locale));

	let navItems = $derived<{ id: SectionId; label: string; href: string }[]>([
		{ id: 'about', label: ui.nav.items.about, href: '#about' },
		{ id: 'experience', label: ui.nav.items.experience, href: '#experience' },
		{ id: 'work', label: ui.nav.items.work, href: '#work' },
		{ id: 'capabilities', label: ui.nav.items.capabilities, href: '#capabilities' },
		{ id: 'certifications', label: ui.nav.items.certifications, href: '#certifications' },
		{ id: 'contact', label: ui.nav.items.contact, href: '#contact' }
	]);

	let activeSection = $state<SectionId>('hero');
	let mobileMenuOpen = $state(false);

	function scrollToSection(event: MouseEvent, id: SectionId) {
		event.preventDefault();
		mobileMenuOpen = false;
		activeSection = id;

		if (id === 'hero') {
			window.scrollTo({ top: 0, behavior: 'smooth' });
			history.replaceState(null, '', '#hero');
			return;
		}

		const target = document.getElementById(id);
		if (!target) return;

		target.scrollIntoView({ behavior: 'smooth', block: 'start' });
		history.replaceState(null, '', `#${id}`);
	}

	onMount(() => {
		const orderedIds: SectionId[] = [
			'hero',
			'about',
			'experience',
			'work',
			'capabilities',
			'certifications',
			'contact'
		];

		const updateActiveSection = () => {
			if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
				activeSection = 'contact';
				return;
			}

			const triggerLine = window.innerHeight * 0.38;
			let current: SectionId = 'hero';

			for (const id of orderedIds) {
				const el = document.getElementById(id);
				if (!el) continue;
				const rect = el.getBoundingClientRect();
				if (rect.top <= triggerLine) {
					current = id;
				}
			}

			activeSection = current;
		};

		updateActiveSection();
		window.addEventListener('scroll', updateActiveSection, { passive: true });
		window.addEventListener('resize', updateActiveSection, { passive: true });

		return () => {
			window.removeEventListener('scroll', updateActiveSection);
			window.removeEventListener('resize', updateActiveSection);
		};
	});
</script>

<header class="fixed top-0 left-0 right-0 z-[100] flex flex-col items-center px-4 pt-4 sm:px-8 sm:pt-6 pointer-events-none">
	<!-- Centered Floating Pill Navbar -->
	<div
		class="pointer-events-auto flex w-full max-w-[400px] md:w-auto md:max-w-none items-center justify-between md:justify-center gap-2 md:gap-2.5 lg:gap-4 xl:gap-5 rounded-full border border-white/10 bg-zinc-950/80 px-3.5 py-2 md:px-4 lg:px-5 md:py-2 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.65)] transition-all duration-300"
	>
		<!-- Brand "Frans." -> Kembali ke Hero Section -->
		<a
			href="#hero"
			onclick={(e) => scrollToSection(e, 'hero')}
			aria-current={activeSection === 'hero' ? 'page' : undefined}
			class="font-display group relative inline-flex shrink-0 items-center rounded-full px-2 lg:px-2.5 py-1 text-lg lg:text-xl font-extrabold tracking-tight transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-emerald-400 focus-visible:outline-offset-2 {activeSection ===
			'hero'
				? 'text-white'
				: 'text-zinc-200 hover:text-white'}"
		>
			<span>Frans</span><span
				class="text-emerald-400 transition-transform duration-300 group-hover:scale-125"
				>.</span
			>
		</a>

		<!-- Subtle Vertical Divider (Desktop) -->
		<span class="hidden md:block h-4 w-px shrink-0 bg-white/10" aria-hidden="true"></span>

		<!-- Desktop Navigation Links -->
		<nav class="hidden md:flex items-center gap-0.5 lg:gap-1 text-[13px] lg:text-sm font-medium" aria-label={ui.nav.primaryAria}>
			{#each navItems as item}
				{@const isActive = activeSection === item.id}
				<a
					href={item.href}
					onclick={(e) => scrollToSection(e, item.id)}
					aria-current={isActive ? 'page' : undefined}
					class="relative whitespace-nowrap rounded-full px-2.5 lg:px-3.5 xl:px-4 py-1.5 transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-emerald-400 focus-visible:outline-offset-2 {isActive
						? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 shadow-[0_0_20px_rgba(16,185,129,0.2)]'
						: 'border border-transparent text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'}"
				>
					<span>{item.label}</span>
				</a>
			{/each}
		</nav>

		<!-- Subtle Vertical Divider Before Language Switcher (Desktop) -->
		<span class="hidden md:block h-4 w-px shrink-0 bg-white/10" aria-hidden="true"></span>

		<!-- Right-Side Actions: Segmented EN | ID Language Switcher + Mobile Menu Button -->
		<div class="flex shrink-0 items-center gap-2">
			<div
				role="group"
				aria-label={ui.nav.languageSwitcherAria}
				class="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] p-0.5"
			>
				<button
					type="button"
					onclick={() => i18n.setLocale('en')}
					aria-pressed={i18n.locale === 'en'}
					aria-label="EN — English"
					class="font-mono-code min-h-7 min-w-8 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wider transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-400 focus-visible:outline-offset-2 {i18n.locale ===
					'en'
						? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-[0_0_14px_rgba(16,185,129,0.2)]'
						: 'border border-transparent text-zinc-400 hover:text-zinc-100'}"
				>
					EN
				</button>
				<button
					type="button"
					onclick={() => i18n.setLocale('id')}
					aria-pressed={i18n.locale === 'id'}
					aria-label="ID — Bahasa Indonesia"
					class="font-mono-code min-h-7 min-w-8 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wider transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-400 focus-visible:outline-offset-2 {i18n.locale ===
					'id'
						? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-[0_0_14px_rgba(16,185,129,0.2)]'
						: 'border border-transparent text-zinc-400 hover:text-zinc-100'}"
				>
					ID
				</button>
			</div>

			<!-- Mobile Burger Icon Button -->
			<button
				type="button"
				onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
				aria-expanded={mobileMenuOpen}
				aria-controls="mobile-nav-menu"
				aria-label={mobileMenuOpen ? ui.nav.closeMenuAria : ui.nav.openMenuAria}
				class="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-200 transition hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-400 focus-visible:outline-offset-2"
			>
				{#if mobileMenuOpen}
					<X class="h-4 w-4 text-emerald-400 transition-transform duration-200 rotate-90" />
				{:else}
					<Menu class="h-4 w-4 transition-transform duration-200" />
				{/if}
			</button>
		</div>
	</div>

	<!-- Mobile Dropdown Menu (Smooth Animated Reveal) -->
	<div
		id="mobile-nav-menu"
		class="pointer-events-auto md:hidden mt-2 w-full max-w-[400px] overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/90 backdrop-blur-2xl shadow-[0_16px_48px_rgba(0,0,0,0.75)] transition-all duration-300 ease-out origin-top {mobileMenuOpen
			? 'max-h-80 opacity-100 scale-100 py-2 px-2'
			: 'max-h-0 opacity-0 scale-95 py-0 px-2 border-transparent pointer-events-none'}"
	>
		<nav class="flex flex-col gap-1" aria-label={ui.nav.mobileAria}>
			{#each navItems as item}
				{@const isActive = activeSection === item.id}
				<a
					href={item.href}
					onclick={(e) => scrollToSection(e, item.id)}
					aria-current={isActive ? 'page' : undefined}
					class="flex items-center rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 {isActive
						? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
						: 'border border-transparent text-zinc-300 hover:bg-white/[0.05] hover:text-white'}"
				>
					<span>{item.label}</span>
				</a>
			{/each}
		</nav>
	</div>
</header>
