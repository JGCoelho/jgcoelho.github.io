<svg
	width="100%"
	height="120"
	viewBox="0 24 150 28"
	preserveAspectRatio="none"
	shape-rendering="auto"
	xmlns="http://www.w3.org/2000/svg"
	xmlns:xlink="http://www.w3.org/1999/xlink"
	class="footer__wave"
	aria-hidden="true"
>
	<defs>
		<path
			id="footer-gentle-wave"
			d="M-160 44c30 0 58-18 88-18s58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
		/>
	</defs>
	<g class="parallax">
		<use
			xlink:href="#footer-gentle-wave"
			x="48"
			y="0"
			fill="rgba(var(--color--page-background-rgb), 0.7)"
		/>
		<use
			xlink:href="#footer-gentle-wave"
			x="48"
			y="3"
			fill="rgba(var(--color--page-background-rgb), 0.5)"
		/>
		<use
			xlink:href="#footer-gentle-wave"
			x="48"
			y="5"
			fill="rgba(var(--color--page-background-rgb), 0.3)"
		/>
		<use
			xlink:href="#footer-gentle-wave"
			x="48"
			y="7"
			fill="var(--color--page-background)"
		/>
	</g>
</svg>

<style lang="scss">
	.footer__wave {
		display: block;
		transform: scale(-1, -1);
	}

	.parallax > use {
		@media screen and (prefers-reduced-motion: no-preference) {
			animation: move-forever 100s cubic-bezier(0.55, 0.5, 0.45, 0.5) infinite;
		}
	}

	.parallax > use:nth-child(1) {
		animation-delay: -8s;
		animation-duration: 28s;
	}
	.parallax > use:nth-child(2) {
		animation-delay: -12s;
		animation-duration: 40s;
	}
	.parallax > use:nth-child(3) {
		animation-delay: -16s;
		animation-duration: 52s;
	}
	.parallax > use:nth-child(4) {
		animation-delay: -20s;
		animation-duration: 80s;
	}

	@keyframes move-forever {
		0% {
			transform: translate3d(-90px, 0, 0);
		}
		100% {
			transform: translate3d(85px, 0, 0);
		}
	}
</style>
