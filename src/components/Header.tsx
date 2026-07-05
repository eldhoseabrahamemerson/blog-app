"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useTheme } from "./Providers";
import { Sun, Moon, Cpu } from "lucide-react";
import SearchBar from "./SearchBar";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/40 bg-white/75 backdrop-blur-md transition-colors duration-300 dark:border-slate-800/40 dark:bg-slate-950/75">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-violet-600 to-fuchsia-600 text-white shadow-lg transition-transform duration-300 group-hover:scale-105">
            <Cpu className="h-5 w-5" />
          </div>
          <span className="bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-xl font-bold tracking-tight text-transparent transition-colors dark:from-white dark:to-slate-300">
            Oronium
          </span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300">
            Blog
          </span>
        </Link>

        {/* Search & Theme Controls */}
        <div className="flex items-center space-x-4 flex-1 justify-end max-w-md ml-4 sm:ml-8">
          
          {/* Suspense Wrapped SearchBar */}
          <Suspense fallback={
            <div className="relative w-full max-w-[200px] sm:max-w-xs animate-pulse bg-slate-100 dark:bg-slate-900/50 rounded-full h-8 border border-slate-200/50 dark:border-slate-850" />
          }>
            <SearchBar />
          </Suspense>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm text-slate-700 transition-all duration-300 hover:bg-slate-50 hover:text-violet-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-violet-400"
          >
            {theme === "light" ? (
              <Moon className="h-5 w-5" />
            ) : (
              <Sun className="h-5 w-5" />
            )}
          </button>
        </div>

      </div>
    </header>
  );
}
