<script>
	import Waves from '$lib/components/organisms/Waves.svelte';
	import Header from '$lib/components/organisms/Header.svelte';
	import Footer from '$lib/components/organisms/Footer.svelte';

	import { description, image, keywords, title, siteBaseUrl } from '$lib/data/meta';
	import { page } from '$app/stores';
</script>

<svelte:head>
	{#if $page.url.pathname === '/'}
		<link rel="canonical" href={siteBaseUrl} />
	{/if}
	<meta name="author" content="José Gustavo Coelho" />
	<meta name="keywords" content={keywords.join(', ')} />

	<meta name="description" content={description} />
	<meta property="og:description" content={description} />
	<meta name="twitter:description" content={description} />

	<title>{title}</title>
	<meta property="og:title" content={title} />
	<meta name="twitter:title" content={title} />

	<meta property="og:type" content="website" />
	<meta property="og:url" content={siteBaseUrl} />
	<meta property="og:site_name" content="José Gustavo Coelho" />

	<meta property="og:image" content={image} />
	<meta name="twitter:image" content={image} />

	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<a class="skip-link" href="#main-content">Skip to content</a>

<Waves />

<Header />

<main id="main-content" tabindex="-1">
	<slot />
</main>

<Footer />

<style lang="scss">
	.skip-link {
		position: absolute;
		top: -100px;
		left: 16px;
		z-index: 100;
		padding: 10px 16px;
		border-radius: 8px;
		background: var(--color--primary);
		color: var(--color--page-background);
		font-weight: 700;
		text-decoration: none;
		transition: top 0.2s ease;

		&:focus {
			top: 16px;
		}
	}
</style>
