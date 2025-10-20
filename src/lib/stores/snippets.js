import { writable } from 'svelte/store';

// Sample initial data
const initialSnippets = [
	{
		id: '1',
		title: 'React Counter Component',
		code: `function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}`,
		language: 'javascript',
		description: 'A simple React counter component using hooks',
		tags: ['react', 'hooks', 'counter'],
		author: 'demo-user',
		createdAt: new Date('2023-10-01'),
		likes: 15,
		public: true
	},
	{
		id: '2',
		title: 'Svelte Form Validation',
		code: `<script>
  let email = '';
  let error = '';
  
  function validateEmail() {
    error = email.includes('@') ? '' : 'Invalid email';
  }
</script>

<input 
  type="email" 
  bind:value={email}
  on:blur={validateEmail}
/>
{#if error}
  <span class="error">{error}</span>
{/if}

<style>
  .error { color: red; }
</style>`,
		language: 'svelte',
		description: 'Basic form validation in Svelte',
		tags: ['svelte', 'forms', 'validation'],
		author: 'demo-user',
		createdAt: new Date('2023-10-02'),
		likes: 23,
		public: true
	}
];

export const snippets = writable(initialSnippets);

// Helper functions
export function addSnippet(newSnippet) {
	snippets.update(current => [
		{
			...newSnippet,
			id: Math.random().toString(36).substr(2, 9),
			createdAt: new Date(),
			likes: 0
		},
		...current
	]);
}

export function deleteSnippet(id) {
	snippets.update(current => current.filter(snippet => snippet.id !== id));
}

export function likeSnippet(id) {
	snippets.update(current => 
		current.map(snippet => 
			snippet.id === id 
				? { ...snippet, likes: snippet.likes + 1 }
				: snippet
		)
	);
}