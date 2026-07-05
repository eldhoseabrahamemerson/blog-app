import Link from "next/link";
import { mockPosts } from "@/lib/mockData";
import BlogCard from "@/components/BlogCard";
import FeaturedPost from "@/components/FeaturedPost";
import { Search, Flame, Grid3X3, Layers } from "lucide-react";

interface HomeProps {
  searchParams: Promise<{
    category?: string;
    search?: string;
  }>;
}

const categories = ["All", "Technology", "Design", "Productivity", "Career"];

export default async function Home({ searchParams }: HomeProps) {
  const { category = "All", search = "" } = await searchParams;

  const activeCategory = category;
  const activeSearch = search.toLowerCase();

  // Filter posts based on category and search query
  let filteredPosts = [...mockPosts];

  if (activeCategory !== "All") {
    filteredPosts = filteredPosts.filter(
      (post) => post.category.toLowerCase() === activeCategory.toLowerCase()
    );
  }

  if (activeSearch) {
    filteredPosts = filteredPosts.filter(
      (post) =>
        post.title.toLowerCase().includes(activeSearch) ||
        post.excerpt.toLowerCase().includes(activeSearch) ||
        post.tags.some((tag) => tag.toLowerCase().includes(activeSearch))
    );
  }

  // Identify the featured post. (First featured post in mock list, or first post in filtered list if searching)
  const isFiltering = activeCategory !== "All" || activeSearch !== "";
  
  // Find featured post from original list if not filtering
  const featuredPost = !isFiltering 
    ? mockPosts.find((p) => p.featured) || mockPosts[0]
    : null;

  // Remaining posts to show in the grid
  const gridPosts = featuredPost
    ? filteredPosts.filter((post) => post.id !== featuredPost.id)
    : filteredPosts;

  return (
    <div className="flex-1 w-full bg-slate-50/30 transition-colors duration-300 dark:bg-slate-950 pb-20">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-28">
        {/* Decorative subtle gradient sphere backgrounds */}
        <div className="absolute top-[-20%] left-[-10%] h-[600px] w-[600px] rounded-full bg-violet-600/10 blur-[120px] dark:bg-violet-900/10 pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[400px] w-[400px] rounded-full bg-fuchsia-600/10 blur-[100px] dark:bg-fuchsia-900/10 pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 rounded-full border border-slate-200/60 bg-white/60 px-3 py-1 text-xs font-semibold text-slate-800 backdrop-blur-md dark:border-slate-800/60 dark:bg-slate-900/40 dark:text-slate-200">
            <Flame className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400 animate-pulse" />
            <span>Powering Next-Gen Developer Ideas</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl dark:text-white leading-[1.15]">
            Stay Curious. Discover the <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-500 bg-clip-text text-transparent">
              Future of Coding
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            A corner of the internet dedicated to building high-performance web applications, styling gorgeous interfaces, and mastering engineering workflows.
          </p>
        </div>
      </section>

      {/* Main Articles Area */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Category Pills & Info Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200/50 pb-6 dark:border-slate-800/40 mb-10">
          
          {/* Categories Horizontal Tabs */}
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-thin">
            <Layers className="h-4 w-4 mr-2 text-slate-400 shrink-0" />
            {categories.map((cat) => {
              const isActive = activeCategory.toLowerCase() === cat.toLowerCase();
              // Preserve current search if exists when changing category
              const href = cat === "All"
                ? activeSearch ? `/?search=${activeSearch}` : "/"
                : `/?category=${cat}${activeSearch ? `&search=${activeSearch}` : ""}`;

              return (
                <Link
                  key={cat}
                  href={href}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all duration-300 ${
                    isActive
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950 shadow-sm"
                      : "bg-slate-100/80 text-slate-600 hover:bg-slate-200/85 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
                  }`}
                >
                  {cat}
                </Link>
              );
            })}
          </div>

          {/* Results feedback */}
          {isFiltering && (
            <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <span>Showing <strong>{filteredPosts.length}</strong> results</span>
              {activeSearch && (
                <>
                  <span>for</span>
                  <span className="px-2 py-0.5 rounded bg-violet-100 text-violet-700 font-semibold dark:bg-violet-950/40 dark:text-violet-300">
                    &ldquo;{activeSearch}&rdquo;
                  </span>
                </>
              )}
              <Link href="/" className="text-violet-600 dark:text-violet-400 font-bold hover:underline ml-2">
                Clear Filters
              </Link>
            </div>
          )}
        </div>

        {/* Featured Post Card */}
        {featuredPost && (
          <div className="mb-16">
            <FeaturedPost post={featuredPost} />
          </div>
        )}

        {/* Grid Title */}
        <div className="flex items-center space-x-2 mb-8">
          <Grid3X3 className="h-5 w-5 text-violet-600 dark:text-violet-400" />
          <h3 className="text-xl font-bold text-slate-950 dark:text-white">
            {featuredPost ? "Latest Articles" : "Articles"}
          </h3>
        </div>

        {/* Cards Grid */}
        {gridPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {gridPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800 p-8">
            <div className="flex justify-center mb-4">
              <Search className="h-12 w-12 text-slate-300 dark:text-slate-700" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">No articles found</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              We couldn&apos;t find any articles matching your filters. Try checking your spelling or selecting another topic.
            </p>
            <div className="mt-6">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-violet-700 transition-colors"
              >
                Reset all filters
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
