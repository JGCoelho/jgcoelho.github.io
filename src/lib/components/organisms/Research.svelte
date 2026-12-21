<script lang="ts">
	import { researchAreas } from '$lib/data/profile';
</script>

<section id="research" class="research">
	<div class="container">
		<div class="section-heading">
			<p class="kicker">Research</p>
			<h2>Algebra, finite fields, and their applications</h2>
			<p class="section-intro">
				My research combines structural questions in algebra and number theory with concrete
				applications in coding theory and cryptography.
			</p>
		</div>

		<div class="research-grid">
			{#each researchAreas as area}
				<article class="research-card accent-{area.accent}">
					<div class="accent-bar" aria-hidden="true"></div>
					<h3>{area.title}</h3>
					<p>{area.description}</p>
					<ul class="tags" aria-label="Topics">
						{#each area.tags as tag}
							<li>{tag}</li>
						{/each}
					</ul>
				</article>
			{/each}
		</div>
	</div>
</section>

<style lang="scss">
	@import '$lib/scss/breakpoints.scss';

	.research {
		padding: 52px 0 58px;
		background: linear-gradient(
			180deg,
			transparent 0%,
			rgba(var(--color--secondary-rgb), 0.06) 100%
		);
	}

	.section-heading {
		margin-bottom: 28px;

		.kicker {
			margin: 0 0 6px;
			color: var(--color--accent);
			font-size: 0.78rem;
			font-weight: 700;
			letter-spacing: 0.12em;
			text-transform: uppercase;
		}

		h2 {
			margin: 0 0 10px;
			color: var(--color--text);
		}

		.section-intro {
			margin: 0;
			max-width: 680px;
			color: var(--color--text-shade);
			line-height: 1.65;
		}
	}

	.research-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 20px;

		@include for-tablet-landscape-down {
			grid-template-columns: 1fr;
		}
	}

	.research-card {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 12px;
		padding: 26px 24px 22px;
		border-radius: 16px;
		background: var(--color--card-background);
		border: 1px solid rgba(var(--color--primary-rgb), 0.14);
		box-shadow: var(--card-shadow);
		overflow: hidden;
		transition: transform 0.25s ease, box-shadow 0.25s ease;

		&:hover {
			transform: translateY(-3px);
			box-shadow: var(--card-shadow-hover);
		}

		.accent-bar {
			position: absolute;
			top: 0;
			left: 0;
			right: 0;
			height: 4px;
		}

		&.accent-olive .accent-bar {
			background: var(--color--primary);
		}
		&.accent-pink .accent-bar {
			background: var(--color--secondary);
		}
		&.accent-purple .accent-bar {
			background: var(--color--accent);
		}

		h3 {
			margin: 0;
			font-size: 1.16rem;
			line-height: 1.35;
			color: var(--color--text);
		}

		p {
			margin: 0;
			font-size: 0.92rem;
			line-height: 1.65;
			color: var(--color--text-shade);
			flex: 1;
		}

		.tags {
			list-style: none;
			margin: 6px 0 0;
			padding: 0;
			display: flex;
			flex-wrap: wrap;
			gap: 7px;

			li {
				margin: 0;
				padding: 4px 10px;
				border-radius: 999px;
				font-size: 0.74rem;
				font-weight: 600;
				background: var(--color--primary-tint);
				color: var(--color--primary);
			}

			li::marker {
				content: '';
			}
		}

		&.accent-pink .tags li {
			background: var(--color--secondary-tint);
			color: var(--color--accent);
		}

		&.accent-purple .tags li {
			background: var(--color--accent-tint);
			color: var(--color--accent);
		}
	}
</style>
