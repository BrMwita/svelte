\<script>
	import { snippets } from '$lib/stores/snippets';
	
	let searchTerm = '';
	let selectedLanguage = '';
	
	$: filteredSnippets = $snippets.filter(snippet => {
		const matchesSearch = snippet.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
							snippet.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
							snippet.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
		
		const matchesLanguage = !selectedLanguage || snippet.language === selectedLanguage;
		
		return matchesSearch && matchesLanguage;
	});
	
	// Get unique languages for filter
	$: languages = [...new Set($snippets.map(snippet => snippet.language))];
</script>

<svelte:head>
	<title>Browse Snippets - CodeSnippet Hub</title>
</svelte:head>

<div class="container">
	<header class="page-header">
		<h1>Browse Snippets</h1>
		<p>Discover code snippets from the community</p>
	</header>

	<div class="filters">
		<div class="search-box">
			<input 
				type="text" 
				placeholder="Search snippets..." 
				bind:value={searchTerm}
				class="form-input"
			>
		</div>
		<div class="language-filter">
			<select bind:value={selectedLanguage} class="form-select">
				<option value="">All Languages</option>
				{#each languages as language}
					<option value={language}>{language}</option>
				{/each}
			</select>
		</div>
	</div>

	<div class="snippets-list">
		{#if filteredSnippets.length === 0}
			<div class="empty-state">
				<h3>No snippets found</h3>
				<p>Try adjusting your search or filters</p>
			</div>
		{:else}
			{#each filteredSnippets as snippet}
				<article class="snippet-item">
					<div class="snippet-content">
						<h3>
							<a href="/snippets/{snippet.id}">{snippet.title}</a>
						</h3>
						<div class="snippet-meta">
							<span class="language">{snippet.language}</span>
							<span class="author">by {snippet.author}</span>
							<span class="date">{snippet.createdAt.toLocaleDateString()}</span>
							<span class="likes">❤️ {snippet.likes}</span>
						</div>
						<p class="description">{snippet.description}</p>
						<div class="tags">
							{#each snippet.tags as tag}
								<span class="tag">{tag}</span>
							{/each}
						</div>
					</div>
				</article>
			{/each}
		{/if}
	</div>
</div>

<style>
	.container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 2rem;
	}

	.page-header {
		text-align: center;
		margin-bottom: 3rem;
	}

	.page-header h1 {
		font-size: 2.5rem;
		color: var(--text-primary);
		margin-bottom: 0.5rem;
	}

	.page-header p {
		color: var(--text-secondary);
		font-size: 1.125rem;
	}

	.filters {
		display: flex;
		gap: 1rem;
		margin-bottom: 2rem;
		flex-wrap: wrap;
	}

	.search-box {
		flex: 1;
		min-width: 300px;
	}

	.language-filter {
		min-width: 200px;
	}

	.snippets-list {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.snippet-item {
		background: var(--surface-color);
		border: 1px solid var(--border-color);
		border-radius: 0.75rem;
		padding: 1.5rem;
		transition: all 0.2s;
	}

	.snippet-item:hover {
		transform: translateY(-1px);
		box-shadow: var(--shadow-lg);
	}

	.snippet-content h3 {
		margin: 0 0 0.75rem 0;
	}

	.snippet-content h3 a {
		color: var(--text-primary);
		text-decoration: none;
	}

	.snippet-content h3 a:hover {
		color: var(--primary-color);
	}

	.snippet-meta {
		display: flex;
		align-items: center;
		gap: 1rem;
		margin-bottom: 0.75rem;
		flex-wrap: wrap;
	}

	.language {
		background: var(--primary-color);
		color: white;
		padding: 0.25rem 0.75rem;
		border-radius: 1rem;
		font-size: 0.875rem;
		font-weight: 600;
	}

	.author, .date, .likes {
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

	.empty-state {
		text-align: center;
		padding: 3rem;
		color: var(--text-secondary);
	}

	.empty-state h3 {
		margin-bottom: 0.5rem;
		color: var(--text-primary);
	}

	@media (max-width: 768px) {
		.filters {
			flex-direction: column;
		}
		
		.search-box, .language-filter {
			min-width: auto;
		}
	}
</style>