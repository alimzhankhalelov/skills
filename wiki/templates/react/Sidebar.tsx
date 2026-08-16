'use client';

import React, { useState, useEffect } from 'react';
import { 
  Network, History, Terminal, FileText, 
  ChevronDown, ChevronRight, Layers, Database, Sparkles 
} from 'lucide-react';
import type { WikiPageMeta } from './DocsLayout';

interface SidebarProps {
  allPages: WikiPageMeta[];
  currentSlug: string;
}

export function Sidebar({ allPages, currentSlug }: SidebarProps) {
  const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem('wiki_collapsed_folders');
      if (saved) {
        setCollapsedCategories(JSON.parse(saved));
      }
    } catch {
      // fallback
    }
  }, []);

  const toggleCategory = (cat: string) => {
    const updated = { ...collapsedCategories, [cat]: !collapsedCategories[cat] };
    setCollapsedCategories(updated);
    try {
      localStorage.setItem('wiki_collapsed_folders', JSON.stringify(updated));
    } catch {
      // fallback
    }
  };

  // Group pages by category
  const categories = allPages.reduce((acc, page) => {
    const cat = page.category || 'General';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(page);
    return acc;
  }, {} as Record<string, WikiPageMeta[]>);

  const getCategoryIcon = (cat: string) => {
    const lower = cat.toLowerCase();
    if (lower.includes('concept') || lower.includes('method')) return <Layers className="w-3.5 h-3.5 text-blue-400" />;
    if (lower.includes('entity') || lower.includes('data')) return <Database className="w-3.5 h-3.5 text-emerald-400" />;
    if (lower.includes('system') || lower.includes('invariant')) return <Sparkles className="w-3.5 h-3.5 text-purple-400" />;
    return <FileText className="w-3.5 h-3.5 text-white/50" />;
  };

  return (
    <nav className="flex flex-col space-y-6 text-sm">
      {/* Pinned Quick Navigation */}
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-wider text-white/40 mb-2 px-2">
          Overview
        </div>
        <div className="space-y-1">
          <a
            href="/wiki"
            className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              currentSlug === '' || currentSlug === 'index'
                ? 'bg-blue-500/10 text-blue-400 font-semibold border border-blue-500/20'
                : 'text-white/70 hover:text-white hover:bg-white/[0.04]'
            }`}
          >
            <FileText className="w-4 h-4 text-blue-400" />
            <span>Introduction & Hub</span>
          </a>

          <a
            href="/wiki/graph"
            className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              currentSlug === 'graph'
                ? 'bg-blue-500/10 text-blue-400 font-semibold border border-blue-500/20'
                : 'text-white/70 hover:text-white hover:bg-white/[0.04]'
            }`}
          >
            <Network className="w-4 h-4 text-purple-400" />
            <span>Knowledge Graph</span>
          </a>

          <a
            href="/wiki/log"
            className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              currentSlug === 'log' || currentSlug === 'releases'
                ? 'bg-blue-500/10 text-blue-400 font-semibold border border-blue-500/20'
                : 'text-white/70 hover:text-white hover:bg-white/[0.04]'
            }`}
          >
            <History className="w-4 h-4 text-emerald-400" />
            <span>Product Releases</span>
          </a>

          <a
            href="/wiki/api-reference"
            className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              currentSlug === 'api-reference'
                ? 'bg-blue-500/10 text-blue-400 font-semibold border border-blue-500/20'
                : 'text-white/70 hover:text-white hover:bg-white/[0.04]'
            }`}
          >
            <Terminal className="w-4 h-4 text-amber-400" />
            <span>Serverless MCP API</span>
          </a>
        </div>
      </div>

      {/* Hierarchical Collapsible Folders */}
      <div className="space-y-4">
        {Object.entries(categories).map(([cat, pages]) => {
          const isCollapsed = collapsedCategories[cat];
          return (
            <div key={cat} className="space-y-1">
              <button
                onClick={() => toggleCategory(cat)}
                className="w-full flex items-center justify-between px-2 py-1 text-xs font-semibold uppercase tracking-wider text-white/50 hover:text-white transition-colors group"
              >
                <div className="flex items-center gap-2">
                  {getCategoryIcon(cat)}
                  <span>{cat}</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-white/[0.06] text-white/40">
                    {pages.length}
                  </span>
                </div>
                {isCollapsed ? (
                  <ChevronRight className="w-3.5 h-3.5 text-white/30 group-hover:text-white/70 transition-transform" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 text-white/30 group-hover:text-white/70 transition-transform" />
                )}
              </button>

              {!isCollapsed && (
                <div className="pl-2.5 space-y-0.5 border-l border-white/[0.06] ml-2 mt-1">
                  {pages.map(p => {
                    const isActive = currentSlug === p.slug;
                    return (
                      <a
                        key={p.slug}
                        href={`/wiki/${p.slug}`}
                        className={`block px-2.5 py-1.5 rounded-md text-xs transition-colors truncate ${
                          isActive
                            ? 'bg-blue-500/10 text-blue-400 font-semibold border border-blue-500/20'
                            : 'text-white/70 hover:text-white hover:bg-white/[0.04]'
                        }`}
                        title={p.title}
                      >
                        {p.title}
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
}
