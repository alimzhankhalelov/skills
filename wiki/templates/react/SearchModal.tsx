'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, Sparkles, FileText, X, ArrowRight } from 'lucide-react';
import type { WikiPageMeta } from './DocsLayout';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  allPages: WikiPageMeta[];
}

export function SearchModal({ isOpen, onClose, allPages }: SearchModalProps) {
  const [tab, setTab] = useState<'docs' | 'ai'>('docs');
  const [query, setQuery] = useState('');
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const [aiCitation, setAiCitation] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
      setAiAnswer(null);
      setAiCitation(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredPages = query.trim() === '' ? [] : allPages.filter(p => {
    const q = query.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      (p.summary && p.summary.toLowerCase().includes(q)) ||
      (p.tags && p.tags.some(t => t.toLowerCase().includes(q))) ||
      (p.category && p.category.toLowerCase().includes(q))
    );
  });

  const handleAiAsk = () => {
    if (!query.trim()) return;
    const q = query.toLowerCase();

    // Check for exact matching topic in verified wiki
    const matched = allPages.find(p => 
      p.title.toLowerCase().includes(q) || 
      (p.tags && p.tags.some(t => t.toLowerCase().includes(q)))
    );

    if (matched) {
      setAiAnswer(matched.summary || `Verified knowledge found in ${matched.title}.`);
      setAiCitation(matched.slug);
    } else {
      // Zero-Hallucination strict refusal
      setAiAnswer("Information not found in verified project knowledge base. (Strict Zero-Hallucination Grounding)");
      setAiCitation(null);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-2xl rounded-2xl bg-[#121215] border border-white/[0.1] shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={e => e.stopPropagation()}
      >
        {/* Header with Tabs */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08] bg-white/[0.02]">
          <div className="flex items-center gap-2">
            <button
              onClick={() => { setTab('docs'); setAiAnswer(null); }}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                tab === 'docs'
                  ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                  : 'text-white/60 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Instant Docs Search</span>
            </button>

            <button
              onClick={() => setTab('ai')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                tab === 'ai'
                  ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                  : 'text-white/60 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask AI (Grounded)</span>
            </button>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 text-white/50 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Input Bar */}
        <div className="p-4 border-b border-white/[0.06] flex items-center gap-3">
          <Search className="w-5 h-5 text-white/40 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && tab === 'ai') handleAiAsk();
            }}
            placeholder={
              tab === 'docs'
                ? "Search entities, concepts, invariants by title or tag..."
                : "Ask a grounded question (e.g. 'What is CategoryRAG?')..."
            }
            className="w-full bg-transparent text-sm text-white placeholder-white/40 focus:outline-none"
          />
          {tab === 'ai' && (
            <button
              onClick={handleAiAsk}
              className="px-3 py-1.5 rounded-lg bg-purple-500 text-white text-xs font-semibold hover:bg-purple-600 transition-colors flex-shrink-0"
            >
              Ask
            </button>
          )}
        </div>

        {/* Search Results Area */}
        <div className="p-4 overflow-y-auto flex-1 space-y-2">
          {tab === 'docs' ? (
            query.trim() === '' ? (
              <div className="text-center py-8 text-xs text-white/40">
                Type a query to search across {allPages.length} documentation pages.
              </div>
            ) : filteredPages.length === 0 ? (
              <div className="text-center py-8 text-xs text-white/40">
                No matching documentation pages found.
              </div>
            ) : (
              filteredPages.map(page => (
                <a
                  key={page.slug}
                  href={`/wiki/${page.slug}`}
                  onClick={onClose}
                  className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-blue-500/30 hover:bg-blue-500/[0.04] transition-all group"
                >
                  <div>
                    <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                      {page.title}
                    </div>
                    {page.summary && (
                      <div className="text-xs text-white/50 line-clamp-1 mt-0.5">
                        {page.summary}
                      </div>
                    )}
                  </div>
                  <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                </a>
              ))
            )
          ) : (
            <div>
              {aiAnswer ? (
                <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 text-sm space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-purple-400">
                    <Sparkles className="w-4 h-4" />
                    <span>Grounded Answer</span>
                  </div>
                  <p className="text-white/90 leading-relaxed text-xs sm:text-sm">
                    {aiAnswer}
                  </p>
                  {aiCitation && (
                    <div className="pt-2 border-t border-purple-500/20 text-xs">
                      <span className="text-white/50">Verified Provenance: </span>
                      <a
                        href={`/wiki/${aiCitation}`}
                        onClick={onClose}
                        className="text-purple-400 hover:underline font-mono"
                      >
                        /wiki/{aiCitation}
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8 text-xs text-white/40">
                  Ask a question and press Enter. The system will strictly refuse to hallucinate ungrounded facts.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
