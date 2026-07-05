"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Heart, CheckCircle2 } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    // Simulate API request
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1000);
  };

  return (
    <footer className="w-full border-t border-slate-200/50 bg-slate-50/50 text-slate-600 transition-colors duration-300 dark:border-slate-800/40 dark:bg-slate-950/40 dark:text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <span className="bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-xl font-extrabold tracking-tight text-transparent">
              Oronium Blog
            </span>
            <p className="text-sm max-w-sm leading-relaxed text-slate-500 dark:text-slate-400">
              A premium, light-speed developer blog. Read deep dives into Next.js 15, TypeScript architectures, UI/UX aesthetics, and productivity secrets.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors" aria-label="Twitter">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="#" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors" aria-label="GitHub">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors" aria-label="LinkedIn">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* Categories Quick Links */}
          <div className="grid grid-cols-2 md:col-span-3 gap-8">
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                Topics
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/?category=Technology" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                    Technology
                  </Link>
                </li>
                <li>
                  <Link href="/?category=Design" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                    Design
                  </Link>
                </li>
                <li>
                  <Link href="/?category=Productivity" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                    Productivity
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                Company
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter Box */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Subscribe to newsletter
            </h4>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Get the latest articles sent right to your inbox weekly. No spam, ever.
            </p>
            {status === "success" ? (
              <div className="flex items-center space-x-2 text-sm text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-400 p-3.5 rounded-xl border border-emerald-200/50 dark:border-emerald-950/50">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span>Awesome! You are now subscribed.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400 dark:text-slate-500" />
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    className={`w-full rounded-xl border py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 outline-none transition-all dark:bg-slate-900/40 dark:text-white ${
                      status === "error"
                        ? "border-rose-500 bg-rose-50/10 focus:border-rose-500 focus:ring-rose-500/10"
                        : "border-slate-200 focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-500/10 dark:border-slate-800 dark:focus:border-violet-400 dark:focus:bg-slate-950"
                    }`}
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full text-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-slate-800 active:scale-98 transition-all dark:bg-slate-850 dark:hover:bg-slate-800 border border-slate-700/30"
                >
                  {status === "loading" ? "Subscribing..." : "Subscribe"}
                </button>
              </form>
            )}
          </div>

        </div>

        <div className="mt-12 border-t border-slate-200/40 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 dark:border-slate-800/45">
          <span>&copy; {new Date().getFullYear()} Oronium. All rights reserved.</span>
        </div>

      </div>
    </footer>
  );
}
