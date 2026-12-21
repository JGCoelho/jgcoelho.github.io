<script lang="ts">
	import { appointments, education, talks } from '$lib/data/profile';
</script>

<section id="teaching" class="teaching">
	<div class="container">
		<div class="section-heading">
			<p class="kicker">Teaching & Experience</p>
			<h2>Academic appointments, education, and talks</h2>
		</div>

		<div class="two-columns">
			<div class="column">
				<h3>Academic appointments</h3>
				<div class="timeline">
					{#each appointments as item}
						<article class="timeline-item">
							<div class="item-head">
								<h4>{item.role}</h4>
								<span class="period">{item.period}</span>
							</div>
							<p class="institution">{item.institution}</p>
							{#if item.details.length > 0}
								<ul>
									{#each item.details as detail}
										<li>{detail}</li>
									{/each}
								</ul>
							{/if}
						</article>
					{/each}
				</div>
			</div>

			<div class="column">
				<h3>Education</h3>
				<div class="timeline">
					{#each education as item}
						<article class="timeline-item">
							<div class="item-head">
								<h4>{item.degree}</h4>
								<span class="period">{item.period}</span>
							</div>
							<p class="institution">{item.institution}</p>
							{#if item.details.length > 0}
								<ul>
									{#each item.details as detail}
										<li>{detail}</li>
									{/each}
								</ul>
							{/if}
						</article>
					{/each}
				</div>
			</div>
		</div>

		<div class="talks">
			<h3>Selected talks</h3>
			<div class="talk-list">
				{#each talks as talk}
					<div class="talk-item">
						<span class="talk-year">{talk.year}</span>
						<div>
							<p class="talk-title">{talk.title}</p>
							<p class="talk-event">{talk.event}</p>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<style lang="scss">
	@import '$lib/scss/breakpoints.scss';

	.teaching {
		padding: 58px 0;
		background: linear-gradient(
			180deg,
			rgba(var(--color--primary-rgb), 0.04) 0%,
			transparent 100%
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
			margin: 0;
			color: var(--color--text);
		}
	}

	.two-columns {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 32px;

		@include for-tablet-portrait-down {
			grid-template-columns: 1fr;
		}

		h3 {
			margin: 0 0 14px;
			font-size: 1.02rem;
			color: var(--color--primary);
			padding-bottom: 7px;
			border-bottom: 1px solid rgba(var(--color--primary-rgb), 0.18);
		}
	}

	.timeline {
		display: flex;
		flex-direction: column;
		gap: 18px;
	}

	.timeline-item {
		position: relative;
		padding-left: 16px;
		border-left: 2px solid var(--color--secondary-shade);

		.item-head {
			display: flex;
			align-items: baseline;
			justify-content: space-between;
			gap: 12px;
			flex-wrap: wrap;
		}

		h4 {
			margin: 0;
			font-size: 1rem;
			line-height: 1.4;
			color: var(--color--text);
		}

		.period {
			font-size: 0.76rem;
			font-weight: 700;
			color: var(--color--accent);
			white-space: nowrap;
		}

		.institution {
			margin: 3px 0 7px;
			font-size: 0.88rem;
			font-weight: 600;
			color: var(--color--primary);
			line-height: 1.45;
		}

		ul {
			margin: 0 0 0 18px;
			padding: 0;

			li {
				margin: 4px 0;
				font-size: 0.85rem;
				line-height: 1.55;
				color: var(--color--text-shade);
			}
		}
	}

	.talks {
		margin-top: 36px;

		h3 {
			margin: 0 0 14px;
			font-size: 1.02rem;
			color: var(--color--primary);
			padding-bottom: 7px;
			border-bottom: 1px solid rgba(var(--color--primary-rgb), 0.18);
		}
	}

	.talk-list {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 10px 24px;

		@include for-phone-only {
			grid-template-columns: 1fr;
		}
	}

	.talk-item {
		display: grid;
		grid-template-columns: 48px minmax(0, 1fr);
		gap: 10px;
		align-items: start;
		padding: 10px 0;
		border-bottom: 1px solid rgba(var(--color--primary-rgb), 0.1);

		.talk-year {
			display: inline-flex;
			justify-content: center;
			padding: 3px 0;
			border-radius: 999px;
			background: var(--color--secondary-tint);
			color: var(--color--accent);
			font-size: 0.72rem;
			font-weight: 700;
		}

		.talk-title {
			margin: 0 0 2px;
			font-size: 0.88rem;
			font-weight: 600;
			line-height: 1.4;
			color: var(--color--text);
		}

		.talk-event {
			margin: 0;
			font-size: 0.8rem;
			line-height: 1.45;
			color: var(--color--text-shade);
		}
	}
</style>
