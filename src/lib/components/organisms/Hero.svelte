<script lang="ts">
	import Button from '$lib/components/atoms/Button.svelte';
	import { profile } from '$lib/data/profile';
</script>

<section id="top" class="hero">
	<div class="container hero-inner">
		<p class="eyebrow">Mathematics · Finite Fields · Coding Theory</p>
		<h1>{profile.name}</h1>
		<p class="subtitle">{profile.role}</p>
		<p class="intro">
			Mathematician and educator with a PhD from UFMG, working on finite fields, number theory,
			coding theory, and cryptography — and teaching mathematics with clarity and care.
		</p>
		<div class="ctas">
			<Button href="#research">Explore my research</Button>
			<Button href="#publications" color="secondary" style="understated">Publications</Button>
		</div>
		<p class="affiliation">{profile.affiliation}</p>
		<div class="keywords" role="list" aria-label="Research keywords">
			<span role="listitem">Finite fields</span>
			<span role="listitem">Number theory</span>
			<span role="listitem">Coding theory</span>
			<span role="listitem">Cryptography</span>
		</div>
	</div>
</section>

<style lang="scss">
	@import '$lib/scss/breakpoints.scss';

	.hero {
		position: relative;
		padding: 70px 0 40px;

		@include for-phone-only {
			padding: 38px 0 26px;
		}

		.hero-inner {
			display: flex;
			flex-direction: column;
			align-items: center;
			text-align: center;
			gap: 16px;
			position: relative;
			z-index: 1;
		}

		.eyebrow {
			margin: 0;
			padding: 7px 16px;
			border-radius: 999px;
			border: 1px solid rgba(var(--color--secondary-rgb), 0.35);
			background: var(--color--secondary-tint);
			color: var(--color--accent);
			font-size: 0.76rem;
			font-weight: 700;
			letter-spacing: 0.11em;
			text-transform: uppercase;
		}

		h1 {
			margin: 4px 0 0;
			font-size: clamp(2.4rem, 6vw, 4rem);
			line-height: 1.08;
			letter-spacing: -0.02em;
			color: var(--color--text);
		}

		.subtitle {
			margin: 0;
			max-width: 720px;
			font-size: 1.16rem;
			font-weight: 600;
			color: var(--color--primary);

			@include for-phone-only {
				font-size: 1rem;
			}
		}

		.intro {
			margin: 2px 0 0;
			max-width: 700px;
			font-size: 1.03rem;
			line-height: 1.65;
			color: var(--color--text-shade);
		}

		.ctas {
			display: flex;
			flex-wrap: wrap;
			align-items: center;
			justify-content: center;
			gap: 12px;
			margin-top: 8px;
		}

		.affiliation {
			margin: 8px 0 0;
			font-size: 0.88rem;
			color: var(--color--text-shade);
		}

		.keywords {
			display: flex;
			flex-wrap: wrap;
			justify-content: center;
			gap: 8px;
			margin-top: 6px;

			span {
				padding: 5px 12px;
				border-radius: 999px;
				background: var(--color--primary-tint);
				color: var(--color--primary);
				font-size: 0.78rem;
				font-weight: 600;
			}
		}
	}
</style>
