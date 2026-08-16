# Subskill 01: Hyper-Minimalist UI Shell & Layout Standards

This runbook establishes the layout, typography, navigation, and control rules for the AI-Wiki platform.

---

## 1. Icon-First Controls (No Verbose Text)

- **Header Controls**:
  - Search: `<Search />` icon only (with tooltip / `title="Search (⌘K)"`).
  - Share / Copy: `<Share2 />` icon only.
  - Theme Toggle: `<Sun />` / `<Moon />` icon only.
- **Properties Toggle**:
  - Minimal chevron button `<ChevronDown />` only (no "Show/Hide properties" text).
- **Code Blocks**:
  - Floating copy icon button `<Copy />` on hover only (no "Copy" text label).
- **Mermaid Controls**:
  - Icon-only zoom in (`+`), zoom out (`-`), and reset.

---

## 2. Zero Borders & Solid Pod Architecture

- **No CSS Outlines**: Ban `border`, `border-zinc-*`, `border-b`, `border-t`, `<hr>`.
- **Solid Pods**: Use subtle flat background colors (`bg-zinc-100` / `dark:bg-zinc-800/50`) for card grouping, pill tags, and active navigation items.
- **Monochrome Styling**: Avoid multi-colored rainbow tags. Use uniform neutral tones (`text-zinc-700 dark:text-zinc-300`).

---

## 3. Two-Tier Meta-Level Navigation

The left navigation sidebar dynamically groups content into:
1. **Public**: Landing, blog posts, public guides, API docs.
2. **Private**: `.agents/agents.md`, `.agents/wiki/user_intent.md`, architecture invariants, internal notes.

All links and titles must be left-aligned (`text-left`) with comfortable line heights and zero clutter.
