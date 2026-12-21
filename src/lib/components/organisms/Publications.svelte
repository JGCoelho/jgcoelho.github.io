<script lang="ts">
	import { publications, profile } from '$lib/data/profile';

	const journalArticles = publications.filter((p) => p.type === 'Journal article');
	const preprints = publications.filter((p) => p.type === 'Preprint');
	const thesis = publications.filter((p) => p.type === 'PhD thesis');
</script>

<section id="publications" class="publications">
	<div class="container">
		<div class="section-heading">
			<p class="kicker">Publications</p>
			<h2>Selected papers and preprints</h2>
			<p class="section-intro">
				Peer-reviewed articles, arXiv preprints, and my doctoral thesis. A complete record is
				available on
				<a href={profile.orcidUrl} target="_blank" rel="noopener noreferrer">ORCID</a> and
				<a href={profile.lattesUrl} target="_blank" rel="noopener noreferrer">Lattes</a>.
			</p>
		</div>

		<div class="pub-group">
			<h3>Journal articles</h3>
			<div class="pub-list">
				{#each journalArticles as pub}
					<article class="pub-item">
						<div class="year">{pub.year}</div>
						<div class="pub-body">
							<h4>
								{#if pub.url}
									<a href={pub.url} target="_blank" rel="noopener noreferrer">{pub.title}</a>
								{:else}
									{pub.title}
								{/if}
							</h4>
							<p class="authors">{pub.authors}</p>
							<p class="venue">{pub.venue}</p>
						</div>
					</article>
				{/each}
			</div>
		</div>

		<div class="pub-group">
			<h3>Preprints</h3>
			<div class="pub-list">
				{#each preprints as pub}
					<article class="pub-item">
						<div class="year">{pub.year}</div>
						<div class="pub-body">
							<h4>
								{#if pub.url}
									<a href={pub.url} target="_blank" rel="noopener noreferrer">{pub.title}</a>
								{:else}
									{pub.title}
								{/if}
							</h4>
							<p class="authors">{pub.authors}</p>
							<p class="venue">{pub.venue}</p>
						</div>
					</article>
				{/each}
			</div>
		</div>

		<div class="pub-group">
			<h3>Doctoral thesis</h3>
			<div class="pub-list">
				{#each thesis as pub}
					<article class="pub-item thesis">
						<div class="year">{pub.year}</div>
						<div class="pub-body">
							<h4>
								{#if pub.url}
									<a href={pub.url} target="_blank" rel="noopener noreferrer">{pub.title}</a>
								{:else}
									{pub.title}
								{/if}
							</h4>
							<p class="authors">{pub.authors}</p>
							<p class="venue">{pub.venue}</p>
							{#if pub.note}
								<p class="note">{pub.note}</p>
							{/if}
						</div>
					</article>
				{/each}
			</div>
		</div>
	</div>
</section>

<style lang="scss">
	@import '$lib/scss/breakpoints.scss';

	.publications {
		padding: 58px 0;
	}

	.section-heading {
		margin-bottom: 30px;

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
			color: var(--color--text-shade);
			line-height: 1.65;
		}
	}

	.pub-group {
		margin-bottom: 28px;

		h3 {
			margin: 0 0 12px;
			font-size: 1.02rem;
			color: var(--color--primary);
			padding-bottom: 7px;
			border-bottom: 1px solid rgba(var(--color--primary-rgb), 0.18);
		}
	}

	.pub-list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.pub-item {
		display: grid;
		grid-template-columns: 68px minmax(0, 1fr);
		gap: 14px;
		padding: 16px 18px;
		border-radius: 12px;
		background: var(--color--card-background);
		border: 1px solid rgba(var(--color--primary-rgb), 0.12);
		box-shadow: 0 2px 10px rgba(43, 40, 32, 0.04);

		@include for-phone-only {
			grid-template-columns: 1fr;
			gap: 6px;
		}

		.year {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			align-self: start;
			height: 30px;
			border-radius: 999px;
			background: var(--color--primary-tint);
			color: var(--color--primary);
			font-size: 0.78rem;
			font-weight: 700;
			letter-spacing: 0.03em;
		}

		&.thesis .year {
			background: var(--color--secondary-tint);
			color: var(--color--accent);
		}

		h4 {
			margin: 0 0 4px;
			font-family: var(--font--title);
			font-size: 1.02rem;
			line-height: 1.42;
			color: var(--color--text);

			a {
				color: inherit;
				text-decoration: none;

				&:hover {
					color: var(--color--primary);
					text-decoration: underline;
				}
			}
		}

		p {
			margin: 0;
			font-size: 0.87rem;
			line-height: 1.5;
		}

		.authors {
			color: var(--color--text);
			font-weight: 500;
		}

		.venue {
			color: var(--color--text-shade);
			font-style: italic;
		}

		.note {
			margin-top: 3px;
			color: var(--color--text-shade);
		}
	}
</style>
