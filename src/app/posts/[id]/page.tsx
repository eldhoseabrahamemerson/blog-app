import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { mockPosts } from "@/lib/mockData";
import CommentSection from "@/components/CommentSection";
import BlogCard from "@/components/BlogCard";
import { ArrowLeft, Clock, Eye, Heart, Calendar } from "lucide-react";

interface PostProps {
  params: Promise<{
    id: string;
  }>;
}

// Dynamic SEO Metadata Generation
export async function generateMetadata({ params }: PostProps): Promise<Metadata> {
  const { id } = await params;
  const post = mockPosts.find((p) => p.id === id);
  
  if (!post) {
    return {
      title: "Article Not Found | Oronium Blog",
    };
  }

  return {
    title: `${post.title} | Oronium Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      images: [{ url: post.coverImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  };
}

export default async function PostPage({ params }: PostProps) {
  const { id } = await params;
  const post = mockPosts.find((p) => p.id === id);

  if (!post) {
    notFound();
  }

  // Find related articles (same category, excluding the current one)
  const relatedPosts = mockPosts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  // Fallback to latest posts if no articles are in the same category
  const fallbackRelated = relatedPosts.length > 0 
    ? relatedPosts 
    : mockPosts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <div className="flex-1 bg-slate-50/20 dark:bg-slate-950 pb-24 pt-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Navigation back */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-sm font-semibold text-slate-600 hover:text-violet-600 dark:text-slate-400 dark:hover:text-violet-400 transition-colors group"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to articles</span>
          </Link>
        </div>

        {/* Article Header */}
        <header className="mb-10 text-left">
          {/* Category Badge */}
          <span className="inline-flex items-center rounded-md bg-violet-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-violet-700 dark:bg-violet-950/40 dark:text-violet-300">
            {post.category}
          </span>

          {/* Title */}
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl md:text-5xl dark:text-white leading-tight">
            {post.title}
          </h1>

          {/* Meta Details */}
          <div className="mt-6 flex flex-wrap items-center gap-y-3 gap-x-6 text-sm border-y border-slate-200/50 py-4 dark:border-slate-800/40 text-slate-500 dark:text-slate-400">
            
            {/* Author */}
            <div className="flex items-center space-x-3">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                width={36}
                height={36}
                unoptimized
                className="h-9 w-9 rounded-full object-cover ring-2 ring-violet-500/25"
              />
              <div>
                <span className="block font-bold text-slate-900 dark:text-white text-xs">
                  {post.author.name}
                </span>
                <span className="block text-[10px]">
                  {post.author.role}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-4 ml-auto sm:ml-0">
              {/* Date */}
              <span className="flex items-center gap-1 text-xs">
                <Calendar className="h-4 w-4" /> {post.date}
              </span>
              
              {/* Read Time */}
              <span className="flex items-center gap-1 text-xs">
                <Clock className="h-4 w-4" /> {post.readTime}
              </span>
            </div>

            {/* Popularity Metrics */}
            <div className="flex items-center space-x-4 sm:ml-auto text-xs">
              <span className="flex items-center gap-1">
                <Eye className="h-4 w-4" /> {post.views} views
              </span>
              <span className="flex items-center gap-1">
                <Heart className="h-4 w-4 text-rose-500 fill-current" /> {post.likes} likes
              </span>
            </div>

          </div>
        </header>

        {/* Cover Photo */}
        <div className="mb-12 overflow-hidden rounded-3xl bg-slate-100 dark:bg-slate-800 shadow-md">
          <Image
            src={post.coverImage}
            alt={post.title}
            width={800}
            height={480}
            unoptimized
            priority
            className="w-full h-auto object-cover max-h-[480px]"
          />
        </div>

        {/* Article Body */}
        <article 
          className="rich-text text-slate-700 dark:text-slate-300 leading-relaxed text-base sm:text-lg space-y-6
            [&_h3]:text-2xl [&_h3]:font-bold [&_h3]:text-slate-950 dark:[&_h3]:text-white [&_h3]:mt-10 [&_h3]:mb-4
            [&_p]:mb-6
            [&_blockquote]:border-l-4 [&_blockquote]:border-violet-600 [&_blockquote]:pl-6 [&_blockquote]:italic [&_blockquote]:my-8 [&_blockquote]:text-slate-900 dark:[&_blockquote]:text-slate-100 [&_blockquote]:font-medium
            [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:my-6 [&_ul]:space-y-2
            [&_li]:text-slate-700 dark:[&_li]:text-slate-300
            [&_code]:bg-slate-100 dark:[&_code]:bg-slate-900/60 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-violet-600 dark:[&_code]:text-violet-400 [&_code]:text-sm [&_code]:font-mono
            [&_pre]:bg-slate-900 [&_pre]:p-5 [&_pre]:rounded-2xl [&_pre]:text-slate-100 [&_pre]:overflow-x-auto [&_pre]:my-6 [&_pre]:text-sm [&_pre]:font-mono [&_pre_code]:text-slate-100 [&_pre_code]:bg-transparent [&_pre_code]:p-0"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Tags Footer */}
        <div className="mt-8 flex flex-wrap gap-2 pb-8 border-b border-slate-200/50 dark:border-slate-800/40">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-900 dark:text-slate-400"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Comment Section Wrapper */}
        <CommentSection postId={post.id} />

        {/* Related Posts */}
        <section className="mt-20 border-t border-slate-200 pt-12 dark:border-slate-800">
          <h3 className="text-xl font-bold text-slate-950 dark:text-white mb-8">
            You might also like
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {fallbackRelated.map((relatedPost) => (
              <div key={relatedPost.id} className="scale-95 origin-center">
                <BlogCard post={relatedPost} />
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
