<script lang="ts">
	import { profile } from '$lib/data/profile';
</script>

<div class="socials">
	<a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" title="GitHub profile">
		GitHub
	</a>
	<a href={profile.orcidUrl} target="_blank" rel="noopener noreferrer" title="ORCID profile">
		ORCID
	</a>
	<a href={profile.lattesUrl} target="_blank" rel="noopener noreferrer" title="Lattes curriculum">
		Lattes
	</a>
</div>

<style lang="scss">
	@import '../../scss/breakpoints.scss';

	.socials {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 10px;

		a {
			display: inline-flex;
			align-items: center;
			padding: 7px 14px;
			border-radius: 999px;
			border: 1px solid rgba(var(--color--primary-rgb), 0.26);
			background: var(--color--primary-tint);
			color: var(--color--primary);
			font-size: 0.84rem;
			font-weight: 600;
			letter-spacing: 0.01em;
			text-decoration: none;
			transition: all 0.2s ease;

			&:hover {
				background: var(--color--secondary-tint);
				border-color: rgba(var(--color--secondary-rgb), 0.42);
				color: var(--color--accent);
				transform: translateY(-1px);
			}
		}
	}
</style>
