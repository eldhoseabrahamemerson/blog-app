"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, Eye, Heart } from "lucide-react";
import { BlogPost } from "@/lib/mockData";

interface BlogCardProps {
  post: BlogPost;
}

const categoryColors: Record<string, { bg: string; text: string }> = {
  Technology: { bg: "bg-violet-50 dark:bg-violet-950/30", text: "text-violet-600 dark:text-violet-400" },
  Design: { bg: "bg-pink-50 dark:bg-pink-950/30", text: "text-pink-600 dark:text-pink-400" },
  Productivity: { bg: "bg-emerald-50 dark:bg-emerald-950/30", text: "text-emerald-600 dark:text-emerald-400" },
  Career: { bg: "bg-blue-50 dark:bg-blue-950/30", text: "text-blue-600 dark:text-blue-400" },
};

export default function BlogCard({ post }: BlogCardProps) {
  const color = categoryColors[post.category] || {
    bg: "bg-slate-50 dark:bg-slate-900",
    text: "text-slate-600 dark:text-slate-400",
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/60 bg-white shadow-sm transition-all duration-300 hover:shadow-xl dark:border-slate-800/60 dark:bg-slate-900/50"
    >
      {/* Cover Image */}
      <Link href={`/posts/${post.id}`} className="relative block aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
        <Image
          src={post.coverImage}
          alt={post.title}
          width={400}
          height={250}
          unoptimized
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <span className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold ${color.bg} ${color.text} shadow-sm backdrop-blur-sm`}>
            {post.category}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        {/* Date & Read Time */}
        <div className="flex items-center space-x-3 text-xs text-slate-500 dark:text-slate-400">
          <span>{post.date}</span>
          <span className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-700"></span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {post.readTime}
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-3 text-xl font-bold leading-tight text-slate-950 transition-colors group-hover:text-violet-600 dark:text-white dark:group-hover:text-violet-400">
          <Link href={`/posts/${post.id}`}>
            {post.title}
          </Link>
        </h3>

        {/* Excerpt */}
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {post.excerpt}
        </p>

        {/* Space Spacer */}
        <div className="mt-auto pt-6 flex items-center justify-between border-t border-slate-100 dark:border-slate-800/80">
          
          {/* Author */}
          <div className="flex items-center space-x-3">
            <Image
              src={post.author.avatar}
              alt={post.author.name}
              width={32}
              height={32}
              unoptimized
              className="h-8 w-8 rounded-full object-cover ring-2 ring-violet-500/20"
            />
            <div>
              <span className="block text-xs font-semibold text-slate-800 dark:text-slate-200">
                {post.author.name}
              </span>
              <span className="block text-[10px] text-slate-500 dark:text-slate-400">
                {post.author.role}
              </span>
            </div>
          </div>

          {/* Stats indicators */}
          <div className="flex items-center space-x-3 text-xs text-slate-400 dark:text-slate-500">
            <span className="flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" />
              {post.views}
            </span>
            <span className="flex items-center gap-1">
              <Heart className="h-3.5 w-3.5 fill-current text-rose-500/10 hover:text-rose-500 hover:fill-rose-500" />
              {post.likes}
            </span>
          </div>

        </div>

      </div>
    </motion.article>
  );
}
