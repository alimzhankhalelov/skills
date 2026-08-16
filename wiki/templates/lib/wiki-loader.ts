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

  function scanDir(dir: string, baseDir: string) {
    if (!fs.existsSync(dir)) return;
    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      
      if (entry.isDirectory()) {
        if (['node_modules', 'dist', 'src', 'public', '.git', '.astro'].includes(entry.name)) continue;
        scanDir(fullPath, baseDir);
      } else if (entry.isFile() && entry.name.endsWith('.md')) {
        const raw = fs.readFileSync(fullPath, 'utf-8');
        let relative = path.relative(rootDir, fullPath).replace(/\\/g, '/');
        const slug = relative.replace(/\.md$/, '');

        // Fast frontmatter parser
        const frontmatterMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
        let content = raw;
        let title = path.basename(entry.name, '.md');
        let category = path.dirname(relative) === '.' ? 'root' : path.dirname(relative);
        let tags: string[] = [];
        let summary = '';
        let visibility: 'public' | 'private' = fullPath.includes('.agents') ? 'private' : 'public';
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
          if (visMatch && (visMatch[1] === 'private' || visMatch[1] === 'public')) visibility = visMatch[1] as 'public' | 'private';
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

        pages.push({
          slug,
          title,
          category,
          tags,
          summary,
          visibility,
          last_updated,
          content,
          headings,
        });
      }
    }
  }

  scanDir(rootDir, rootDir);

  cachedPages = pages;
  lastCacheTime = now;
  return pages;
}
