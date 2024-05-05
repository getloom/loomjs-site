<script>
	import Counter from './Counter.svelte';
	import welcome from '$lib/images/svelte-welcome.webp';
	import welcome_fallback from '$lib/images/svelte-welcome.png';
</script>

<svelte:head>
	<title>Home</title>
	<meta name="description" content="The landing page for getLoom" />
</svelte:head>

<section>
	<h1>
		Start Weaving Community With Loom!
	</h1>
	<section>
		<p>
			Loom is a programmable social platform with a mission that aims to put you back in the driver's seat of how you communicate with others online.
		</p>
		<p>
			If you're looking to help keep your d&d group going, organize a game tournament, track your household's chore list, start a small business, or anything else you might want to do that requires you to connect with other people, Loom is a great place to start.			
		</p>
		<p>
			Come see what Loom is capable by checking out the demo here.
		</p>
		<p>
			If you're ready to start your journey, come get started here.
		</p>
		<p>
			Or if you've already got an account here, log in here.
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

	h1 {
		width: 100%;
	}
</style>
