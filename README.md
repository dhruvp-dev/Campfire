# Campfire

Campfire is a premium, SaaS-grade community platform designed for engineers, designers, and builders to connect through ideas, discussions, and shared interests. Inspired by the clean, minimalist interfaces of Linear, Threads, Arc, and Raycast, Campfire replaces the noise of traditional social networks with a typography-first, fast, and intentional editorial environment.

## Key Features

- Three-Column Editorial Feed: A polished, modern feed optimized for readability and discovery, transitioning away from cluttered masonry layouts to vertical editorial flows.
- Command Palette (Cmd+K / Ctrl+K): Instantly search discussions, creators, or tags, and trigger quick actions from anywhere in the application.
- Rich Micro-interactions: Custom button scales, heart fill bounce animations, interactive counters, and page transition animations powered by Framer Motion.
- Robust Client State Management: Centralized and persistent application state managed via Zustand, automatically synchronized with localStorage for session preservation.
- Simulated Authentication and Profile Creation: Interactive sign-in and sign-up flows that allow users to customize their profiles, roles, bios, and instantly join the conversation.
- High-Fidelity Creator Profiles: Magazine-style layout displaying user bios, followers, following, creation stats, and custom user action triggers (follow, unfollow, edit profile).
- Interactive Engagement: Fully functioning optimistic UI reactions for liking, bookmarking, commenting, and following.
- Local Analytics Infrastructure: Session-based analytics tracking that logs navigation events, searches, and interactions to sessionStorage, complete with a structured event history.
- Skeleton Screen Loaders: Seamless transitions using custom shimmer animations for cards, profiles, and feeds to reduce perceived latency.

## Technology Stack

- Core Framework: React 19 and React DOM 19
- Language: TypeScript 6
- Build Tool: Vite 8 with HMR and Hot Loading
- Router: React Router 7 (BrowserRouter with route-based lazy loading)
- State Management: Zustand 5 with persist middleware
- Styling: TailwindCSS 4 (using @tailwindcss/postcss integration)
- Animations: Framer Motion 12
- Linter: Oxlint 1.69 for fast static analysis
- Iconography: Lucide React and Hugeicons React

## Directory Structure

```text
Campfire/
├── public/                  # Static assets and icons
├── src/
│   ├── assets/              # Logo SVG assets and image files
│   ├── components/          # Reusable React components
│   │   ├── layout/          # Layout-level elements (Header, Footer, CommandPalette, PageWrapper)
│   │   ├── shared/          # Shared components (PostCard, CommentCard, LikeButton, EmptyState)
│   │   └── ui/              # Primitive UI components (Button, Input, Avatar, Dialog, Card, Tabs)
│   ├── data/                # Mock seed data (seed.ts)
│   ├── design-system/       # Centralized token arrays (colors, typography, motion, spacing, shadows)
│   ├── hooks/               # Custom application hooks (useAuth, usePosts, useComments, useSearch)
│   ├── pages/               # Route-based page views (LandingPage, FeedPage, PostDetailPage, ProfilePage, SignInPage, SignUpPage)
│   ├── store/               # Zustand global store state configurations (useStore.ts)
│   ├── types/               # TypeScript interface files (index.ts)
│   ├── utils/               # Utility functions and analytics tracking helpers (analytics.ts)
│   ├── App.tsx              # Root component and client routing configurations
│   ├── index.css            # Global stylesheets and Tailwind CSS base layers
│   └── main.tsx             # DOM mounting entry point
├── package.json             # Scripts and packages manifest
├── postcss.config.js        # PostCSS configurations
├── tailwind.config.js       # Tailwind system configurations
├── tsconfig.json            # Base TypeScript configuration
└── vite.config.ts           # Vite plugin and server configuration
```

## Design System and Aesthetics

Campfire features a custom warm-theme aesthetic styled with TailwindCSS 4 and CSS custom properties:

- Typography:
  - Geist: Applied globally to the user interface, buttons, inputs, and tab navigation.
  - Inter: Used for rich readability across discussion contents and body text.
  - SF Pro Display / SF Pro Text: Used for marketing headlines and branding callouts.
- Color Tokens:
  - Background: Warm White (#FCFBF9)
  - Text: Charcoal-Brown (#181816)
  - Primary: Campfire Orange (#E65F2B)
  - Secondary: Warm Light Grey (#F5F2EE)
  - Muted Accent: Warm Slate Grey (#EBE7E0 / #706B64)
  - Border: Soft Cream (#F1ECE5)
- Custom Utilities:
  - Grid Backgrounds: Interlocking SVG grid patterns for landing page blocks.
  - Radial Mesh Gradients: Subtle glowing header mesh backgrounds that animate based on scroll position.

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm (v9 or higher recommended)

### Installation

1. Clone the repository and navigate to the project root:
   ```bash
   cd Campfire
   ```

2. Install all dev and production dependencies:
   ```bash
   npm install
   ```

### Local Development

Launch the local development server:
```bash
npm run dev
```
Open http://localhost:5173 in your browser to view the application.

### Production Build

Compile and bundle the project for production:
```bash
npm run build
```
Preview the production build locally:
```bash
npm run preview
```

### Code Quality and Linting

Run static lint checks using Oxlint:
```bash
npm run lint
```

## State Management and Persistence

Campfire uses a persistent Zustand store to coordinate client-side actions and simulation state. When the application loads, it initializes state using mock seed data (seed.ts) representing a vibrant, active community of developers.

Any actions performed on the platform—such as writing posts, liking, commenting, bookmarking, and following other users—are recorded in the local store and written back to the browser's localStorage under the key `campfire-state-store`. This allows simulations to persist across page refreshes.

## Analytics and Event Tracking

The project includes an event logging system designed for prototyping user behaviors. Every time a user loads a page, triggers a search query, writes feedback, likes a discussion, or updates their profile, a structured telemetry log (containing an event name, a UTC timestamp, and relevant properties) is stored in the browser's sessionStorage. You can inspect this log by calling `sessionStorage.getItem('campfire_analytics_history')` or by navigating through the application's feedback overlays.
