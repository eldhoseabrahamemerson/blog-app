# ⚙️ Oronium Blog

Oronium Blog is a state-of-the-art, high-performance web application built with **Next.js**, **React Query**, and **Tailwind CSS**. It showcases server-side rendering (SSR), dynamic SEO metadata generation, instant text searches, horizontal topic filters, interactive comment systems, and class-based dark mode toggles with page flash prevention.

---

## 🚀 Key Features

* **⚡ Server-Side Rendered (SSR) Homepage:** All articles are loaded and filtered directly on the server according to URL parameters, preserving fast Initial Page Load and search-engine indexability.
* **🔎 SEO-Optimized URL Search:** Integrates search queries and category choices directly into URL parameters (`?search=...&category=...`). Your search terms are fully shareable, history-compliant, and SSR-ready.
* **📬 Dynamic Router & SEO Metatags:** Dynamic pages render details and programmatically generate custom meta title, description, and OpenGraph/Twitter card arrays based on the article's attributes.
* **💬 Live Discussion Threads:** Uses **TanStack Query (React Query)** to fetch comments and dispatch response mutations. Thread queries are invalidated upon successful comments submission to reload discussions in the background.
* **🌓 Zero-Flash Dark Mode:** Leverages a custom inline head script to detect saved themes and toggle `.dark` on `<html>` before React paints the DOM, completely removing dark mode layout flashes.
* **🎨 Premium Aesthetic UI:** Modern typography matching Geist fonts, custom horizontal categories scrollbar, glassmorphic headers, and fine-line grid components.

---

## 🛠️ Technology Stack

* **Core Framework:** Next.js (App Router, dynamic page rendering)
* **Language:** TypeScript (Strict typing check)
* **Styling Engine:** Tailwind CSS v4 (CSS-first config)
* **State & Caching:** TanStack React Query v5
* **Animations:** Framer Motion (hover scales and entry translations)
* **Icons:** Lucide React

---

## 📂 Project Architecture

```text
src/
├── app/
│   ├── api/
│   │   ├── posts/
│   │   │   ├── route.ts         # Mock backend filtering & listings
│   │   │   └── [id]/
│   │   │       └── route.ts     # Comment POST and single-post GET queries
│   │   posts/
│   │   └── [id]/
│   │       └── page.tsx         # SSR dynamic article detail view
│   ├── globals.css              # Tailwind configuration, theme variables
│   ├── layout.tsx               # Providers wrapper, structural body templates
│   └── page.tsx                 # SSR Homepage, featured layouts
├── components/
│   ├── BlogCard.tsx             # Hover-animated listing cards
│   ├── FeaturedPost.tsx         # Large top-hero showcase
│   ├── CommentSection.tsx       # Discussion component (React Query hooks)
│   ├── Header.tsx               # Nav navigation, dark-mode button
│   ├── SearchBar.tsx            # URL parameter synced search input
│   ├── Footer.tsx               # Brand info and Newsletter sign-up
│   └── Providers.tsx            # QueryClient and Theme context providers
├── lib/
│   └── mockData.ts              # Blog dataset & comment array structures
```

---

## 🚦 Getting Started

Follow these steps to run the Oronium Blog app locally:

### 1. Prerequisites
Ensure you have **Node.js** (v18.17.0 or higher recommended) and **npm** installed.
* To check node version: `node -v`
* To check npm version: `npm -v`

### 2. Install Dependencies
Clone the repository, navigate into the project root directory, and install required npm packages:
```bash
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
