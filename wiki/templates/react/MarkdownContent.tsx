'use client';

import React from 'react';

interface MarkdownContentProps {
  content: string;
}

/**
 * Preprocesses markdown text to resolve Obsidian [[Wikilinks]] into interactive HTML pills
 * Syntax: [[target|Label]] or [[target]]
 */
export function parseWikilinks(raw: string): string {
  if (!raw) return '';
  return raw.replace(/\[\[(.*?)\]\]/g, (match, p1) => {
    const parts = p1.split('|');
    const target = parts[0].trim();
    const label = parts[1] ? parts[1].trim() : target.split('/').pop() || target;
    
    // Normalize target URL (strip leading slashes or wiki/ prefix for consistency)
    const cleanSlug = target.replace(/^wiki\//, '').replace(/^\//, '');
    const href = `/wiki/${cleanSlug}`;

    return `<a href="${href}" class="inline-flex items-center gap-1 text-[#0075DE] dark:text-[#38BDF8] hover:underline font-mono text-[13px] bg-blue-500/10 hover:bg-blue-500/20 px-2 py-0.5 rounded-md border border-blue-500/20 transition-colors">[[${label}]]</a>`;
  });
}

export function MarkdownContent({ content }: MarkdownContentProps) {
  const processedHtml = parseWikilinks(content);

  return (
    <div 
      className="prose prose-invert max-w-none text-[15px] leading-relaxed text-white/80 space-y-4"
      dangerouslySetInnerHTML={{ __html: processedHtml }}
    />
  );
}
