<svelte:head>
	<title>The Loom Framework</title>
	<meta name="description" content="The Loom Framework" />
</svelte:head>

<div class="text-column">		
	<h1>The Loom Framework</h1>	
	<p>
		We aim to keep the framework relatively lightweight, but sticking to it means your application will play nicely with other Loom framework apps. 		
	</p>		
	<p>This is how we facilitate the programmable, social, platform.</p>

	<p>The Loom Framework is as follows</p>
	<ol>
		<li>The application must be <a href="https://en.wikipedia.org/wiki/Open_Container_Initiative">containerized</a></li>
		<li>The application must be <a href="https://en.wikipedia.org/wiki/OpenID#OpenID_Connect_(OIDC)">OIDC</a> compatible and have an SSO first experience</li>
		<li>The application should assume the presence of <a href="https://github.com/getloom/loom-hub">loom-hub</a> running in conjunction with it.</li>
		<li>The application must be compatible with a <a href="https://en.wikipedia.org/wiki/PostgreSQL">Postgresql</a> database</li>
	</ol>

	<p>That's it!</p>

	<p>The Loom Framework also has some best practices in addition to the above</p>
	<ul>
		<li>Align your styling with the Loom Hub's `branding` system</li>
		<li>Ensure your OIDC flow can auto direct to login if a user is not logged in</li>
		<li>Allow for the disabling of local password accounts & login</li>
	</ul>
</div>