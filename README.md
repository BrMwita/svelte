# CodeSnippet Hub

A modern, collaborative platform built with SvelteKit where developers can save, organize, and share code snippets with beautiful syntax highlighting.

## 🚀 Features

- **Create & Manage Snippets** - Save code snippets with syntax highlighting
- **Search & Filter** - Find snippets by language, tags, or content
- **Copy to Clipboard** - One-click code copying
- **Like System** - Community engagement with likes
- **Responsive Design** - Works on all devices
- **Dark/Light Theme** - Automatic theme switching

## 🛠️ Tech Stack

- **Frontend**: SvelteKit
- **Styling**: CSS with CSS Variables
- **State Management**: Svelte Stores
- **Icons**: Lucide Svelte

## 🏃‍♂️ Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

src/
├── routes/                 # SvelteKit file-based routing
│   ├── +layout.svelte     # Root layout
│   ├── +page.svelte       # Homepage
│   ├── snippets/          # Snippets pages
│   │   ├── +page.svelte   # Browse all snippets
│   │   └── [id]/          # Dynamic routes
│   │       └── +page.svelte # Individual snippet
│   ├── create/            # Create snippet page
│   └── profile/           # User profile page
├── lib/
│   ├── stores/            # Svelte stores
│   │   └── snippets.js    # Snippets state management
│   ├── components/        # Reusable components
│   └── utils/             # Helper functions
└── app.css               # Global styles