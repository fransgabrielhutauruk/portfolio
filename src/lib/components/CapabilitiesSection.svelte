<script lang="ts">
	import { Plus, Code2, X } from 'lucide-svelte';
	import { getPortfolioData } from '$lib/data/portfolio';
	import { getUiText } from '$lib/data/ui';
	import { i18n } from '$lib/stores/i18n.svelte';
	import { reveal } from '$lib/actions/reveal';

	let data = $derived(getPortfolioData(i18n.locale));
	let capabilities = $derived(data.capabilities);
	let ui = $derived(getUiText(i18n.locale));

	// Default first row expanded
	let activeId = $state<string | null>('cap-backend');

	function toggleRow(id: string) {
		activeId = activeId === id ? null : id;
	}

	function handleRowMouseEnter(id: string) {
		if (typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
			activeId = id;
		}
	}
</script>

<section
	id="capabilities"
	aria-label={ui.capabilities.sectionAria}
	class="relative overflow-x-clip bg-[#09090b] px-4 py-20 sm:px-8 sm:py-28"
>
	<div class="section-divider" aria-hidden="true"></div>

	<div class="mx-auto max-w-[1380px]">
		<!-- Section Header with Giant Watermark -->
		<div class="relative py-4">
			<span
				aria-hidden="true"
				class="watermark-title watermark-parallax block text-[clamp(3.4rem,10.5vw,9.2rem)] uppercase tracking-tighter"
			>
				CAPABILITIES
			</span>
			<div class="relative -mt-6 sm:-mt-12 flex flex-wrap items-end justify-between gap-4">
				<h2
					use:reveal={{ delay: 0, y: 20 }}
					class="font-display text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-100"
				>
					<span class="text-emerald-400">/</span>{ui.capabilities.heading}
				</h2>
			</div>
		</div>

		<!-- Full-Width Horizontal Interactive Rows -->
		<div role="list" class="mt-12 flex flex-col gap-3">
			{#each capabilities as item, index (item.id)}
				{@const isOpen = activeId === item.id}
				<div
					role="listitem"
					use:reveal={{ delay: index * 70 }}
					class="rounded-3xl border px-4 py-5 sm:px-8 sm:py-7 transition-colors duration-300 {isOpen
						? 'border-emerald-500/40 bg-gradient-to-r from-[#0d1915] via-[#101c18] to-[#0c1317] shadow-[0_20px_60px_rgba(16,185,129,0.12)]'
						: 'border-white/10 bg-white/[0.015] hover:border-white/20 hover:bg-white/[0.03]'}"
					onmouseenter={() => handleRowMouseEnter(item.id)}
				>
					<button
						type="button"
						onclick={() => toggleRow(item.id)}
						aria-expanded={isOpen}
						class="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
					>
						<div class="flex flex-wrap items-baseline gap-2.5 sm:gap-5">
							<span class="font-mono-code text-xs sm:text-sm font-semibold text-emerald-400">
								/{item.code}
							</span>
							<h3
								class="font-display text-lg sm:text-3xl lg:text-4xl font-bold tracking-tight transition-colors duration-200 {isOpen
									? 'text-zinc-100'
									: 'text-zinc-300 hover:text-zinc-100'}"
							>
								{item.title}
							</h3>
						</div>

						<div class="flex items-center gap-3 shrink-0">
							<span
								class="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border transition-all duration-300 {isOpen
									? 'border-emerald-400/50 bg-emerald-500 text-zinc-950 rotate-0'
									: 'border-white/15 bg-zinc-900 text-zinc-300'}"
							>
								{#if isOpen}
									<X class="h-4 w-4 sm:h-5 sm:w-5" />
								{:else}
									<Plus class="h-4 w-4 sm:h-5 sm:w-5" />
								{/if}
							</span>
						</div>
					</button>

					<!-- Smooth CSS Grid Accordion Content (Stays Mounted to Prevent Reflow & Logo Flicker on Mobile) -->
					<div
						aria-hidden={!isOpen}
						class="grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] {isOpen
							? 'grid-rows-[1fr] opacity-100'
							: 'grid-rows-[0fr] opacity-0 pointer-events-none'}"
					>
						<div class="overflow-hidden">
							<div class="mt-5 sm:mt-6 border-t border-white/10 pt-5 sm:pt-6">
								<p class="max-w-3xl text-sm sm:text-base leading-relaxed text-zinc-300">
									{item.description}
								</p>

								<!-- Skill Badges with Official Technology Logos -->
								<div class="mt-5 sm:mt-6 flex flex-wrap gap-2 sm:gap-3">
									{#each item.skills as skill}
										<span
											class="group/skill inline-flex items-center gap-2 sm:gap-2.5 rounded-2xl border border-white/12 bg-zinc-950/85 px-3.5 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-medium text-zinc-100 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-zinc-900 hover:text-emerald-300"
										>
											{#if skill.logo}
												<img
													src={skill.logo}
													alt=""
													loading="lazy"
													width="20"
													height="20"
													class="h-4 w-4 sm:h-5 sm:w-5 shrink-0 object-contain transition-transform duration-200 group-hover/skill:scale-110"
												/>
											{:else}
												<Code2 class="h-4 w-4 shrink-0 text-emerald-400" />
											{/if}
											<span>{skill.name}</span>
										</span>
									{/each}
								</div>
							</div>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
