export interface Author {
  name: string;
  avatar: string;
  role: string;
}

export interface Comment {
  id: string;
  postId: string;
  authorName: string;
  authorEmail: string;
  content: string;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  coverImage: string;
  author: Author;
  date: string;
  readTime: string;
  tags: string[];
  likes: number;
  views: number;
  featured?: boolean;
}

export const mockPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Future of Web Development: Next.js 15 and Beyond",
    slug: "future-of-web-development-nextjs-15",
    excerpt: "Explore the cutting-edge features of Next.js 15, React Compiler, Server Actions, and how they shape the modern rendering patterns of modern web interfaces.",
    content: `<p>Web development is evolving at an unprecedented pace, and at the forefront of this revolution is Next.js 15. In this deep dive, we'll explore how the new React Compiler, Server Actions, and advanced caching heuristics are shaping the future of user interfaces.</p>
    <h3>The React Compiler: A Paradigm Shift</h3>
    <p>For years, React developers have spent significant cognitive effort optimizing components using <code>useMemo</code>, <code>useCallback</code>, and <code>React.memo</code>. The React Compiler (formerly React Forget) changes everything. By automatically memoizing component trees, hooks, and dependencies at build time, it eliminates the need for manual optimization while ensuring pixel-perfect render efficiency.</p>
    <blockquote>"The best code is the code you don't have to write, and the React Compiler is the ultimate expression of this philosophy."</blockquote>
    <h3>Server Components & Streaming</h3>
    <p>Next.js 15 continues to refine React Server Components (RSC). By combining static rendering with dynamic streaming, applications can deliver instant initial load times (First Contentful Paint) while streaming in slow-loading data blocks progressively. This results in incredibly responsive interfaces that feel instantaneous to the end-user.</p>
    <h3>Conclusion</h3>
    <p>Next.js 15 is not just an incremental update; it represents a fundamental shift in how we architect web applications. By shifting performance optimizations to the compiler and leveraging server-first architectures, developers can focus on what truly matters: creating delightful user experiences.</p>`,
    category: "Technology",
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Alex Rivera",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
      role: "Lead Frontend Engineer"
    },
    date: "July 2, 2026",
    readTime: "6 min read",
    tags: ["Next.js", "React", "Web Dev", "SSR"],
    likes: 342,
    views: 1824,
    featured: true
  },
  {
    id: "2",
    title: "Mastering Glassmorphism: Implementing Sleek UI Aesthetics",
    slug: "mastering-glassmorphism-ui-aesthetics",
    excerpt: "Learn how to use CSS backdrop-filters, subtle gradients, and borders to create stunning, premium glassmorphism layouts that look gorgeous in dark mode.",
    content: `<p>Glassmorphism has taken the design world by storm. Characterized by a frosted-glass effect, multi-layered hierarchies, and vibrant background glow, this visual style creates depth and elegance. Here is how you can master it in your Tailwind CSS project.</p>
    <h3>The Core Pillars of Glassmorphism</h3>
    <p>To create a realistic frosted glass look, you need four key ingredients:</p>
    <ul>
      <li><strong>Translucency:</strong> A semi-transparent background (e.g., <code>bg-white/10</code> or <code>bg-black/20</code>).</li>
      <li><strong>Background Blur:</strong> Using backdrop filters to blur elements behind the panel (e.g., <code>backdrop-blur-md</code>).</li>
      <li><strong>Fine Borders:</strong> A thin, light border with low opacity to define the container's edge.</li>
      <li><strong>Vibrant Backgrounds:</strong> Colorful, organic gradients behind the glass panels to show off the refraction.</li>
    </ul>
    <h3>Tailwind Implementation</h3>
    <p>Implementing glassmorphism in Tailwind is remarkably simple thanks to built-in backdrop filter classes. Here is a quick markup template:</p>
    <pre><code>&lt;div class="bg-white/10 dark:bg-black/30 backdrop-blur-md border border-white/20 dark:border-white/10 rounded-2xl p-6 shadow-xl"&gt;
  &lt;h3 class="text-white"&gt;Frosted Panel&lt;/h3&gt;
&lt;/div&gt;</code></pre>
    <p>By using fine borders and subtle shadows, you can make the glass pop against any background, creating a state-of-the-art interface.</p>`,
    category: "Design",
    coverImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Sophia Martinez",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
      role: "UI/UX Designer"
    },
    date: "June 28, 2026",
    readTime: "4 min read",
    tags: ["UI Design", "TailwindCSS", "CSS", "Aesthetics"],
    likes: 215,
    views: 948
  },
  {
    id: "3",
    title: "10 Productivity Hacks for Remote Software Engineers",
    slug: "10-productivity-hacks-remote-engineers",
    excerpt: "Distractions, screen fatigue, and context switching can ruin remote work. Here are ten proven techniques to stay in the zone and ship code daily.",
    content: `<p>Remote work offers incredible flexibility, but it also comes with a unique set of challenges: home distractions, isolation, and the blending of work-life boundaries. Over the last five years of remote engineering, I've honed these ten habits to maximize productivity and maintain peace of mind.</p>
    <h3>1. Separate Your Contexts</h3>
    <p>Your brain associates physical spaces with activities. If you work from your bed, your brain struggles to switch to high-performance focus mode, and conversely, sleep quality suffers. Create a dedicated workspace—even if it's just a specific chair or desk corner—and use it exclusively for work.</p>
    <h3>2. The 'Two-Hour Block' Rule</h3>
    <p>Engineering requires deep focus. A single Slack notification can derail twenty minutes of mental architecture mapping. Block out two periods of 2 hours on your calendar every day for deep work. Close Slack, close Email, put your phone in another room, and write code.</p>
    <h3>3. Automate Your Environment</h3>
    <p>Spend time configuring shell aliases, key bindings, and CI/CD triggers. If you perform a task three times a day, write a script for it. The cumulative cognitive load saved by automation is immense.</p>`,
    category: "Productivity",
    coverImage: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Marcus Chen",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
      role: "Senior Staff Developer"
    },
    date: "June 25, 2026",
    readTime: "8 min read",
    tags: ["Remote Work", "Productivity", "Career", "Developer Life"],
    likes: 512,
    views: 2450
  },
  {
    id: "4",
    title: "Building TypeScript APIs with High Performance and Typings",
    slug: "building-typescript-apis-high-performance",
    excerpt: "A comprehensive guide to constructing robust backend microservices with TypeScript, validation schemas (Zod), and ultra-fast runtimes.",
    content: `<p>TypeScript has conquered the frontend, and it is rapidly doing the same for backend microservices. In this tutorial, we will walk through the architecture of a high-performance HTTP server using TypeScript, Hono, and Bun, securing it with Zod schema validation.</p>
    <h3>Why Runtime Speed Matters</h3>
    <p>In serverless and edge environments, cold starts and CPU runtime directly dictate latency and hosting bills. Using compiled runtime environments or light-weight frameworks like Hono can reduce API response times to single-digit milliseconds while handling thousands of requests per second.</p>
    <h3>Schema Validation: The First Line of Defense</h3>
    <p>Never trust client input. By coupling TypeScript types with runtime validation using libraries like Zod, you ensure that incoming payloads match your structures before they ever hit your database adapters.</p>
    <pre><code>import { z } from 'zod';

const UserSchema = z.object({
  username: z.string().min(3),
  email: z.string().email(),
});</code></pre>
    <p>This approach gives you compile-time safety and runtime integrity with minimal boilerplate.</p>`,
    category: "Technology",
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Alex Rivera",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
      role: "Lead Frontend Engineer"
    },
    date: "June 20, 2026",
    readTime: "5 min read",
    tags: ["TypeScript", "APIs", "Node.js", "Backend"],
    likes: 189,
    views: 1205
  },
  {
    id: "5",
    title: "The Art of Clean Styling: Embracing Tailwind v4 Customizations",
    slug: "art-of-clean-styling-tailwind-v4",
    excerpt: "Dive into Tailwind v4's new CSS-first configuration, streamlined utility classes, and optimized engine for building blazing fast layouts.",
    content: `<p>Tailwind CSS v4 introduces a revolutionary shift in utility configuration. Moving away from the traditional <code>tailwind.config.js</code> file, v4 leverages a CSS-first approach using standard <code>@theme</code> directives right inside your global stylesheet. Let's see how this improves developer experience.</p>
    <h3>No More Javascript Configuration Files</h3>
    <p>In Tailwind v4, custom theme tokens are declared using pure CSS syntax. It feels closer to native web design while retaining the full power of Tailwind's build engine:</p>
    <pre><code>@theme {
  --color-primary: #a855f7;
  --color-secondary: #ec4899;
  --font-display: 'Outfit', sans-serif;
}</code></pre>
    <p>The compiler reads these properties and auto-generates custom classes like <code>bg-primary</code>, <code>text-secondary</code>, and <code>font-display</code> seamlessly.</p>
    <h3>Lightning Fast Build Runtimes</h3>
    <p>Using a Rust-powered parser, Tailwind v4 compiles stylesheets up to 10x faster than previous iterations. This guarantees instant Hot Module Replacement (HMR) responses during development and highly pruned, minified bundles in production environments.</p>`,
    category: "Design",
    coverImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Sophia Martinez",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
      role: "UI/UX Designer"
    },
    date: "June 15, 2026",
    readTime: "4 min read",
    tags: ["TailwindCSS", "CSS", "Frontend", "Design System"],
    likes: 290,
    views: 1432
  },
  {
    id: "6",
    title: "Navigating Career Growth: From Junior Dev to Tech Lead",
    slug: "navigating-career-growth-to-tech-lead",
    excerpt: "Transitioning to leadership requires a shift in mindset from writing code to enabling teams. Discover the essential skills needed for this growth.",
    content: `<p>Moving up the software engineering ladder is rarely just about coding faster. As you progress from junior developer to mid-level, senior, and ultimately tech lead, your impact shifts from individual output to team enablement. Here is the blueprint for that transition.</p>
    <h3>The senior engineering paradox</h3>
    <p>As a junior developer, your success is measured by tickets closed. But as a senior or lead developer, you are measured by how much you help others close tickets. You must learn to delegate, mentor, and define architecture rather than writing all the core modules yourself.</p>
    <h3>System Design & Communications</h3>
    <p>The hardest parts of software engineering are alignment and trade-offs. Writing technical proposals, conducting design reviews, and explaining complex systems to stakeholders become your primary activities. Focus on communication skills, because a great architect is only as good as their ability to explain their system.</p>`,
    category: "Career",
    coverImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Marcus Chen",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
      role: "Senior Staff Developer"
    },
    date: "June 10, 2026",
    readTime: "7 min read",
    tags: ["Mentorship", "Career Development", "Tech Lead", "Engineering"],
    likes: 423,
    views: 2190
  }
];

// In-memory mock comments store
export const mockComments: Record<string, Comment[]> = {
  "1": [
    {
      id: "c1",
      postId: "1",
      authorName: "Jane Doe",
      authorEmail: "jane@example.com",
      content: "This is a great write-up! Really excited about Next.js 15, especially the React Compiler. Goodbye manual memoization!",
      createdAt: "July 3, 2026 at 10:14 AM"
    },
    {
      id: "c2",
      postId: "1",
      authorName: "John Smith",
      authorEmail: "john@example.com",
      content: "I've been testing streaming in dynamic pages and it is a night and day difference for core web vitals. Thanks for the details.",
      createdAt: "July 3, 2026 at 2:30 PM"
    }
  ],
  "2": [
    {
      id: "c3",
      postId: "2",
      authorName: "Elena Vlasova",
      authorEmail: "elena@example.com",
      content: "The glassmorphism effect is gorgeous when done correctly. Too many sites overdo the blur or border opacity. Thanks for listing the key rules!",
      createdAt: "June 29, 2026 at 9:05 AM"
    }
  ]
};
