<script>
	export let animated = true;
</script>

<div class="logo" class:animated aria-label="José Gustavo Coelho — home">
	<span class="monogram" aria-hidden="true">JG</span>
	<span class="name">José Gustavo Coelho</span>
</div>

<style lang="scss">
	@import '$lib/scss/breakpoints.scss';

	.logo {
		width: auto;
		height: 100%;
		display: flex;
		gap: 14px;
		align-items: center;

		@include for-phone-only {
			gap: 10px;
		}

		.monogram {
			display: grid;
			place-items: center;
			width: 42px;
			height: 42px;
			border-radius: 50%;
			background: var(--color--primary-tint);
			border: 1px solid rgba(var(--color--primary-rgb), 0.28);
			color: var(--color--primary);
			font-family: var(--font--title);
			font-weight: 700;
			font-size: 0.82rem;
			letter-spacing: 0.04em;
			transition: all 0.25s ease;

			@include for-phone-only {
				width: 36px;
				height: 36px;
				font-size: 0.72rem;
			}
		}

		.name {
			font-family: var(--font--title);
			font-weight: 700;
			font-size: 1.02rem;
			color: var(--color--text);
			white-space: nowrap;
			transition: color 0.25s ease;

			@include for-phone-only {
				font-size: 0.9rem;
			}
		}

		&:hover {
			.monogram {
				background: var(--color--secondary-tint);
				border-color: rgba(var(--color--secondary-rgb), 0.4);
				color: var(--color--accent);
			}

			.name {
				color: var(--color--primary);
			}
		}
	}
</style>
