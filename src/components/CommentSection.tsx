"use client";

import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { MessageSquare, Send, User, Mail, AlertCircle } from "lucide-react";
import { Comment, BlogPost } from "@/lib/mockData";

interface CommentSectionProps {
  postId: string;
}

export default function CommentSection({ postId }: CommentSectionProps) {
  const queryClient = useQueryClient();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [commentText, setCommentText] = useState("");
  const [formError, setFormError] = useState("");

  // Query to fetch post details (which includes comments)
  const { data, isLoading, isError } = useQuery({
    queryKey: ["post", postId],
    queryFn: async () => {
      const res = await fetch(`/api/posts/${postId}`);
      if (!res.ok) {
        throw new Error("Failed to fetch post details");
      }
      return res.json() as Promise<{ post: BlogPost; comments: Comment[] }>;
    },
  });

  // Mutation to post a new comment
  const commentMutation = useMutation({
    mutationFn: async (newComment: {
      authorName: string;
      authorEmail: string;
      content: string;
    }) => {
      const res = await fetch(`/api/posts/${postId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newComment),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to submit comment");
      }
      return res.json() as Promise<Comment>;
    },
    onSuccess: () => {
      // Invalidate the query to fetch fresh comments
      queryClient.invalidateQueries({ queryKey: ["post", postId] });
      // Reset input fields
      setName("");
      setEmail("");
      setCommentText("");
      setFormError("");
    },
    onError: (err: Error) => {
      setFormError(err.message || "An error occurred. Please try again.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!name.trim() || !email.trim() || !commentText.trim()) {
      setFormError("All fields are required.");
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    commentMutation.mutate({
      authorName: name,
      authorEmail: email,
      content: commentText,
    });
  };

  const comments = data?.comments || [];

  return (
    <section className="mt-16 border-t border-slate-200 pt-10 dark:border-slate-800">
      <div className="flex items-center space-x-2 mb-8">
        <MessageSquare className="h-6 w-6 text-violet-600 dark:text-violet-400" />
        <h3 className="text-2xl font-bold text-slate-950 dark:text-white">
          Discussion ({isLoading ? "..." : comments.length})
        </h3>
      </div>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="mb-12 space-y-4">
        <h4 className="text-base font-bold text-slate-800 dark:text-slate-200">
          Leave a response
        </h4>
        
        {formError && (
          <div className="flex items-center space-x-2 text-sm text-rose-600 bg-rose-50 dark:bg-rose-950/20 dark:text-rose-400 p-3 rounded-lg border border-rose-200/50 dark:border-rose-950/50">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <User className="absolute left-3 top-3 h-4 w-4 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={commentMutation.isPending}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 outline-none transition-all focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-500/10 dark:border-slate-800 dark:bg-slate-900/40 dark:text-white dark:placeholder-slate-500 dark:focus:border-violet-400 dark:focus:bg-slate-950"
            />
          </div>
          <div className="relative">
            <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400 dark:text-slate-500" />
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={commentMutation.isPending}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 outline-none transition-all focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-500/10 dark:border-slate-800 dark:bg-slate-900/40 dark:text-white dark:placeholder-slate-500 dark:focus:border-violet-400 dark:focus:bg-slate-950"
            />
          </div>
        </div>

        <div>
          <textarea
            rows={4}
            placeholder="What are your thoughts on this article?"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            disabled={commentMutation.isPending}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-sm text-slate-900 placeholder-slate-400 outline-none transition-all focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-500/10 dark:border-slate-800 dark:bg-slate-900/40 dark:text-white dark:placeholder-slate-500 dark:focus:border-violet-400 dark:focus:bg-slate-950"
          ></textarea>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={commentMutation.isPending}
            className="inline-flex items-center justify-center space-x-2 rounded-xl bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-violet-700 active:scale-98 transition-all disabled:opacity-50"
          >
            {commentMutation.isPending ? (
              <span>Submitting...</span>
            ) : (
              <>
                <span>Submit Comment</span>
                <Send className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-6">
        {isLoading && (
          <div className="space-y-4">
            <div className="h-20 w-full animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800/60" />
            <div className="h-20 w-full animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800/60" />
          </div>
        )}

        {isError && (
          <p className="text-sm text-rose-500">Failed to load comments.</p>
        )}

        {!isLoading && !isError && comments.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-200 dark:border-slate-800 p-8 text-center text-slate-500 dark:text-slate-400">
            No comments yet. Be the first to share your thoughts!
          </div>
        )}

        {!isLoading &&
          !isError &&
          comments.map((comment) => (
            <div
              key={comment.id}
              className="flex items-start space-x-4 p-5 rounded-2xl border border-slate-100 bg-slate-50/20 dark:border-slate-800/50 dark:bg-slate-900/10"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 text-violet-700 dark:text-violet-400 text-sm font-bold border border-violet-500/15">
                {comment.authorName.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {comment.authorName}
                  </span>
                  <span className="text-xs text-slate-400 dark:text-slate-500">
                    {comment.createdAt}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {comment.content}
                </p>
              </div>
            </div>
          ))}
      </div>
    </section>
  );
}
