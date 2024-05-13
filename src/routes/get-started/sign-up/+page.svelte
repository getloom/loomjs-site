<svelte:head>
	<title>Sign Up</title>
	<meta name="description" content="Sign up for a Loom account
	" />
</svelte:head>

<script type="ts">	
	/** @type {import('./$types').LayoutData} */
	export let data;
	
	import {_DOMAIN} from './+page.ts';
	import { page } from '$app/stores';
		
	const searchBox = $page.url.searchParams.get(_DOMAIN);
</script>

<div class="text-column">
	<h1>Let's get started</h1>

	<!-- TODO add some simple front end URL validation-->
	<form action="/get-started/sign-up">
		<input type="search" name={_DOMAIN} value={searchBox}>
		<button>Search</button>				
		<!-- TODO also attach a captcha of some sort to form submission; look at altcha?-->
		<!-- TODO to mitigate spam attacks via URL loading, need to not rely on query params for this-->
	</form>

	{#if data.query}
	<div class="query">
		<h3>Results for {data.query}</h3>
		<h4>✔️ Available! | ⛔ Taken | ⚠️ Error | ⚙️ Clink Link to Check</h4>
	</div>
	{/if}
	{#if data.results?.length > 0}
	<div class="results">
		<table>			
			<tr>
				<td>Site</td>				
				<td>Available?</td>
			</tr>
			{#each data.results as result}			
			<tr>
				<td><a href="{result.url}" target="_blank" rel="noopener noreferrer">{result.site}</a></td>				
				<td class="status">{result.status}</td>
			</tr>
			{/each}
		</table>
	</div>
	{/if}
</div>


<style>
	.text-column {
		flex: 0;
	}

	form {
		text-align: center;
	}
	.status {
		text-align: center;
	}
	.query {
		text-align: center;
	}
	.results {
		
		align-self: center;
	}
</style>