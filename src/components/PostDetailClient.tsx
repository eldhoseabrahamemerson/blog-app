"use client";

import Link from "next/link";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { getPostDetails, getPosts } from "@/lib/api";
import CommentSection from "./CommentSection";
import BlogCard from "./BlogCard";
import { ArrowLeft, Clock, Eye, Heart, Calendar } from "lucide-react";

interface PostDetailClientProps {
  postId: string;
}

export default function PostDetailClient({ postId }: PostDetailClientProps) {
  // Query post details and comments from hydrated React Query cache
  const { data, isLoading, isError } = useQuery({
    queryKey: ["post", postId],
    queryFn: () => getPostDetails(postId),
  });

  // Query all posts to determine related articles dynamically from API (placed unconditionally at top level)
  const { data: postsData = [] } = useQuery({
    queryKey: ["posts", "All", ""],
    queryFn: () => getPosts("All", ""),
  });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center animate-pulse">
        <div className="h-8 w-1/3 bg-slate-200 dark:bg-slate-800 rounded mx-auto mb-6" />
        <div className="h-12 w-2/3 bg-slate-200 dark:bg-slate-800 rounded mx-auto mb-10" />
        <div className="h-96 w-full bg-slate-200 dark:bg-slate-800 rounded-3xl" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center text-rose-500 font-bold">
        Article not found or failed to load.
      </div>
    );
  }

  const { post } = data;

  // Find related articles (same category, excluding the current one)
  const relatedPosts = postsData
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  // Fallback to latest posts if no articles are in the same category
  const fallbackRelated = relatedPosts.length > 0 
    ? relatedPosts 
    : postsData.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <div className="flex-1 bg-slate-50/20 dark:bg-slate-950 pb-24 pt-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Navigation back */}
        <div className="mb-10">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-sm font-bold text-slate-500 hover:text-violet-600 dark:text-slate-400 dark:hover:text-violet-400 transition-colors group"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to articles</span>
          </Link>
        </div>

        {/* Article Header */}
        <header className="mb-10 text-left">
          {/* Category Badge */}
          <span className="inline-flex items-center rounded-md bg-violet-50 dark:bg-violet-950/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 border border-violet-100 dark:border-violet-900/30">
            {post.category}
          </span>

          {/* Title */}
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl dark:text-white leading-tight">
            {post.title}
          </h1>

          {/* Meta Details */}
          <div className="mt-8 flex flex-wrap items-center gap-y-4 gap-x-6 border-y border-slate-200/40 py-5 dark:border-slate-800/30 text-sm text-slate-500 dark:text-slate-400">
            
            {/* Author */}
            <div className="flex items-center space-x-3.5">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                width={38}
                height={38}
                unoptimized
                className="h-[38px] w-[38px] rounded-full object-cover ring-2 ring-violet-500/15"
              />
              <div>
                <span className="block font-bold text-slate-900 dark:text-white text-xs">
                  {post.author.name}
                </span>
                <span className="block text-[10px] text-slate-400 dark:text-slate-500">
                  {post.author.role}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-4 ml-auto sm:ml-0">
              {/* Date */}
              <span className="flex items-center gap-1.5 text-xs font-medium">
                <Calendar className="h-4 w-4 text-slate-400" /> {post.date}
              </span>
              
              {/* Read Time */}
              <span className="flex items-center gap-1.5 text-xs font-medium">
                <Clock className="h-4 w-4 text-slate-400" /> {post.readTime}
              </span>
            </div>

            {/* Popularity Indicators */}
            <div className="flex items-center space-x-4 sm:ml-auto text-xs">
              <span className="flex items-center gap-1.5 font-medium">
                <Eye className="h-4 w-4 text-slate-400" /> {post.views} views
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <Heart className="h-4 w-4 text-rose-500 fill-current" /> {post.likes} likes
              </span>
            </div>

          </div>
        </header>

        {/* Cover Photo */}
        <div className="mb-14 overflow-hidden rounded-3xl bg-slate-100 dark:bg-slate-800 shadow-sm border border-slate-200/20 dark:border-slate-800/30">
          <Image
            src={post.coverImage}
            alt={post.title}
            width={850}
            height={500}
            unoptimized
            priority
            className="w-full h-auto object-cover max-h-[500px]"
          />
        </div>

        {/* Article Body */}
        <article 
          className="rich-text text-slate-650 dark:text-slate-300 leading-relaxed text-[16px] sm:text-[18px] space-y-6
            [&_h3]:text-2xl [&_h3]:font-bold [&_h3]:text-slate-900 dark:[&_h3]:text-white [&_h3]:mt-10 [&_h3]:mb-4 [&_h3]:tracking-tight
            [&_p]:mb-6 [&_p]:leading-relaxed
            [&_blockquote]:border-l-4 [&_blockquote]:border-violet-600 [&_blockquote]:pl-6 [&_blockquote]:italic [&_blockquote]:my-8 [&_blockquote]:text-slate-900 dark:[&_blockquote]:text-slate-100 [&_blockquote]:font-medium
            [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:my-6 [&_ul]:space-y-2
            [&_li]:text-slate-700 dark:[&_li]:text-slate-350
            [&_code]:bg-slate-100 dark:[&_code]:bg-slate-900/60 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-violet-600 dark:[&_code]:text-violet-400 [&_code]:text-sm [&_code]:font-mono
            [&_pre]:bg-slate-900 [&_pre]:p-5 [&_pre]:rounded-2xl [&_pre]:text-slate-100 [&_pre]:overflow-x-auto [&_pre]:my-6 [&_pre]:text-sm [&_pre]:font-mono [&_pre_code]:text-slate-100 [&_pre_code]:bg-transparent [&_pre_code]:p-0"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Tags list */}
        <div className="mt-10 flex flex-wrap gap-2 pb-10 border-b border-slate-200/40 dark:border-slate-800/30">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-slate-100 dark:bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-500 dark:text-slate-400"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Comment Section (Hydrated client side comments mutations) */}
        <CommentSection postId={post.id} />

        {/* Related Posts */}
        <section className="mt-20 border-t border-slate-200/40 pt-16 dark:border-slate-800/30">
          <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-10">
            You might also like
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {fallbackRelated.map((relatedPost) => (
              <div key={relatedPost.id} className="scale-[0.98] hover:scale-[1.01] transition-transform duration-300">
                <BlogCard post={relatedPost} />
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
