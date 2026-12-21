<script lang="ts">
	import FooterWave from '$lib/icons/footer-wave.svelte';
	import Socials from '$lib/components/molecules/Socials.svelte';
	import ThemeToggle from '$lib/components/molecules/ThemeToggle.svelte';
</script>

<footer>
	<div class="wave">
		<FooterWave />
	</div>
	<div class="content">
		<div class="copyright">
			© {new Date().getFullYear()} José Gustavo Coelho · Mathematics, research & teaching
		</div>
		<div class="credits">
			Built with <a href="https://kit.svelte.dev/" target="_blank" rel="noopener noreferrer"
				>SvelteKit</a
			>; based on a template by <a
				href="https://fantinel.dev?utm_source=site-template"
				target="_blank"
				rel="noopener noreferrer">Matheus Fantinel</a
			>.
		</div>
		<div class="socials">
			<Socials />
			<ThemeToggle />
		</div>
	</div>
</footer>

<style lang="scss">
	footer {
		height: 340px;
		width: 100%;
		background: linear-gradient(60deg, var(--color--waves-start) 0%, var(--color--waves-end) 100%);
		display: grid;
		grid-template-rows: 120px 1fr;

		.content {
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			gap: 15px;
			font-weight: 600;
			text-align: center;
			padding: 0 20px;

			.credits {
				font-weight: 400;
				font-size: 90%;
				color: var(--color--text-shade);
			}

			.socials {
				display: flex;
				align-items: center;
				flex-wrap: wrap;
				justify-content: center;
				gap: 20px;
			}
		}

		a {
			&:hover {
				color: var(--color--accent);
			}
		}
	}
</style>
