<script lang="ts">
	import Logo from '$lib/components/atoms/Logo.svelte';
	import ThemeToggle from '$lib/components/molecules/ThemeToggle.svelte';

	export let showBackground = false;

	const links = [
		{ href: '/#about', label: 'About' },
		{ href: '/#research', label: 'Research' },
		{ href: '/#publications', label: 'Publications' },
		{ href: '/#teaching', label: 'Teaching' },
		{ href: '/#contact', label: 'Contact' }
	];
</script>

<header class:has-background={showBackground}>
	<nav class="container">
		<a class="logo" href="/" aria-label="José Gustavo Coelho — home">
			<Logo />
		</a>
		<div class="links">
			{#each links as link}
				<a href={link.href}>{link.label}</a>
			{/each}
			<ThemeToggle />
		</div>
	</nav>
</header>

<style lang="scss">
	@import '$lib/scss/breakpoints.scss';

	header {
		position: relative;
		z-index: 5;
		padding: 26px 0;

		@include for-phone-only {
			padding: 18px 0;
		}

		&.has-background {
			background: linear-gradient(
				60deg,
				var(--color--waves-start) 0%,
				var(--color--waves-end) 100%
			);
		}

		.container {
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: 24px;
			flex-wrap: wrap;
		}

		.logo {
			height: 44px;
			flex: 0 0 auto;
			display: flex;
			align-items: center;
			text-decoration: none;
		}

		a {
			color: var(--color--text);
		}

		.links {
			display: flex;
			align-items: center;
			justify-content: flex-end;
			flex-wrap: wrap;
			gap: 8px 22px;

			a {
				font-size: 0.86rem;
				font-weight: 600;
				text-decoration: none;
				position: relative;

				&::after {
					content: '';
					position: absolute;
					left: 0;
					right: 0;
					bottom: -4px;
					height: 2px;
					background: var(--color--secondary);
					transform: scaleX(0);
					transform-origin: left;
					transition: transform 0.2s ease;
				}

				&:hover {
					color: var(--color--accent);

					&::after {
						transform: scaleX(1);
					}
				}
			}

			@include for-phone-only {
				gap: 8px 14px;

				a {
					font-size: 0.78rem;
				}
			}
		}
	}
</style>
