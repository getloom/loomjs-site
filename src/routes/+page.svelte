<script>
	
</script>

<svelte:head>
	<title>Home</title>
	<meta name="description" content="The home page for getLoom" />
</svelte:head>

<section>	
	<h1>
		Start weaving community with Loom!
	</h1>
	<section>
		<p>
			Loom is a free and open-source, programmable, social platform with a mission to put users back in control of their communities.
		</p>
	<div class="pitch">
		<p>
			If you're looking for a tool to:
		</p> 
			<ul>
				<li>organize tabletop game nights</li> 
				<li>coordinate a soccer league</li> 
				<li>track household chore lists</li>
				<li>manage peer productions</li>				 
			</ul> 
		<p>
			or anything else that means making community with other people,
		</p>
		<p>
			Loom is the tool for you!			
		</p>
	</div>
		<p>
			Learn more about Loom on the <a href="/about">about</a> page or by reading the <a href="https://github.com/getloom/loom/blob/main/docs/introduction.md">docs</a>.
		</p>
		<p>
			If you want dive right in you can <a href="/get-started">get started</a> with your own instance.
		</p>		
		<p>
			Most importantly, please join the project community <a href="https://hub.getloom.org">here!</a>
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
		font-size: 3em;
		margin: 0;
	}
	p {
		font-size: 2em;
		margin: 0;
	}
	ul {
		font-size: 2em;
		margin: 0.5em;
	}
	.pitch {
		margin: 1em;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		flex: 0.6;
	}
</style>
