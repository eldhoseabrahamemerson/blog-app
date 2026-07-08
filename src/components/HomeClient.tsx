"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { getPosts } from "@/lib/api";
import BlogCard from "./BlogCard";
import FeaturedPost from "./FeaturedPost";
import { Search, Flame, Grid3X3, Layers } from "lucide-react";

interface HomeClientProps {
  category: string;
  search: string;
}

const categories = ["All", "Technology", "Design", "Productivity", "Career"];

export default function HomeClient({ category, search }: HomeClientProps) {
  // Query posts using React Query, which will hydrate instantly from prefetch cache
  const { data: posts = [], isLoading, isError } = useQuery({
    queryKey: ["posts", category, search],
    queryFn: () => getPosts(category, search),
  });

  const activeCategory = category;
  const activeSearch = search.toLowerCase();

  // Find the featured post from posts (mockPosts) if no filters are active
  const isFiltering = activeCategory !== "All" || activeSearch !== "";
  
  // Find featured post from posts list
  const featuredPost = !isFiltering 
    ? posts.find((p) => p.featured) || posts[0]
    : null;

  // Grid posts: excluding featured post
  const gridPosts = featuredPost
    ? posts.filter((post) => post.id !== featuredPost.id)
    : posts;

  return (
    <div className="flex-1 w-full bg-slate-50/20 transition-colors duration-300 dark:bg-slate-950 pb-24">
      {/* Beyond UI Inspired Hero Area */}
      <section className="relative overflow-hidden pt-16 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-32">
        <div className="absolute top-[-25%] left-[-15%] h-[600px] w-[600px] rounded-full bg-violet-600/5 blur-[120px] dark:bg-violet-900/5 pointer-events-none" />
        <div className="absolute bottom-[-15%] right-[-15%] h-[500px] w-[500px] rounded-full bg-fuchsia-600/5 blur-[100px] dark:bg-fuchsia-900/5 pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 rounded-full border border-slate-200/50 bg-white/50 px-3.5 py-1.5 text-xs font-semibold text-slate-800 backdrop-blur-md dark:border-slate-800/40 dark:bg-slate-900/30 dark:text-slate-200">
            <Flame className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400 animate-pulse" />
            <span>Beyond UI Design Philosophy</span>
          </div>

          <h1 className="mt-8 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white leading-[1.12]">
            Thoughts, Stories & <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-500 bg-clip-text text-transparent">
              Creative Ideas
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-500 dark:text-slate-400">
            Exploring the intersection of modern frontend architectures, clean user interface systems, and high performance development workflows.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Category Pills & Info Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200/40 pb-8 dark:border-slate-800/30 mb-12">
          
          {/* Categories Tab Selector */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-thin">
            <Layers className="h-4 w-4 mr-2 text-slate-400 shrink-0" />
            {categories.map((cat) => {
              const isActive = activeCategory.toLowerCase() === cat.toLowerCase();
              const href = cat === "All"
                ? activeSearch ? `/?search=${activeSearch}` : "/"
                : `/?category=${cat}${activeSearch ? `&search=${activeSearch}` : ""}`;

              return (
                <Link
                  key={cat}
                  href={href}
                  className={`rounded-full px-4.5 py-2 text-xs font-bold transition-all duration-300 ${
                    isActive
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950 shadow-sm"
                      : "bg-slate-100/60 text-slate-500 hover:bg-slate-200/80 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
                  }`}
                >
                  {cat}
                </Link>
              );
            })}
          </div>

          {/* Results Feedback details */}
          {isFiltering && (
            <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <span>Showing <strong>{posts.length}</strong> results</span>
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

        {/* Loading / Error States */}
        {isLoading && (
          <div className="space-y-16">
            <div className="h-96 w-full animate-pulse rounded-3xl bg-slate-100 dark:bg-slate-800/40" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="h-72 w-full animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800/40" />
              <div className="h-72 w-full animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800/40" />
              <div className="h-72 w-full animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800/40" />
            </div>
          </div>
        )}

        {isError && (
          <div className="text-center py-20 text-rose-500 font-medium">
            Failed to load blog posts. Please check your mock API endpoint.
          </div>
        )}

        {!isLoading && !isError && (
          <>
            {/* Featured Post Card */}
            {featuredPost && (
              <div className="mb-20">
                <FeaturedPost post={featuredPost} />
              </div>
            )}

            {/* Grid Header */}
            <div className="flex items-center space-x-2.5 mb-10">
              <Grid3X3 className="h-5 w-5 text-violet-600 dark:text-violet-400" />
              <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {featuredPost ? "Latest Articles" : "Articles"}
              </h3>
            </div>

            {/* Cards Grid layout */}
            {gridPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {gridPosts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800 p-8">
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
          </>
        )}

      </div>
    </div>
  );
}
