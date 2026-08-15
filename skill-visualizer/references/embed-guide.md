# 16:9 Responsive Embed Guide for Flowcharts

This guide explains how to embed the interactive flowchart HTML output into any website, blog, documentation engine, or CMS while preserving the pixel-perfect 16:9 aspect ratio.

---

## 1. Standard HTML / Markdown

Use a responsive container using CSS `aspect-ratio: 16/9`:

```html
<div style="position: relative; width: 100%; aspect-ratio: 16/9; max-width: 1200px; margin: 2rem auto; border-radius: 12px; overflow: hidden; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.4); border: 1px solid rgba(255, 255, 255, 0.1);">
  <iframe 
    src="https://your-domain.com/flowcharts/my-skill-flow.html" 
    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;" 
    allow="clipboard-write"
    allowfullscreen 
    loading="lazy">
  </iframe>
</div>
```

---

## 2. Astro / Starlight / VitePress

In Astro components (`.astro` or `.mdx`):

```astro
---
// Astro Component
const { flowUrl = "/flows/skill-flow.html", title = "Skill Workflow" } = Astro.props;
---

<div class="relative w-full aspect-video rounded-2xl overflow-hidden border border-slate-800 shadow-2xl my-8 bg-slate-950">
  <iframe 
    src={flowUrl} 
    title={title}
    class="absolute inset-0 w-full h-full border-0" 
    allow="clipboard-write"
    allowfullscreen
  />
</div>
```

---

## 3. Next.js (React / Tailwind)

```tsx
import React from 'react';

interface FlowchartEmbedProps {
  src: string;
  title?: string;
}

export function FlowchartEmbed({ src, title = "Workflow Flowchart" }: FlowchartEmbedProps) {
  return (
    <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-border shadow-2xl my-6 bg-background">
      <iframe
        src={src}
        title={title}
        className="absolute inset-0 w-full h-full border-0"
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
}
```

---

## 4. Notion / Coda / Linear

1. Upload the generated HTML file to any static host (GitHub Pages, Vercel, Cloudflare Pages, S3, Netlify).
2. In Notion, type `/embed` and paste the public URL.
3. Drag the corner handles to expand to 16:9 width.

---

## 5. Ghost / WordPress / Medium

- In **Ghost** or **WordPress**: Add an **HTML Block** and paste the snippet from Section 1.
- In **Medium / Substack**: Use Embed.ly or link directly to the interactive visualization.
