import fs from 'node:fs';
import path from 'node:path';

export interface WikiPage {
  slug: string;
  title: string;
  category: string;
  tags: string[];
  summary: string;
  visibility: 'public' | 'private';
  last_updated: string;
  content: string;
  headings: { depth: number; slug: string; text: string }[];
}

let cachedPages: WikiPage[] | null = null;
let lastCacheTime = 0;
const CACHE_TTL_MS = 2000;

export function getAllWikiPages(): WikiPage[] {
  const now = Date.now();
  if (cachedPages && (now - lastCacheTime < CACHE_TTL_MS)) {
    return cachedPages;
  }

  const rootDir = process.cwd();
  const pages: WikiPage[] = [];

  function parseMarkdownFile(fullPath: string, relativeSlug: string, defaultVis: 'public' | 'private'): WikiPage | null {
    if (!fs.existsSync(fullPath)) return null;
    const raw = fs.readFileSync(fullPath, 'utf-8');
    const frontmatterMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    
    let content = raw;
    let title = path.basename(fullPath, '.md');
    let category = defaultVis === 'public' ? 'Public' : 'Private';
    let tags: string[] = [];
    let summary = '';
    let visibility: 'public' | 'private' = defaultVis;
    let last_updated = new Date().toISOString().split('T')[0];

    if (frontmatterMatch) {
      const fmText = frontmatterMatch[1];
      content = frontmatterMatch[2];

      const titleMatch = fmText.match(/title:\s*["']?([^"'\n\r]+)["']?/);
      const catMatch = fmText.match(/category:\s*["']?([^"'\n\r]+)["']?/);
      const sumMatch = fmText.match(/summary:\s*["']?([^"'\n\r]+)["']?/);
      const visMatch = fmText.match(/visibility:\s*["']?([^"'\n\r]+)["']?/);
      const dateMatch = fmText.match(/last_updated:\s*["']?([^"'\n\r]+)["']?/);

      if (titleMatch) title = titleMatch[1];
      if (catMatch) category = catMatch[1];
      if (sumMatch) summary = sumMatch[1];
      if (visMatch && (visMatch[1] === 'private' || visMatch[1] === 'public')) {
        visibility = visMatch[1] as 'public' | 'private';
      }
      if (dateMatch) last_updated = dateMatch[1];
    }

    const headings: { depth: number; slug: string; text: string }[] = [];
    const headingMatches = content.matchAll(/^(#{2,3})\s+(.+)$/gm);
    for (const match of headingMatches) {
      const depth = match[1].length;
      const text = match[2].trim();
      const headingSlug = text
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-');
      headings.push({ depth, slug: headingSlug, text });
    }

    return {
      slug: relativeSlug,
      title,
      category,
      tags,
      summary,
      visibility,
      last_updated,
      content,
      headings,
    };
  }

  // 1. Scan Public Wiki directory (wiki/*.md)
  const wikiDir = path.join(rootDir, 'wiki');
  if (fs.existsSync(wikiDir)) {
    const entries = fs.readdirSync(wikiDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isFile() && entry.name.endsWith('.md')) {
        const fullPath = path.join(wikiDir, entry.name);
        const slug = entry.name.replace(/\.md$/, '');
        const page = parseMarkdownFile(fullPath, slug, 'public');
        if (page) pages.push(page);
      }
    }
  }

  // 2. Scan Private Agent Memory (.agents/agents.md, .agents/wiki/*.md)
  const agentsMd = path.join(rootDir, '.agents', 'agents.md');
  if (fs.existsSync(agentsMd)) {
    const page = parseMarkdownFile(agentsMd, 'agents', 'private');
    if (page) pages.push(page);
  }

  const agentsWikiDir = path.join(rootDir, '.agents', 'wiki');
  if (fs.existsSync(agentsWikiDir)) {
    const entries = fs.readdirSync(agentsWikiDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isFile() && entry.name.endsWith('.md')) {
        const fullPath = path.join(agentsWikiDir, entry.name);
        const slug = entry.name.replace(/\.md$/, '');
        const page = parseMarkdownFile(fullPath, slug, 'private');
        if (page) pages.push(page);
      }
    }
  }

  cachedPages = pages;
  lastCacheTime = now;
  return pages;
}

export function getWikiPageBySlug(slug: string): WikiPage | undefined {
  const pages = getAllWikiPages();
  return pages.find((p) => p.slug === slug);
}
