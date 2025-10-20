<script lang="ts">
	import { snippets } from '$lib/stores/snippets';
	import { onMount } from 'svelte';

	// Define the type for a snippet (adjust fields as needed)
	type Snippet = {
		id: string;
		title: string;
		description: string;
		language: string;
		likes: number;
		public: boolean;
		tags: string[];
	};

	let featuredSnippets: Snippet[] = [];

	// Proper way to handle store subscription
	$: {
		if ($snippets) {
			featuredSnippets = $snippets
				.filter((snippet: Snippet) => snippet.public)
				.sort((a: Snippet, b: Snippet) => b.likes - a.likes)
				.slice(0, 3);
		}
	}
</script>

<svelte:head>
	<title>CodeSnippet Hub - Share and Discover Code Snippets</title>
</svelte:head>

<div class="container">
	<header class="hero">
		<h1>CodeSnippet Hub</h1>
		<p>Share, discover, and organize your favorite code snippets with the developer community</p>
		<div class="hero-actions">
			<a href="/create" class="btn btn-primary">Create Snippet</a>
			<a href="/snippets" class="btn btn-secondary">Browse All</a>
		</div>
	</header>

	<section class="featured">
		<h2>Featured Snippets</h2>
		<div class="snippets-grid">
			{#each featuredSnippets as snippet}
				<article class="snippet-card">
					<h3>
						<a href="/snippets/{snippet.id}">{snippet.title}</a>
					</h3>
					<div class="snippet-meta">
						<span class="language">{snippet.language}</span>
						<span class="likes">❤️ {snippet.likes}</span>
					</div>
					<p class="description">{snippet.description}</p>
					<div class="tags">
						{#each snippet.tags as tag}
							<span class="tag">{tag}</span>
						{/each}
					</div>
				</article>
			{/each}
		</div>
	</section>
</div>

<style>
	.container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 2rem;
	}

	.hero {
		text-align: center;
		padding: 4rem 0;
		border-bottom: 1px solid var(--border-color);
		margin-bottom: 3rem;
	}

	.hero h1 {
		font-size: 3rem;
		margin-bottom: 1rem;
		color: var(--text-primary);
	}

	.hero p {
		font-size: 1.25rem;
		color: var(--text-secondary);
		margin-bottom: 2rem;
	}

	.hero-actions {
		display: flex;
		gap: 1rem;
		justify-content: center;
	}

	.btn {
		padding: 0.75rem 1.5rem;
		border-radius: 0.5rem;
		text-decoration: none;
		font-weight: 600;
		transition: all 0.2s;
	}

	.btn-primary {
		background: var(--primary-color);
		color: white;
	}

	.btn-primary:hover {
		background: var(--primary-hover);
	}

	.btn-secondary {
		background: var(--surface-color);
		color: var(--text-primary);
		border: 1px solid var(--border-color);
	}

	.btn-secondary:hover {
		background: var(--border-color);
	}

	.featured h2 {
		font-size: 2rem;
		margin-bottom: 2rem;
		color: var(--text-primary);
	}

	.snippets-grid {
		display: grid;
		gap: 1.5rem;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
	}

	.snippet-card {
		background: var(--surface-color);
		border: 1px solid var(--border-color);
		border-radius: 0.75rem;
		padding: 1.5rem;
		transition: transform 0.2s, box-shadow 0.2s;
	}

	.snippet-card:hover {
		transform: translateY(-2px);
		box-shadow: var(--shadow-lg);
	}

	.snippet-card h3 {
		margin: 0 0 0.5rem 0;
	}

	.snippet-card h3 a {
		color: var(--text-primary);
		text-decoration: none;
	}

	.snippet-card h3 a:hover {
		color: var(--primary-color);
	}

	.snippet-meta {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 0.75rem;
		gap: 1rem;
	}

	.language {
		background: var(--border-color);
		padding: 0.25rem 0.5rem;
		border-radius: 0.25rem;
		font-size: 0.875rem;
		font-weight: 600;
	}

	.likes {
		color: var(--text-secondary);
		font-size: 0.875rem;
	}

	.description {
		color: var(--text-secondary);
		margin-bottom: 1rem;
		line-height: 1.5;
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.tag {
		background: var(--border-color);
		color: var(--text-secondary);
		padding: 0.25rem 0.5rem;
		border-radius: 0.25rem;
		font-size: 0.75rem;
	}
</style>