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
	
	console.log(data);
	const searchBox = $page.url.searchParams.get(_DOMAIN);
</script>

<div class="text-column">
	<h1>Let's get started</h1>

	<form action="/get-started/sign-up">
		<input type="search" name={_DOMAIN} value={searchBox}>
		<button>Search</button>				
		<!-- TODO also attach a captcha of some sort to form submission; look at altcha?-->
	</form>

	{#if data.results?.length > 0}
	<div class="results">
		<table>			
			<tr>
				<td>Name</td>
				<td>Site</td>
				<td>Available</td>
			</tr>			
			<!-- TODO loop data to genearte table-->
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
</style>