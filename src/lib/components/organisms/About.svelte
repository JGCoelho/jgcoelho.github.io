<script lang="ts">
	import Socials from '$lib/components/molecules/Socials.svelte';
	import { profile } from '$lib/data/profile';
</script>

<section id="about" class="about">
	<div class="container">
		<div class="section-heading">
			<p class="kicker">About</p>
			<h2>Mathematics, teaching, and research with purpose</h2>
		</div>

		<div class="about-grid">
			<div class="narrative">
				<p>{profile.summary}</p>
				<p>{profile.researchStatement}</p>
				<div class="profiles">
					<span>Profiles</span>
					<Socials />
				</div>
			</div>

			<aside class="facts-card" aria-label="Academic profile at a glance">
				<h3>At a glance</h3>
				<dl>
					<div>
						<dt>Current position</dt>
						<dd>Professor of Higher Education (Substitute), IFMG — Campus Governador Valadares</dd>
					</div>
					<div>
						<dt>Doctorate</dt>
						<dd>PhD in Mathematics, UFMG (2024)</dd>
					</div>
					<div>
						<dt>Research areas</dt>
						<dd>Algebra · Finite fields · Number theory · Coding theory · Cryptography</dd>
					</div>
					<div>
						<dt>Languages</dt>
						<dd>{profile.languages}</dd>
					</div>
				</dl>
			</aside>
		</div>
	</div>
</section>

<style lang="scss">
	@import '$lib/scss/breakpoints.scss';

	.about {
		padding: 42px 0 60px;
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
			margin: 0;
			max-width: 720px;
			color: var(--color--text);
		}
	}

	.about-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.55fr) minmax(280px, 0.85fr);
		gap: 32px;
		align-items: start;

		@include for-tablet-portrait-down {
			grid-template-columns: 1fr;
		}
	}

	.narrative {
		p {
			margin: 0 0 16px;
			line-height: 1.72;
			color: var(--color--text-shade);
			text-align: left;
		}

		@include for-tablet-portrait-up {
			p {
				text-align: justify;
				hyphens: auto;
			}
		}

		.profiles {
			margin-top: 22px;
			display: flex;
			align-items: center;
			flex-wrap: wrap;
			gap: 12px;

			> span {
				font-size: 0.82rem;
				font-weight: 700;
				text-transform: uppercase;
				letter-spacing: 0.08em;
				color: var(--color--text-shade);
			}
		}
	}

	.facts-card {
		padding: 24px;
		border-radius: 16px;
		background: var(--color--card-background);
		border: 1px solid rgba(var(--color--primary-rgb), 0.16);
		box-shadow: var(--card-shadow);

		h3 {
			margin: 0 0 16px;
			font-size: 1.1rem;
			color: var(--color--primary);
		}

		dl {
			margin: 0;
			display: flex;
			flex-direction: column;
			gap: 14px;
		}

		dt {
			margin-bottom: 3px;
			font-size: 0.72rem;
			font-weight: 700;
			letter-spacing: 0.09em;
			text-transform: uppercase;
			color: var(--color--accent);
		}

		dd {
			margin: 0;
			font-size: 0.9rem;
			line-height: 1.5;
			color: var(--color--text);
		}
	}
</style>
