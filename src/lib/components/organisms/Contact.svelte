<script lang="ts">
	import Button from '$lib/components/atoms/Button.svelte';
	import Socials from '$lib/components/molecules/Socials.svelte';
	import { profile } from '$lib/data/profile';
</script>

<section id="contact" class="contact">
	<div class="container">
		<div class="contact-card">
			<p class="kicker">Contact</p>
			<h2>Let’s talk about mathematics, teaching, or research</h2>
			<p class="contact-text">
				I am happy to hear from students, colleagues, and collaborators interested in finite
				fields, number theory, coding theory, cryptography, or mathematics education.
			</p>
			<div class="contact-actions">
				<Button href="mailto:{profile.email}">Email me</Button>
				<Socials />
			</div>
			<p class="location">{profile.location}</p>
		</div>
	</div>
</section>

<style lang="scss">
	@import '$lib/scss/breakpoints.scss';

	.contact {
		padding: 30px 0 70px;
	}

	.contact-card {
		position: relative;
		padding: 42px 36px;
		border-radius: 20px;
		text-align: center;
		background:
			radial-gradient(
				circle at top left,
				rgba(var(--color--secondary-rgb), 0.16),
				transparent 45%
			),
			radial-gradient(
				circle at bottom right,
				rgba(var(--color--accent-rgb), 0.12),
				transparent 45%
			),
			var(--color--card-background);
		border: 1px solid rgba(var(--color--primary-rgb), 0.16);
		box-shadow: var(--card-shadow);

		@include for-phone-only {
			padding: 30px 20px;
		}
	}

	.kicker {
		margin: 0 0 6px;
		color: var(--color--accent);
		font-size: 0.78rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	h2 {
		margin: 0 auto 12px;
		max-width: 640px;
		color: var(--color--text);
	}

	.contact-text {
		margin: 0 auto 22px;
		max-width: 620px;
		line-height: 1.65;
		color: var(--color--text-shade);
	}

	.contact-actions {
		display: flex;
		align-items: center;
		justify-content: center;
		flex-wrap: wrap;
		gap: 14px;
	}

	.location {
		margin: 20px 0 0;
		font-size: 0.82rem;
		color: var(--color--text-shade);
	}
</style>
