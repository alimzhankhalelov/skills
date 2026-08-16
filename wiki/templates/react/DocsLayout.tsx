'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { NotionProperties } from './NotionProperties';
import { SearchModal } from './SearchModal';
import { 
  Search, Sun, Moon, GitBranch, Share2, 
  ChevronRight, Network, BookOpen, Layers, Check 
} from 'lucide-react';

export interface WikiPageMeta {
  title: string;
  slug: string;
  summary?: string;
  category?: string;
  tags?: string[];
  version?: string;
  last_updated?: string;
  headings?: { depth: number; slug: string; text: string }[];
}

interface DocsLayoutProps {
  currentPage: WikiPageMeta;
  allPages: WikiPageMeta[];
  children: React.ReactNode;
}

export function DocsLayout({ currentPage, allPages, children }: DocsLayoutProps) {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [searchOpen, setSearchOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('wiki_theme') as 'dark' | 'light' || 'dark';
    setTheme(savedTheme);
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('wiki_theme', next);
    document.documentElement.classList.toggle('dark', next === 'dark');
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#0E0E10] text-[#E0E0E2] dark:bg-[#0E0E10] dark:text-[#E0E0E2] flex flex-col font-sans selection:bg-blue-500/20 selection:text-blue-400">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 h-14 border-b border-white/[0.08] bg-[#0E0E10]/80 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <a href="/wiki" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-105 transition-transform">
              <BookOpen className="w-4 h-4" />
            </div>
            <span className="font-semibold text-[15px] tracking-tight text-white group-hover:text-blue-400 transition-colors">
              Wiki & Knowledge Base
            </span>
          </a>
          <span className="text-white/20 hidden sm:inline">/</span>
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-white/50 font-mono">
            <span>wiki</span>
            <ChevronRight className="w-3 h-3 text-white/30" />
            <span className="text-white/80">{currentPage.category || 'General'}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Quick Search Trigger */}
          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] hover:border-white/20 text-xs text-white/60 hover:text-white transition-all w-36 sm:w-48 justify-between shadow-inner"
          >
            <span className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-white/40" />
              <span>Search docs...</span>
            </span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/[0.06] text-white/40 border border-white/10">
              ⌘K
            </kbd>
          </button>

          {/* Share Button */}
          <button
            onClick={handleShare}
            className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] hover:border-white/20 text-white/70 hover:text-white transition-colors relative"
            title="Copy page link"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] hover:border-white/20 text-white/70 hover:text-white transition-colors"
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-400" />}
          </button>
        </div>
      </header>

      {/* Main 3-Column Shell */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto flex px-4 sm:px-6 gap-8">
        {/* Column 1: Left Pinned Sidebar (w-64) */}
        <aside className="w-64 flex-shrink-0 hidden md:block py-6 sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto border-r border-white/[0.06] pr-4">
          <Sidebar allPages={allPages} currentSlug={currentPage.slug} />
        </aside>

        {/* Column 2: Center Main Reading Column (max-w-4xl) */}
        <main className="flex-1 min-w-0 py-8 max-w-3xl lg:max-w-4xl">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-1.5 text-xs text-white/50 mb-4 font-mono">
            <a href="/wiki" className="hover:text-blue-400 transition-colors">wiki</a>
            <ChevronRight className="w-3 h-3 text-white/30" />
            <span className="text-white/70">{currentPage.category || 'General'}</span>
            <ChevronRight className="w-3 h-3 text-white/30" />
            <span className="text-white truncate max-w-[200px]">{currentPage.title}</span>
          </div>

          {/* H1 Page Title */}
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-6">
            {currentPage.title}
          </h1>

          {/* 2-Column Notion Database Properties List */}
          <div className="mb-8">
            <NotionProperties meta={currentPage} />
          </div>

          {/* Minimalist Bold TL;DR Block (if summary exists) */}
          {currentPage.summary && (
            <div className="mb-10 pb-6 border-b border-white/[0.08]">
              <div className="text-xl sm:text-2xl font-black tracking-tight text-white mb-2">
                TL;DR
              </div>
              <p className="text-[16.5px] leading-relaxed text-white/80 font-normal">
                {currentPage.summary}
              </p>
            </div>
          )}

          {/* Markdown Content Article */}
          <article className="prose prose-invert prose-headings:tracking-tight prose-headings:font-bold prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline prose-code:font-mono prose-code:text-blue-300 prose-pre:bg-[#121215] prose-pre:border prose-pre:border-white/10 max-w-none">
            {children}
          </article>
        </main>

        {/* Column 3: Right Sticky Table of Contents (w-60) */}
        <aside className="w-60 flex-shrink-0 hidden xl:block py-8 sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto pl-4 border-l border-white/[0.06]">
          <div className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">
            On this page
          </div>
          {currentPage.headings && currentPage.headings.length > 0 ? (
            <nav className="flex flex-col space-y-2 text-xs">
              {currentPage.headings.map(h => (
                <a
                  key={h.slug}
                  href={`#${h.slug}`}
                  className={`block transition-colors hover:text-white ${
                    h.depth === 3 ? 'pl-3 text-white/50' : 'text-white/70 font-medium'
                  }`}
                >
                  {h.text}
                </a>
              ))}
            </nav>
          ) : (
            <div className="text-xs text-white/30 italic">No subheadings</div>
          )}

          {/* Quick Graph Link */}
          <div className="mt-8 pt-6 border-t border-white/[0.08]">
            <a
              href="/wiki/graph"
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs font-medium text-blue-400 hover:bg-blue-500/20 transition-all group"
            >
              <Network className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>Interactive Graph</span>
            </a>
          </div>
        </aside>
      </div>

      {/* Global Search Modal */}
      <SearchModal 
        isOpen={searchOpen} 
        onClose={() => setSearchOpen(false)} 
        allPages={allPages} 
      />
    </div>
  );
}
