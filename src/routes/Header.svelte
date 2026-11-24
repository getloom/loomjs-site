<script>
	import { page } from '$app/stores';	
	import logo from '$lib/images/loom-logo.svg';
</script>

<header>
	<nav>
		<ul>
			<li aria-current={$page.url.pathname === '/' ? 'page' : undefined}>
				<a href="/">Home</a>
			</li>
			<li aria-current={$page.url.pathname === '/about' ? 'page' : undefined}>
				<a href="/about">About</a>
			</li>
			<li aria-current={$page.url.pathname === '/framework' ? 'page' : undefined}>
				<a href="/framework">Framework</a>
			</li>
			<!-- <li aria-current={$page.url.pathname === '/get-started' ? 'page' : undefined}>
				<a href="/get-started">Start</a>
			</li> -->
			<li aria-current={$page.url.pathname === '/docs' ? 'page' : undefined}>
				<a href="https://github.com/getloom/loom-hub">Docs</a>
			</li>
			<li aria-current={$page.url.pathname === '/roadmap' ? 'page' : undefined}>
				<a href="https://github.com/getloom/loom-hub/issues">Roadmap</a>
			</li>
			<li aria-current={$page.url.pathname === '/login' ? 'page' : undefined}>
				<a href="https://hub.loomjs.dev">Log In</a>
			</li>
		</ul>
	</nav>	
</header>
<img src={logo} alt="Loom" />

<style>
	header {
		display: flex;
		justify-content: center;
	}
	nav {
		display: flex;
		justify-content: center;
		--background: rgba(255, 255, 255, 0.7);
	}
	ul {
		position: relative;
		padding: 0;
		margin: 0;
		height: 3em;
		display: flex;
		justify-content: center;
		align-items: center;
		list-style: none;
		background: var(--background);
		background-size: contain;
	}

	li {
		position: relative;
		height: 100%;
	}

	li[aria-current='page']::before {
		--size: 6px;
		content: '';
		width: 0;
		height: 0;
		position: absolute;
		top: 0;
		left: calc(50% - var(--size));
		border: var(--size) solid transparent;
		border-top: var(--size) solid var(--color-theme-1);
	}

	nav a {
		display: flex;
		height: 100%;
		align-items: center;
		padding: 0 0.5rem;
		color: var(--color-text);
		font-weight: 700;
		font-size: 0.8rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		text-decoration: none;
		transition: color 0.2s linear;
	}

	a:hover {
		color: var(--color-theme-1);
	}

	img {
		display: block;
		width: clamp(80px, 15vw, 140px);
		height: auto;
		margin: 1rem auto 0;
	}
</style>
