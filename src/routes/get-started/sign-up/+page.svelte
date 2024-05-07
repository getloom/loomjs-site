<svelte:head>
	<title>Sign Up</title>
	<meta name="description" content="Sign up for a Loom account
	" />
</svelte:head>

<div class="text-column">
	<h1>Let's get started</h1>

	<form action="/get-started/sign-up/check">
		<input type="search" name="domain">
		<!-- TODO have a text box here that takes in a URL-->
		<!-- Form needs to submit to backend server action-->
		<!-- To check DNS backend server needs to make this call:-->
		<!-- 'https://api.sandbox.namecheap.com/xml.response?ApiUser=greatbaconbits&ApiKey=836cb63bf5be4eb19d5e03b7be12f5c7&UserName=greatbaconbits&ClientIp=71.211.180.66&Command=namecheap.domains.check&DomainList=quiche.pizza'-->
		<!-- For twitter lookup : https://oauth-playground.glitch.me/?id=findUserByUsername&params=%28%27query%21%28%29%7Ebody%21%27%27%7Epath%21%28%27*%7E**username%21%27TwitterDev%27%29%01*_-->
		<!-- Instagram-->
		<!-- TikTok-->
		<!-- BlueSky-->
		<!-- Mastadon-->
		<!-- TODO also attach a captcha of some sort to form submission; look at altcha?-->
	</form>
</div>


<style>
	.text-column {
		flex: 0;
	}

	form {
		text-align: center;
	}
</style>