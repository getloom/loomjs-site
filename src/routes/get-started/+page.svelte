<svelte:head>
	<title>Get Started</title>
	<meta name="description" content="How to start using Loom" />
</svelte:head>

<div class="text-column">
	<h1>Let's get started</h1>

	<p>
		There are two options for spinning up your own instance of Loom; managed or self-hosted.
	</p>	
	<p>
		The fastest, simplest, and most painless option is to sign up for an account with us and get your first instance up and running within minutes.
	</p>
	<form>
		<button formaction="/get-started/sign-up">Sign Up</button>
	</form>
	<p>
		However, if you're comfortable running and maintaining your own hardware & software, you can check out the instructions for self-hosting <a href="https://demo.getloom.org/docs">here</a>.
	</p>
</div>


<style>
	.text-column {
		flex: 0;
	}

	form {
		text-align: center;
	}
</style>