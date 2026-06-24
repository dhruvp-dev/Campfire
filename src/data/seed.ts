import type { User, Post, Comment } from '../types';

export const seedUsers: User[] = [
  {
    id: 'user_1',
    name: 'Sarah Jenkins',
    username: 'sarah_j',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
    bio: 'Obsessed with spacing, keyboard workflows, and high-fidelity micro-interactions. Crafting the future of software tracking at Linear.',
    role: 'Senior UI/UX Designer, Linear',
    followersCount: 1420,
    followingCount: 382
  },
  {
    id: 'user_2',
    name: 'Alex Rivera',
    username: 'alexr',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
    bio: 'Building tools that make developers smile. Next.js, Turborepo, and web performance geek at Vercel.',
    role: 'Developer Experience Eng, Vercel',
    followersCount: 2850,
    followingCount: 412
  },
  {
    id: 'user_3',
    name: 'Mei-Ling Chen',
    username: 'meiling',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
    bio: 'Designing APIs that stand the test of time. Minimalist code lover, coffee enthusiast, and technical writer at Stripe.',
    role: 'Core API Architect, Stripe',
    followersCount: 1980,
    followingCount: 280
  },
  {
    id: 'user_4',
    name: 'David Kael',
    username: 'david_k',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
    bio: 'Building Campfire to bring human connection back to online discussions. Ex-YC founder, lover of digital typography.',
    role: 'Founder, Campfire',
    followersCount: 890,
    followingCount: 320
  },
  {
    id: 'user_5',
    name: 'Elena Rostova',
    username: 'elena_r',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80',
    bio: 'Exploring neural networks, vector databases, and prompt architecture. Let\'s make AI agentic and helpful.',
    role: 'AI Research Engineer',
    followersCount: 3410,
    followingCount: 512
  },
  {
    id: 'user_6',
    name: 'James Carter',
    username: 'james_c',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&h=150&q=80',
    bio: 'Leading remote engineering teams. Focused on software quality, team dynamics, and developer onboarding.',
    role: 'Engineering Manager, Notion',
    followersCount: 1120,
    followingCount: 198
  },
  {
    id: 'user_7',
    name: 'Hana Al-Saeed',
    username: 'hana_s',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80',
    bio: 'Canvas rendering, CSS Houdini, and accessible web systems. Design is how it works.',
    role: 'Senior Frontend Eng, Figma',
    followersCount: 2240,
    followingCount: 430
  },
  {
    id: 'user_8',
    name: 'Marcus Thompson',
    username: 'marcus_t',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80',
    bio: 'Writing about code and growth. Creating simple tools that solve real problems. 100% Bootstrap-free.',
    role: 'Technical Writer & Indie Hacker',
    followersCount: 1560,
    followingCount: 620
  },
  {
    id: 'user_9',
    name: 'Chloe Dubois',
    username: 'chloe_d',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80',
    bio: 'Defining product cycles and roadmaps. Believer in typography-first design and focused product execution.',
    role: 'Product Lead, Linear',
    followersCount: 1730,
    followingCount: 245
  },
  {
    id: 'user_10',
    name: 'Vikram Patel',
    username: 'vikram_p',
    avatarUrl: 'https://images.unsplash.com/photo-1489980508314-941910ded1f4?auto=format&fit=crop&w=150&h=150&q=80',
    bio: 'Securing modern web apps. Cryptography, OAuth, and web authentication specialist.',
    role: 'Staff Security Engineer',
    followersCount: 940,
    followingCount: 180
  }
];

export const seedPosts: Post[] = [
  {
    id: 'post_1',
    title: 'The Art of Keyboard Workflows: Designing for Speed',
    content: 'At Linear, we treat speed as a core feature. One of the ways we achieve this is through keyboard-driven layouts. By building keyboard navigation into the core architecture rather than treating it as an afterthought, we enable power users to navigate the app without ever touching the mouse.\n\nTo build a truly keyboard-first experience, you must solve three problems:\n1. Global shortcut registry that handles conflicts.\n2. Focus state tracking that doesn\'t lose its place during DOM updates.\n3. Discoverability of shortcuts through command menus (like Raycast) and tooltips.\n\nWe\'ve found that using simple React hooks like `useKeyDown` isn\'t enough for complex layouts. Instead, we use a centralized command registry that maps key sequences to action handlers based on the active viewport. What are your strategies for building fast, keyboard-first UIs?',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=675&q=80',
    authorId: 'user_1',
    tags: ['design', 'engineering', 'dx'],
    likes: 342,
    comments: 5,
    createdAt: '2026-06-24T10:30:00Z',
    viewsCount: 1520
  },
  {
    id: 'post_2',
    title: 'RSC vs. Client Components: Where is the line?',
    content: 'React Server Components (RSC) have completely changed how we think about data fetching at Vercel. But there is still a lot of confusion about where the boundaries lie. When should a component stay on the server, and when should it move to the client?\n\nThe rule of thumb we use is simple: Server components are for data fetching, static rendering, and security-sensitive operations. Client components are for interactivity, local state management, and browser APIs (like scroll, focus, or canvas).\n\nIf you find yourself putting `"use client"` at the top of every file, you are probably missing out on the performance benefits of server-side layouts. By fetching data as close to the database as possible and streaming HTML, we can drastically reduce the bundle sizes sent to client devices. Let me know what challenges you\'ve run into when architecting RSC applications.',
    imageUrl: 'https://images.unsplash.com/photo-1618401471353-b98aedd07871?auto=format&fit=crop&w=1200&h=675&q=80',
    authorId: 'user_2',
    tags: ['react', 'engineering', 'dx'],
    likes: 284,
    comments: 6,
    createdAt: '2026-06-23T14:15:00Z',
    viewsCount: 1205
  },
  {
    id: 'post_3',
    title: 'Designing APIs that last: Lessons from Stripe',
    content: 'At Stripe, we version our APIs differently. Instead of breaking changes forcing users to rewrite their code, we use a middleware-driven compatibility layer. This means that a client using an API version from 2019 can communicate with our core backend today, and our compatibility engine translates the request/response payloads on the fly.\n\nThis architecture is built on three core pillars:\n- Immutable API schemas per version.\n- Transition pipelines that apply transformations sequentially (like migrations but for API models).\n- Strict contract testing that guarantees compatibility across versions.\n\nWhile this requires a lot of engineering overhead upfront, it creates unmatched trust with developers. Your integration won\'t break because of an unexpected API release. It\'s a Developer Experience win that paid off massively over the last decade.',
    imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1200&h=675&q=80',
    authorId: 'user_3',
    tags: ['engineering', 'api', 'dx'],
    likes: 512,
    comments: 4,
    createdAt: '2026-06-22T09:00:00Z',
    viewsCount: 2310
  },
  {
    id: 'post_4',
    title: 'Why Light Mode deserves more love in modern SaaS',
    content: 'Dark mode has become the developer default, but for productivity tools, a high-contrast light mode is often much better for long hours of reading. The key is to avoid glaring pure white (#FFFFFF) backgrounds which cause eye strain. \n\nInstead, use a warm, slightly yellow-tinted background (like #FCFBF9) coupled with a dark charcoal text (#181816). This replicates the reading experience of physical book pages. By pairing warm backdrops with thin borders and micro-shadows, you can create a layout that feels extremely clean, professional, and readable under any office light conditions. Let\'s stop ignoring light mode and start designing for accessibility first.',
    authorId: 'user_7',
    tags: ['design', 'accessibility'],
    likes: 198,
    comments: 3,
    createdAt: '2026-06-21T16:45:00Z',
    viewsCount: 890
  },
  {
    id: 'post_5',
    title: 'We just launched Campfire in beta. Here\'s what we learned',
    content: 'Building a discussion platform is easy. Building a *premium* discussion platform is hard. In our first few weeks of beta testing, the biggest feedback wasn\'t about features; it was about speed and polish. Users want page transitions to be instantaneous, and they hate generic loaders.\n\nWe spent the last week optimizing our Zustand store, adding optimistic UI updates for likes and comments, and building layout-locked image renders to prevent layout shifts. The result is a platform that feels like an app, not a website. We\'re launching public signups today and would love to hear your feedback on the overall feel of the platform.',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&h=675&q=80',
    authorId: 'user_4',
    tags: ['startups', 'campfire', 'dx'],
    likes: 120,
    comments: 5,
    createdAt: '2026-06-20T11:00:00Z',
    viewsCount: 650
  },
  {
    id: 'post_6',
    title: 'Building Agentic Workflows: Beyond simple prompts',
    content: 'Prompt engineering was a good start, but the future belongs to autonomous AI agents that can use tools and execute tasks. In our research, we\'ve found that the best results come from structured loops (like ReAct or Plan-and-Solve patterns) rather than large single-shot prompts.\n\nWhen building agentic software, developer experience shifts from writing code to writing guidelines. You must design safe sandboxes, handle state across async agent steps, and build user-facing verification steps so humans can approve critical actions. It\'s a fascinating paradigm change that requires frontend engineers to build collaborative, human-in-the-loop interfaces.',
    imageUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&h=675&q=80',
    authorId: 'user_5',
    tags: ['ai', 'engineering'],
    likes: 420,
    comments: 4,
    createdAt: '2026-06-19T08:20:00Z',
    viewsCount: 1980
  },
  {
    id: 'post_7',
    title: 'The cost of layout shifts: Fixing CLS once and for all',
    content: 'Cumulative Layout Shift (CLS) is one of the most frustrating performance bugs. You go to click a link, an image loads late, pushes the layout down, and you end up clicking an ad. In terms of Core Web Vitals, it destroys user trust.\n\nTo fix CLS on media cards, you should always reserve space for your media before it loads. By using aspect-ratio boxes (`aspect-video` or custom tailwind paddings) combined with temporary shimmer skeleton states, you lock the layout size. The image floats in lazily behind it, ensuring the rest of the text and buttons remain perfectly stationary. We\'ve made this a requirement for all card layouts in Vercel templates.',
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&h=675&q=80',
    authorId: 'user_2',
    tags: ['engineering', 'performance'],
    likes: 245,
    comments: 3,
    createdAt: '2026-06-18T15:30:00Z',
    viewsCount: 940
  },
  {
    id: 'post_8',
    title: 'Scaling engineering teams without losing startup speed',
    content: 'As startup teams grow from 5 to 50 engineers, communication complexity grows exponentially. The biggest mistake leaders make is introducing heavy processes to fix communication gaps. This usually has the opposite effect: it slows everyone down and dilutes ownership.\n\nInstead of process, focus on feature isolation. Structure your teams into small, autonomous units that own a single domain (e.g., Auth, Billing, Feed). Give them their own deployment pipelines, clear API contracts, and the trust to make design decisions. You want to align on goals, but keep execution completely decentralized. It\'s how organizations like Stripe maintain product speed.',
    authorId: 'user_6',
    tags: ['startups', 'management'],
    likes: 180,
    comments: 2,
    createdAt: '2026-06-17T12:00:00Z',
    viewsCount: 710
  },
  {
    id: 'post_9',
    title: 'Typography is the design: Why Space Grotesk feels premium',
    content: 'We often look for complex illustrations or graphics to make our websites look premium. But 90% of web design is typography. If you get your font pairings and hierarchy right, you don\'t need flashy visual assets.\n\nFor Campfire, we pair Space Grotesk (for headers) with Inter (for body copy). Space Grotesk is a geometric sans-serif that has unique quirks (like its curved terminal strokes and open counters) which give it a modern, tech-forward vibe. Inter, on the other hand, is a highly readable neutral sans-serif that excels in small UI displays. The contrast between a quirky header and a clean, legible body text is what makes modern SaaS sites look so balanced and premium.',
    imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&h=675&q=80',
    authorId: 'user_1',
    tags: ['design', 'typography'],
    likes: 310,
    comments: 3,
    createdAt: '2026-06-16T10:10:00Z',
    viewsCount: 1430
  },
  {
    id: 'post_10',
    title: 'How to handle security in local-first web applications',
    content: 'Local-first architecture is gaining a lot of traction because it allows offline usage and feels instantaneous. But it introduces unique security challenges. When the client database is the source of truth, how do you prevent users from tampering with their local state and syncing malicious writes back to the server?\n\nThe key is separating state storage from sync verification. You must treat the local client as completely untrusted. When syncing modifications, the server should run transactional checks, verify cryptographic signatures of the edits, and reject any change that violates business rules. Offline apps don\'t change the rules of security; they just move validation to the sync protocol.',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&h=675&q=80',
    authorId: 'user_10',
    tags: ['engineering', 'security'],
    likes: 155,
    comments: 2,
    createdAt: '2026-06-15T09:40:00Z',
    viewsCount: 820
  },
  {
    id: 'post_11',
    title: 'A developer\'s guide to accessible interactive components',
    content: 'Accessibility (a11y) isn\'t a checklist of HTML tags; it\'s about user intent. When you build a custom dropdown, tab bar, or modal, you are taking on the responsibility of managing focus, keyboard clicks, and screen-reader announcements.\n\nAlways use Radix UI or shadcn/ui primitives. They handle the hard parts of ARIA state attributes, focus trapping, and portal overlays. For example, a dialog should always return focus to the button that opened it when closed. If you build custom elements from scratch, you will almost certainly miss these details. Let\'s build tools that everyone can navigate.',
    imageUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&h=675&q=80',
    authorId: 'user_7',
    tags: ['accessibility', 'engineering'],
    likes: 215,
    comments: 2,
    createdAt: '2026-06-14T14:20:00Z',
    viewsCount: 990
  },
  {
    id: 'post_12',
    title: 'The shift to remote: What we got wrong',
    content: 'When the tech industry shifted to remote work, we tried to replicate the office environment online. We replaced water cooler conversations with Slack channels, and casual check-ins with endless Zoom meetings. The result was digital fatigue.\n\nThe secret to successful remote operations is asynchronous collaboration. Instead of expecting immediate responses, teams should write thorough documentation, design clear project briefs (like RFCs), and allow engineers to work in uninterrupted blocks. At Notion, writing is our culture. It forces clarity of thought and frees up hours of daily meeting times.',
    authorId: 'user_6',
    tags: ['management', 'remotework'],
    likes: 172,
    comments: 2,
    createdAt: '2026-06-13T11:15:00Z',
    viewsCount: 680
  },
  {
    id: 'post_13',
    title: 'Zustand: Why it replaced Redux in my projects',
    content: 'Redux was the gold standard for state management, but it required writing massive amounts of boilerplate (actions, reducers, types, selectors). For most applications, it was over-engineering at its finest.\n\nZustand is a breath of fresh air. It provides a simple, hook-based API, does not wrap your app in providers, and supports clean state updates without magic templates. Best of all, it has native support for middleware like `persist` (local storage sync) out of the box. By importing only what you need using selectors, you prevent unnecessary component re-renders. It\'s state management simplified.',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=1200&h=675&q=80',
    authorId: 'user_8',
    tags: ['react', 'engineering'],
    likes: 260,
    comments: 3,
    createdAt: '2026-06-12T16:00:00Z',
    viewsCount: 1102
  },
  {
    id: 'post_14',
    title: 'Indie hacking in 2026: Designing premium micro-SaaS',
    content: 'The era of building low-quality MVPs and expecting users to pay is over. Users have high standards. If your application looks like a generic Bootstrap template, they will leave immediately. To stand out as a solopreneur, you must design a premium product from day one.\n\nThis means custom color palettes, thoughtful copywriting, interactive onboarding, and micro-animations. You want your app to feel like it was built by a team of 20, not a single developer at 2 AM. Investing time in your design system, custom typography, and layout responsiveness is the highest leverage task you can do for your conversion rate.',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&h=675&q=80',
    authorId: 'user_8',
    tags: ['startups', 'design'],
    likes: 205,
    comments: 3,
    createdAt: '2026-06-11T09:30:00Z',
    viewsCount: 880
  },
  {
    id: 'post_15',
    title: 'Why we chose Space Grotesk and Inter for Campfire',
    content: 'Design decisions are never random. When we started Campfire, we wanted to build a community that felt premium but highly technical. We chose Space Grotesk for headings because of its wide stance and brutalist geometric angles—it gives the brand a distinct, confident voice. \n\nWe paired it with Inter for body text because Inter is optimized for readability on computer screens. Its tall x-height and excellent letter spacing ensure that multi-paragraph tech discussions don\'t feel cluttered. By keeping font weights consistent and using ample line-height (1.6x), reading long posts on Campfire becomes a pleasure.',
    authorId: 'user_9',
    tags: ['design', 'campfire'],
    likes: 140,
    comments: 2,
    createdAt: '2026-06-10T14:40:00Z',
    viewsCount: 720
  },
  {
    id: 'post_16',
    title: 'Vector Databases: Pinecone, Qdrant, or PGVector?',
    content: 'With the rise of RAG (Retrieval-Augmented Generation) and semantic search, vector databases have become a critical part of the modern AI stack. But how do you choose the right one?\n\nIf you want a fully managed service that scales infinitely with minimal setup, Pinecone is still the leader. If you prefer open-source and want deep control over indexing options (like HNSW), Qdrant is incredibly fast and resource-efficient. If you are already running PostgreSQL and want to keep your architecture simple, `pgvector` lets you store vectors right next to your relational data. For 90% of startups, keeping data in Postgres is the right choice.',
    imageUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&h=675&q=80',
    authorId: 'user_5',
    tags: ['ai', 'database'],
    likes: 278,
    comments: 2,
    createdAt: '2026-06-09T08:50:00Z',
    viewsCount: 1320
  },
  {
    id: 'post_17',
    title: 'The psychology of user onboarding',
    content: 'Onboarding is not a tour of your features. It is the journey of showing a user how your product solves their problem. The faster a user reaches their "Aha!" moment—the moment they understand the value—the more likely they are to retain.\n\nFor Campfire, the Aha! moment is finding an interesting discussion and liking it, or writing their first post. That is why our onboarding flows lead directly to a curated feed. We don\'t ask for credit cards or show detailed tutorials. We let the product speak for itself. Keep onboarding clean, frictionless, and focused on value.',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&h=675&q=80',
    authorId: 'user_9',
    tags: ['startups', 'design'],
    likes: 190,
    comments: 2,
    createdAt: '2026-06-08T10:15:00Z',
    viewsCount: 840
  },
  {
    id: 'post_18',
    title: 'CSS variables are the ultimate design system superpowers',
    content: 'Tailwind utility classes are great, but hardcoding hex values across your classes makes them extremely difficult to maintain. By mapping your Tailwind theme configurations to CSS custom variables (variables defined in `:root`), you create a single source of design truth.\n\nThis makes implementing features like dark mode, custom user-defined themes, or branding overwrites incredibly easy. Instead of changing classes, you simply toggle a class on the `<html>` or `<body>` element that alters the CSS variable definitions. It\'s native, fast, requires no JS execution, and runs perfectly in all modern web browsers.',
    imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&h=675&q=80',
    authorId: 'user_7',
    tags: ['design', 'css'],
    likes: 232,
    comments: 2,
    createdAt: '2026-06-07T13:40:00Z',
    viewsCount: 1040
  },
  {
    id: 'post_19',
    title: 'Why we deprecated our legacy API version',
    content: 'Maintaining legacy API systems is a huge security and maintenance burden. Last month, we deprecated our v1 API endpoints. The transition took 6 months of planning, but it reduced our codebase size by 15% and cut database querying overhead in half.\n\nThe key to a successful deprecation is communication. We reached out to affected users individually, provided detailed migration guides, and set up temporary logs that flagged deprecation warnings on incoming request headers. It was a tough decision, but it allows us to ship new Stripe features twice as fast.',
    authorId: 'user_3',
    tags: ['api', 'engineering'],
    likes: 165,
    comments: 2,
    createdAt: '2026-06-06T15:20:00Z',
    viewsCount: 780
  },
  {
    id: 'post_20',
    title: 'The future of React: Server actions and beyond',
    content: 'React Server Actions represent a massive shift in how we think about form submissions and API endpoints. Instead of writing separate fetch requests, you can now invoke async functions directly from your React components that run securely on the server.\n\nThis removes the need for REST or GraphQL middleware in simple applications, reduces bundle sizes, and provides type-safety from database queries all the way to form fields. We\'re working on adding first-class support for server action streaming and optimistic UI helpers in the upcoming release. The boundary between frontend and backend has never been thinner.',
    imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1200&h=675&q=80',
    authorId: 'user_2',
    tags: ['react', 'engineering'],
    likes: 389,
    comments: 2,
    createdAt: '2026-06-05T09:00:00Z',
    viewsCount: 1620
  }
];

export const seedComments: Comment[] = [
  // post_1 comments (5)
  { id: 'c_1', postId: 'post_1', authorId: 'user_2', content: 'Fascinating writeup, Sarah! At Vercel, we have also found that managing focus registries is one of the hardest parts of client-side routing. Have you looked into aria-live attributes for announcing shortcut selections?', createdAt: '2026-06-24T11:00:00Z' },
  { id: 'c_2', postId: 'post_1', authorId: 'user_7', content: 'Central registries are definitely the way to go. We use a similar command palette system in Figma built on top of React Context. It makes keydown routing extremely predictable.', createdAt: '2026-06-24T11:15:00Z' },
  { id: 'c_3', postId: 'post_1', authorId: 'user_1', content: '@alexr Yes, we use standard aria-live regions in our command bar component to notify screen readers when search results or active commands update. It works wonders.', createdAt: '2026-06-24T11:30:00Z' },
  { id: 'c_4', postId: 'post_1', authorId: 'user_8', content: 'This is premium design thinking. Most platforms treat accessibility as a checkmark, but designing workflows for keyboard-only speed makes the app better for power users too.', createdAt: '2026-06-24T12:00:00Z' },
  { id: 'c_5', postId: 'post_1', authorId: 'user_9', content: 'Agreed. One thing we noticed is that the hover delay on tooltips is crucial. Too fast and it feels noisy; too slow and it is useless for learning shortcuts.', createdAt: '2026-06-24T12:45:00Z' },

  // post_2 comments (6)
  { id: 'c_6', postId: 'post_2', authorId: 'user_1', content: 'Spot on, Alex. Splitting the server and client logic was painful at first, but our bundle sizes at Linear dropped by almost 40% when we migrated our issue detail pages to RSC.', createdAt: '2026-06-23T15:00:00Z' },
  { id: 'c_7', postId: 'post_2', authorId: 'user_3', content: 'How do you handle loading states? Are you using Suspense boundaries with skeleton cards or global progress bars?', createdAt: '2026-06-23T15:20:00Z' },
  { id: 'c_8', postId: 'post_2', authorId: 'user_2', content: '@meiling Definitely Suspense boundaries with granular skeletons! Global loaders make the app feel unresponsive. Grp-wise skeletons make the layout load smoothly in chunks.', createdAt: '2026-06-23T15:35:00Z' },
  { id: 'c_9', postId: 'post_2', authorId: 'user_5', content: 'What about state sharing? If a nested client component updates, does it trigger re-fetching on the parent server component?', createdAt: '2026-06-23T16:00:00Z' },
  { id: 'c_10', postId: 'post_2', authorId: 'user_2', content: '@elena_r You can trigger a router refresh! It does not lose client state but triggers server components to re-run and send down updated data structures. Super clean.', createdAt: '2026-06-23T16:15:00Z' },
  { id: 'c_11', postId: 'post_2', authorId: 'user_10', content: 'Security is also a big win here. Knowing database tokens or secrets never leak to the client bundle gives a lot of peace of mind.', createdAt: '2026-06-23T17:00:00Z' },

  // post_3 comments (4)
  { id: 'c_12', postId: 'post_3', authorId: 'user_10', content: 'Stripe\'s API longevity is legendary. As a security engineer, not having to audit deprecated endpoints for backwards security vulnerabilities is an understated benefit.', createdAt: '2026-06-22T10:00:00Z' },
  { id: 'c_13', postId: 'post_3', authorId: 'user_6', content: 'How do you handle migrations for fields that split? Like splitting a `name` field into `first_name` and `last_name`?', createdAt: '2026-06-22T10:30:00Z' },
  { id: 'c_14', postId: 'post_3', authorId: 'user_3', content: '@james_c Great question! The compatibility middleware handles that. If a v2019 client sends `name: "John Doe"`, our layer maps it into `first_name: "John"` and `last_name: "Doe"` before hitting the core database handler.', createdAt: '2026-06-22T10:45:00Z' },
  { id: 'c_15', postId: 'post_3', authorId: 'user_8', content: 'This is the golden standard of developer relations. Nothing ruins a developer\'s day like an API upgrade breaking a production webhook.', createdAt: '2026-06-22T11:30:00Z' },

  // post_4 comments (3)
  { id: 'c_16', postId: 'post_4', authorId: 'user_1', content: '100% support this. Pure white is exhausting. We spent a lot of time on Linear\'s light mode theme to make sure the contrast ratio is accessible but soft on the eyes.', createdAt: '2026-06-21T17:15:00Z' },
  { id: 'c_17', postId: 'post_4', authorId: 'user_4', content: 'That\'s exactly why Campfire defaults to #FCFBF9. It feels very warm and friendly, like reading near a fireplace. Design is product.', createdAt: '2026-06-21T17:45:00Z' },
  { id: 'c_18', postId: 'post_4', authorId: 'user_9', content: 'Indeed. A lot of designers ignore light mode during dark mode hype, but most enterprise operators use light mode during the day.', createdAt: '2026-06-21T18:00:00Z' },

  // post_5 comments (5)
  { id: 'c_19', postId: 'post_5', authorId: 'user_8', content: 'Congrats on the launch, David! The performance optimization definitely shows. Clicking around the feed feels instantaneous.', createdAt: '2026-06-20T11:30:00Z' },
  { id: 'c_20', postId: 'post_5', authorId: 'user_2', content: 'Optimistic UI for likes feels so satisfying. It\'s the small details that elevate a product from an assignment to SaaS grade.', createdAt: '2026-06-20T12:00:00Z' },
  { id: 'c_21', postId: 'post_5', authorId: 'user_4', content: '@alexr Thanks! We spent hours tuning the Zustand action selectors to make sure only the liked post card triggers a re-render.', createdAt: '2026-06-20T12:15:00Z' },
  { id: 'c_22', postId: 'post_5', authorId: 'user_3', content: 'Is there a plan for real-time notifications when someone comments on your post?', createdAt: '2026-06-20T13:00:00Z' },
  { id: 'c_23', postId: 'post_5', authorId: 'user_4', content: '@meiling Yes! Real-time notifications and activity feeds are on the roadmap for our next major release cycle.', createdAt: '2026-06-20T13:15:00Z' },

  // post_6 comments (4)
  { id: 'c_24', postId: 'post_6', authorId: 'user_6', content: 'Structured reasoning loops are indeed the key. Simple system instructions fail the moment a user asks for something multi-step.', createdAt: '2026-06-19T09:00:00Z' },
  { id: 'c_25', postId: 'post_6', authorId: 'user_10', content: 'Security in tool execution is crucial. An agent that can execute shell commands or write code needs strict boundaries, otherwise you\'re looking at remote code execution risks.', createdAt: '2026-06-19T09:30:00Z' },
  { id: 'c_26', postId: 'post_6', authorId: 'user_5', content: '@vikram_p Absolutely. We restrict our tools to run in sandboxed Docker containers and parse all outputs through structured JSON schemas.', createdAt: '2026-06-19T09:45:00Z' },
  { id: 'c_27', postId: 'post_6', authorId: 'user_8', content: 'Building user interfaces for this is a huge challenge. How do you show an agent\'s "thought process" without overwhelming the user?', createdAt: '2026-06-19T10:15:00Z' },

  // post_7 comments (3)
  { id: 'c_28', postId: 'post_7', authorId: 'user_7', content: 'Yes! Keeping ratios locked is standard practice now, but it\'s shocking how many major news sites still skip this and jump text blocks around.', createdAt: '2026-06-18T16:00:00Z' },
  { id: 'c_29', postId: 'post_7', authorId: 'user_1', content: 'We built a custom `<Image>` component in Linear that automatically extracts metadata height/width to lock aspect-ratios before loading. Absolute lifesaver.', createdAt: '2026-06-18T16:20:00Z' },
  { id: 'c_30', postId: 'post_7', authorId: 'user_2', content: '@sarah_j Exactly. Decoupling the dimensions from the network request is key for layout stability.', createdAt: '2026-06-18T16:30:00Z' },

  // post_8 comments (2)
  { id: 'c_31', postId: 'post_8', authorId: 'user_9', content: 'Agreed. Autonomous feature teams increase velocity because they reduce blockages. But how do you maintain visual and architectural consistency?', createdAt: '2026-06-17T12:30:00Z' },
  { id: 'c_32', postId: 'post_8', authorId: 'user_6', content: '@chloe_d We solve this through central design systems (shared component registries) and engineering RFC audits. Shared tools, separate implementations.', createdAt: '2026-06-17T13:00:00Z' },

  // post_9 comments (3)
  { id: 'c_33', postId: 'post_9', authorId: 'user_4', content: 'Space Grotesk has this retro-modern feeling that really stands out. Pair that with nice letter-spacing and the site immediately looks premium.', createdAt: '2026-06-16T11:00:00Z' },
  { id: 'c_34', postId: 'post_9', authorId: 'user_7', content: 'Don\'t forget color contrast! A quirky font is useless if the font-weight is too thin or color is too faint for readable accessibility.', createdAt: '2026-06-16T11:15:00Z' },
  { id: 'c_35', postId: 'post_9', authorId: 'user_1', content: '@hana_s Absolutely. We ensure all text layers on Linear pass WCAG AA compliance ratios, keeping our gray shades dark enough.', createdAt: '2026-06-16T11:30:00Z' },

  // post_10 comments (2)
  { id: 'c_36', postId: 'post_10', authorId: 'user_5', content: 'Sync transformations are a solid pattern. It is basically the security verification engine for CRDTs.', createdAt: '2026-06-15T10:15:00Z' },
  { id: 'c_37', postId: 'post_10', authorId: 'user_10', content: '@elena_r Exactly. You cannot trust the client to tell the truth. Cryptographic signatures verify *who* did it, server policies verify *if* they were allowed to.', createdAt: '2026-06-15T10:45:00Z' },

  // post_11 comments (2)
  { id: 'c_38', postId: 'post_11', authorId: 'user_8', content: 'Keyboard trapping in modals is a classic fail. Thanks for highlighting Radix UI, it makes these details trivial to implement.', createdAt: '2026-06-14T15:00:00Z' },
  { id: 'c_39', postId: 'post_11', authorId: 'user_7', content: '@marcus_t Yes! Primitives let you focus on custom styling and interaction design without reinventing standard browser behaviors.', createdAt: '2026-06-14T15:30:00Z' },

  // post_12 comments (2)
  { id: 'c_40', postId: 'post_12', authorId: 'user_8', content: 'Asynchronous work is a developer\'s dream. It removes context switching and allows hours of deep coding flow.', createdAt: '2026-06-13T12:00:00Z' },
  { id: 'c_41', postId: 'post_12', authorId: 'user_6', content: '@marcus_t Agreed! And the written documentation also serves as a history log for new hires onboarding.', createdAt: '2026-06-13T12:30:00Z' },

  // post_13 comments (3)
  { id: 'c_42', postId: 'post_13', authorId: 'user_2', content: 'Zustand is fantastic. Redux always felt like a lot of work for simple stores. The selectors make it incredibly fast.', createdAt: '2026-06-12T16:30:00Z' },
  { id: 'c_43', postId: 'post_13', authorId: 'user_4', content: 'The local storage middleware is what won me over. One line of configuration and all likes/comments persist. Unbelievable.', createdAt: '2026-06-12T16:45:00Z' },
  { id: 'c_44', postId: 'post_13', authorId: 'user_8', content: '@alexr Absolutely. Keeping the API footprint small is one of Zustand\'s biggest strengths.', createdAt: '2026-06-12T17:00:00Z' },

  // post_14 comments (3)
  { id: 'c_45', postId: 'post_14', authorId: 'user_1', content: 'Design builds trust. If you are handling user data or billing, a clean, high-fidelity UI makes you look established.', createdAt: '2026-06-11T10:00:00Z' },
  { id: 'c_46', postId: 'post_14', authorId: 'user_9', content: 'True. A messy UI hints at a messy codebase. Premium aesthetics communicate premium quality in operations.', createdAt: '2026-06-11T10:15:00Z' },
  { id: 'c_47', postId: 'post_14', authorId: 'user_8', content: '@sarah_j Exactly. The visual design is the product\'s first handshake with the customer.', createdAt: '2026-06-11T11:00:00Z' },

  // post_15 comments (2)
  { id: 'c_48', postId: 'post_15', authorId: 'user_4', content: 'The typography is the reason I spend so much time on the app. It\'s a very comfortable layout.', createdAt: '2026-06-10T15:00:00Z' },
  { id: 'c_49', postId: 'post_15', authorId: 'user_9', content: '@david_k Appreciate the feedback! We spent a lot of time adjusting the line-height parameters.', createdAt: '2026-06-10T15:30:00Z' },

  // post_16 comments (2)
  { id: 'c_50', postId: 'post_16', authorId: 'user_3', content: 'PGVector is perfect for getting started. Keeps the architecture simple and database operational costs low.', createdAt: '2026-06-09T09:30:00Z' },
  { id: 'c_51', postId: 'post_16', authorId: 'user_5', content: '@meiling Agreed. For early stage startups, PGVector is usually the optimal choice before scaling.', createdAt: '2026-06-09T10:00:00Z' },

  // post_17 comments (2)
  { id: 'c_52', postId: 'post_17', authorId: 'user_6', content: 'Show, don\'t tell. Standard software tours are immediate "skip" targets for most developers anyway.', createdAt: '2026-06-08T11:00:00Z' }
];
