<script>
	import logo from '$lib/images/loom-logo.svg';
</script>

<svelte:head>
	<title>Home</title>
	<meta name="description" content="The landing page for getLoom" />
</svelte:head>

<section>
	<img src={logo} alt="SvelteKit" />
	<h1>
		Start weaving your community with Loom!
	</h1>
	<section>
		<p>
			Loom is a programmable social platform with a mission to put you back in the driver's seat of how you communicate with others online.
		</p>
		<p>
			If you're looking for a tool to help keep your tabletop group going, organize a game tournament, track your household's chore list, start a small business, or anything else you might want to do that requires you to connect with other people, Loom is the tool for you!			
		</p>
		<p>
			Come see what Loom is capable by checking out the <a href="/demo">demo</a>.
		</p>
		<p>
			Or if you want you can just <a href="/get-started">get started</a>.
		</p>
		<p>
			If you've already got an account with us, <a href="/login">log in</a> here.
		</p>
	</section>
</section>

<style>
	section {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		flex: 0.6;
	}

	img {
		margin-top: 2%;
	}

	h1 {
		width: 100%;
		font-size: 3em;
	}

	p {
		font-size: 2em;
	}
</style>
