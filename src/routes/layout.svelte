<script>
	import '../app.css';
</script>

<nav class="navbar">
	<div class="nav-container">
		<a href="/" class="nav-logo">
			<span>💻</span>
			CodeSnippet Hub
		</a>
		<div class="nav-links">
			<a href="/" class="nav-link">Home</a>
			<a href="/snippets" class="nav-link">Browse</a>
			<a href="/create" class="nav-link">Create</a>
			<a href="/profile" class="nav-link">Profile</a>
		</div>
	</div>
</nav>

<main>
	<slot />
</main>

<footer class="footer">
	<div class="footer-content">
		<p>&copy; 2023 CodeSnippet Hub. Built with SvelteKit.</p>
	</div>
</footer>