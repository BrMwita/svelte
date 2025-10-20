<script lang="ts">
	import { page } from '$app/stores';
	import { snippets, likeSnippet } from '$lib/stores/snippets';

	// Define the Snippet type
	type Snippet = {
		id: string;
		title: string;
		language?: string;
		author?: string;
		createdAt?: string | Date;
		likes?: number;
		description?: string;
		tags?: string[];
		code?: string;
	};

	let snippet: Snippet | null = null;
	let copied = false;

	// Find the snippet based on the URL parameter
	$: snippetId = $page.params.id;
	$: {
		if ($snippets && snippetId) {
			snippet = $snippets.find((s: Snippet) => s.id === snippetId) ?? null;
		}
	}

	function copyCode() {
		if (snippet && snippet.code) {
			navigator.clipboard.writeText(snippet.code);
			copied = true;
			setTimeout(() => copied = false, 2000);
		}
	}

	function handleLike() {
		if (snippet) {
			likeSnippet(snippet.id);
		}
	}

	// Safe date formatting
	function formatDate(date: string | Date | undefined) {
		if (!date) return 'Unknown date';
		try {
			if (date instanceof Date) {
				return date.toLocaleDateString();
			}
			return new Date(date).toLocaleDateString();
		} catch {
			return 'Invalid date';
		}
	}
</script>

<svelte:head>
	<title>{snippet ? snippet.title : 'Snippet Not Found'} - CodeSnippet Hub</title>
</svelte:head>

<div class="container">
	{#if snippet}
		<article class="snippet-detail">
			<header class="snippet-header">
				<div class="breadcrumb">
					<a href="/snippets">← Back to all snippets</a>
				</div>
				<h1>{snippet.title}</h1>
				<div class="snippet-meta">
					<div class="meta-left">
						<span class="language">{snippet.language || 'Unknown'}</span>
						<span class="author">by {snippet.author || 'Unknown'}</span>
						<span class="date">{formatDate(snippet.createdAt)}</span>
					</div>
					<div class="meta-right">
						<button class="btn btn-like" on:click={handleLike}>
							❤️ {snippet.likes || 0}
						</button>
					</div>
				</div>
			</header>

			{#if snippet.description}
				<div class="snippet-description">
					<p>{snippet.description}</p>
				</div>
			{/if}

			{#if snippet.tags && snippet.tags.length > 0}
				<div class="tags-section">
					<h3>Tags</h3>
					<div class="tags">
						{#each snippet.tags as tag}
							<span class="tag">{tag}</span>
						{/each}
					</div>
				</div>
			{/if}

			{#if snippet.code}
				<div class="code-section">
					<div class="code-header">
						<h3>Code</h3>
						<button class="btn btn-copy" on:click={copyCode}>
							{copied ? '✓ Copied!' : 'Copy Code'}
						</button>
					</div>
					<pre class="code-block"><code>{snippet.code}</code></pre>
				</div>
			{/if}

			<div class="actions">
				<a href="/snippets" class="btn btn-secondary">Browse More</a>
				<a href="/create" class="btn btn-primary">Create Your Own</a>
			</div>
		</article>
	{:else}
		<div class="not-found">
			<h1>Snippet Not Found</h1>
			<p>The snippet you're looking for doesn't exist or has been removed.</p>
			<a href="/snippets" class="btn btn-primary">Browse All Snippets</a>
		</div>
	{/if}
</div>

<style>
	.container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 2rem;
	}

	.breadcrumb {
		margin-bottom: 1rem;
	}

	.breadcrumb a {
		color: var(--text-secondary);
		text-decoration: none;
		font-size: 0.875rem;
	}

	.breadcrumb a:hover {
		color: var(--primary-color);
	}

	.snippet-detail {
		max-width: 800px;
		margin: 0 auto;
	}

	.snippet-header h1 {
		font-size: 2.5rem;
		color: var(--text-primary);
		margin-bottom: 1rem;
	}

	.snippet-meta {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 2rem;
		padding-bottom: 1rem;
		border-bottom: 1px solid var(--border-color);
		flex-wrap: wrap;
		gap: 1rem;
	}

	.meta-left {
		display: flex;
		align-items: center;
		gap: 1rem;
		flex-wrap: wrap;
	}

	.language {
		background: var(--primary-color);
		color: white;
		padding: 0.5rem 1rem;
		border-radius: 1rem;
		font-weight: 600;
		font-size: 0.875rem;
	}

	.author, .date {
		color: var(--text-secondary);
		font-size: 0.875rem;
	}

	.btn-like {
		background: var(--surface-color);
		color: var(--text-primary);
		border: 1px solid var(--border-color);
		padding: 0.5rem 1rem;
	}

	.btn-like:hover {
		background: var(--border-color);
		transform: scale(1.05);
	}

	.snippet-description {
		margin-bottom: 2rem;
	}

	.snippet-description p {
		font-size: 1.125rem;
		line-height: 1.6;
		color: var(--text-primary);
	}

	.tags-section {
		margin-bottom: 2rem;
	}

	.tags-section h3 {
		margin-bottom: 0.75rem;
		color: var(--text-primary);
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.tag {
		background: var(--border-color);
		color: var(--text-secondary);
		padding: 0.5rem 1rem;
		border-radius: 0.375rem;
		font-size: 0.875rem;
	}

	.code-section {
		margin-bottom: 2rem;
	}

	.code-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 1rem;
		flex-wrap: wrap;
		gap: 1rem;
	}

	.code-header h3 {
		color: var(--text-primary);
		margin: 0;
	}

	.btn-copy {
		background: var(--primary-color);
		color: white;
		padding: 0.5rem 1rem;
		font-size: 0.875rem;
	}

	.btn-copy:hover {
		background: var(--primary-hover);
	}

	.code-block {
		background: #1e293b;
		color: #e2e8f0;
		padding: 1.5rem;
		border-radius: 0.5rem;
		font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
		font-size: 0.875rem;
		line-height: 1.5;
		overflow-x: auto;
		white-space: pre-wrap;
		word-wrap: break-word;
	}

	.actions {
		display: flex;
		gap: 1rem;
		flex-wrap: wrap;
	}

	.not-found {
		text-align: center;
		padding: 4rem 2rem;
	}

	.not-found h1 {
		color: var(--text-primary);
		margin-bottom: 1rem;
	}

	.not-found p {
		color: var(--text-secondary);
		margin-bottom: 2rem;
		font-size: 1.125rem;
	}

	@media (max-width: 768px) {
		.snippet-meta {
			flex-direction: column;
			align-items: flex-start;
		}
		
		.meta-left {
			order: 2;
		}
		
		.meta-right {
			order: 1;
			align-self: flex-end;
		}
		
		.code-header {
			flex-direction: column;
			align-items: flex-start;
		}
		
		.actions {
			flex-direction: column;
		}
	}
</style>