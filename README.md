# ⚙️ Oronium Blog

Oronium Blog is a state-of-the-art, high-performance web application built with **Next.js 15 (App Router)**, **React Query (TanStack Query) v5**, and **Tailwind CSS v4**. It features pixel-perfect layout spacings and font sizing aligned with the **Beyond UI Figma/Dribbble Design System**, server-side rendering (SSR) with React Query Hydration, and full integration with a live **mockapi.io** backend.

---

## 🚀 Key Features

* **⚡ SSR + React Query Hydration:** Prefetches queries on the server side (`src/app/page.tsx` and `src/app/posts/[id]/page.tsx`) and hydrates them on mount within a `<HydrationBoundary>`. This ensures search engine crawlability and indexability (SEO) without client-side loading flashes or layout shifts (CLS).
* **🌐 Connected Mock API Backend:** Connected to a live [mockapi.io](https://mockapi.io) endpoint hosting 6 realistic developer and designer blog posts.
* **🔧 Resilient Build Safeguards:** Avoids relative fetch errors during Next.js static evaluation at build time by reading from the local fallback array when offline or during static compilation, falling back dynamically on the client or if the API env var is active.
* **🔎 SEO-Optimized URL Search:** Integrates search queries and category choices directly into URL parameters (`?search=...&category=...`). Your searches are fully shareable, history-compliant, and SSR-ready.
* **📬 Dynamic Router & SEO Metatags:** Dynamic pages render details and programmatically generate custom meta title, description, and OpenGraph/Twitter card arrays based on the active article's attributes.
* **💬 Discussion Threads:** Uses React Query queries for live comments retrieval and mutations for response submissions. Invalidation triggers background updates of the discussion thread.
* **🌓 Zero-Flash Dark Mode:** Leverages a custom inline head script to detect saved themes and toggle `.dark` on `<html>` before React paints the DOM, completely removing dark mode layout flashes.
* **🎨 Premium Aesthetic UI:** Modern typography matching system fonts, custom horizontal categories scrollbar, glassmorphic headers, and fine-line grid components.

---

## 🛠️ Technology Stack

* **Core Framework:** Next.js (App Router, dynamic page rendering)
* **State & Caching:** TanStack React Query v5
* **Styling Engine:** Tailwind CSS v4 (CSS-first config)
* **Animations:** Framer Motion (hover scales and entry translations)
* **Icons:** Lucide React
* **Language:** TypeScript (Strict typing check)

---

## 🚦 Getting Started

Follow these steps to run the Oronium Blog app locally:

### 1. Project Configuration
The project is already pre-configured to point to your live MockAPI project. The root directory contains a `.env.local` file with the following variable:
```env
NEXT_PUBLIC_API_URL=https://6a4e757ee785c9ef536cdcdb.mockapi.io/api/v1
```

### 2. Install Dependencies
Navigate into the project root directory and install required npm packages:
```bash
cd C:\Users\ELDHOSE\.gemini\antigravity\scratch\nextjs-blog-app
npm install
```

### 3. Start the Development Server
Run the local next server:
```bash
npm run dev
```
The server will start at **[http://localhost:3000](http://localhost:3000)**. Open your browser and navigate to this link.

---

## 🏗️ Production Build

To inspect the build size and compile the optimized production-ready bundle:

```bash
# Compile and build the application
npm run build

# Start the built application locally
npm run start
```

---

## 🛡️ Coding Best Practices

* **TypeScript Safe:** Typed contracts for all schemas (`BlogPost`, `Author`, `Comment`).
* **Unused Import Cleanups:** Codebase runs cleanly under ESLint checking.
* **Component Splitting:** Header search component is isolated within a `<Suspense>` boundary to prevent CSR bailout build errors.
* **Responsive Image Layouts:** Utilizes Next.js `<Image />` tags with custom sizing layouts to preserve structural aspects and prevent layout shifts.
* **Design File Alignment:** Pixel-perfect margin configurations, avatar layout sizes, tags, grid gap metrics (`gap-10`), and padding properties to mirror Beyond UI's Figma guidelines.
