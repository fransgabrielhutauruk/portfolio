<script lang="ts">
	import Navbar from '$lib/components/Navbar.svelte';
	import HeroSection from '$lib/components/HeroSection.svelte';
	import AboutSection from '$lib/components/AboutSection.svelte';
	import ExperienceSection from '$lib/components/ExperienceSection.svelte';
	import WorkSection from '$lib/components/WorkSection.svelte';
	import CapabilitiesSection from '$lib/components/CapabilitiesSection.svelte';
	import CertificationsSection from '$lib/components/CertificationsSection.svelte';
	import ContactSection from '$lib/components/ContactSection.svelte';
</script>

<div class="relative min-h-screen bg-[#09090b] text-zinc-100">
	<Navbar />

	<main class="relative">
		<HeroSection />
		<AboutSection />
		<ExperienceSection />
		<WorkSection />
		<CapabilitiesSection />
		<CertificationsSection />
	</main>

	<ContactSection />
</div>
