<svelte:head>
	<title>Sign Up</title>
	<meta name="description" content="Sign up for a Loom account
	" />
</svelte:head>

<script lang="ts">	
	import {_DOMAIN, type NameSearchResult} from './+page.ts';
	import { page } from '$app/stores';
	import { Turnstile } from 'svelte-turnstile';
	import { PUBLIC_CF_SITEKEY } from '$env/static/public'	
		
	export let form: NameSearchResult;	
	
	const searchBox = $page.url.searchParams.get(_DOMAIN);
	$: enableSubmit = form ? true : false;

	function handleCallback(event: { detail: { token: any; }; }){
		if(event.detail.token){
			enableSubmit = true;
		}
	}	
</script>

<div class="text-column">
	<h1>Let's get started</h1>

	<!-- TODO add some simple front end/backend URL validation-->
	<form method="POST">
		<input type="search" name={_DOMAIN} value={searchBox}>
		<button type="submit" disabled={!enableSubmit}>Search</button>						
		<!-- TODO replace sitekey with real one; maybe do env vars?-->
		<Turnstile on:turnstile-callback={handleCallback} siteKey={PUBLIC_CF_SITEKEY} />
	</form>
	

	{#if form}
		<div class="query">
			<h3>Results for {form.query}</h3>
			<h4>✔️ Available! | ⛔ Taken | ⚠️ Error | ⚙️ Clink Link to Check</h4>
		</div>	
		{#if form.results?.length > 0}
		<div class="results">
			<table>			
				<tr>
					<td>Site</td>				
					<td>Available?</td>
				</tr>
				{#each form.results as result}			
				<tr>
					<td><a href="{result.url}" target="_blank" rel="noopener noreferrer">{result.site}</a></td>				
					<td class="status">{result.status}</td>
				</tr>
				{/each}
			</table>
		</div>
	{/if}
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