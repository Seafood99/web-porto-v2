<script lang="ts">
	import Hero from '$lib/components/Hero.svelte';
	import Footer from '$lib/components/Footer.svelte';
</script>

<main class="home">
	<Hero />
	<Footer />
</main>

<style>
	.home {
		position: relative;
		min-height: 100vh;
	}
</style>
