"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";
import { BlogPost } from "@/lib/mockData";

interface FeaturedPostProps {
  post: BlogPost;
}

export default function FeaturedPost({ post }: FeaturedPostProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="group relative overflow-hidden rounded-3xl border border-slate-200/60 bg-white shadow-md transition-all duration-300 hover:shadow-xl dark:border-slate-800/60 dark:bg-slate-900/40"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        
        {/* Cover Image */}
        <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto overflow-hidden bg-slate-100 dark:bg-slate-800">
          <Image
            src={post.coverImage}
            alt={post.title}
            width={700}
            height={450}
            unoptimized
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-102"
          />
          <div className="absolute top-6 left-6">
            <span className="inline-flex items-center rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
              Featured Post
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-10 lg:p-12">
          <div>
            {/* Category and Read time */}
            <div className="flex items-center space-x-3 text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
              <span>{post.category}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-slate-300 dark:bg-slate-700"></span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> {post.readTime}
              </span>
            </div>

            {/* Title */}
            <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold leading-tight text-slate-950 transition-colors group-hover:text-violet-600 dark:text-white dark:group-hover:text-violet-400">
              <Link href={`/posts/${post.id}`}>
                {post.title}
              </Link>
            </h2>

            {/* Excerpt */}
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {post.excerpt}
            </p>

            {/* Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
            {/* Author */}
            <div className="flex items-center space-x-4">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                width={40}
                height={40}
                unoptimized
                className="h-10 w-10 rounded-full object-cover ring-4 ring-violet-500/15"
              />
              <div>
                <span className="block text-sm font-bold text-slate-950 dark:text-white">
                  {post.author.name}
                </span>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  {post.author.role}
                </span>
              </div>
            </div>

            {/* CTA Link Button */}
            <Link
              href={`/posts/${post.id}`}
              className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-slate-900 text-white shadow-md transition-all duration-300 group-hover:bg-violet-600 group-hover:translate-x-1 dark:bg-slate-800 dark:group-hover:bg-violet-500"
            >
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

        </div>

      </div>
    </motion.section>
  );
}
