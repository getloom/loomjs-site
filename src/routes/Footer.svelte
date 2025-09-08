<script>	
	import github from '$lib/images/github.svg';
    import bluesky from '$lib/images/bluesky.svg'
    import youtube from '$lib/images/youtube.svg';
</script>
    
    <footer>
		<div>
            <a href="https://github.com/getloom" target="_blank"><img class="github" src={github} alt="the github logo"/></a>
            <a href="https://bsky.app/profile/getloom.bsky.social" target="_blank"><img class="bluesky" src={bluesky} alt="the bluesky logo"/></a>
            <a href="https://www.youtube.com/@GetLoom" target="_blank"><img class="youtube" src={youtube} alt="the youtube logo"/></a>
        </div>
        
        <p>built with  <a href="https://kit.svelte.dev">sveltekit</a></p>
	</footer>

    <style>

	footer {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;		
	}

	footer a {
		font-weight: bold;
	}

	@media (min-width: 480px) {
		footer {
			padding: 2px 0;
		}
	}

    .github {
        height: 3.5rem;
    }

    .bluesky {
        height: 3rem;
    }

    .youtube {
        height: 3rem;
    }
    </style>