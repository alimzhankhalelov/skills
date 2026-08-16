---
name: wiki
description: Adaptive AI-Wiki knowledge compiler, real-project architecture extractor, and hyper-minimalist documentation UI styler. Use when asked to create, compile, update, or maintain project documentation and wiki portals.
---

# Adaptive AI-Wiki Master Router

The **AI-Wiki Master Protocol** discovers and classifies **real** project files into a 2-Tier Meta Level hierarchy and generates a hyper-minimalist documentation portal matching the host project's visual identity.

---

## 🏛️ 1. Two-Tier Meta-Level Information Architecture

Never invent synthetic categories ("Concepts & Methodologies", "Autonomous Systems") or force artificial directory structures. All content is classified into two meta-levels:

1. **🌐 Public (User / Client Facing)**:
   - `Landing / Home`: Product overview, value proposition, entry point.
   - `Blogs / Changelog`: Articles, updates, announcements.
   - `Guides & Specs`: Feature documentation, public API references, getting started.
2. **🔒 Private (Internal / Engineering Harness)**:
   - `Agent Harness & Intent`: `.agents/agents.md`, `.agents/wiki/user_intent.md`.
   - `System Architecture`: Invariants, technical specs, ADRs, internal diagrams.
   - `Scratch & Research`: Discovery notes, temporary experiments.

---

## 🎨 2. Icon-First Hyper-Minimalism Design Directives

Every wiki interface must strictly adhere to intentional minimalism:

1. **Icon-First Controls (No Verbose Text Labels)**:
   - Replace wordy buttons ("Show properties", "Hide properties", "Search docs...", "Share", "Copy") with clean, single-action icons (`ChevronDown`, `Search`, `Share2`, `Copy`).
2. **Zero Outlines & Frames**:
   - Strictly `border-none` / remove all CSS borders and dividers.
   - Where visual grouping is needed, use subtle solid background pods (`bg-zinc-100` / `dark:bg-zinc-800/50`).
3. **Monochrome Palette**:
   - Neutral monochrome tones (`#111111` dark, `#F6F5F4` light). No neon glowing tags or rainbow badges.
4. **Left-Aligned Content**:
   - Headers, navigation, properties, and prose are strictly left-aligned (`text-left`).
5. **Host DNA Inheritance**:
   - Automatically inherit fonts and background/foreground colors directly from the host project (e.g. `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`).
6. **No Speculative Feature Bloat**:
   - Do NOT scaffold cosmic 3D graphs, MCP server endpoints, or release ledgers unless explicitly requested by the user.

---

## 🔍 3. Adaptive Project File Discovery

When installed in ANY project (regardless of whether a `docs/` folder exists):
- Dynamically scan root `.md` files, `content/`, `.agents/`, and existing docs.
- Automatically route `.agents/` files to **Private** and public-facing markdown to **Public**.
- Strip unneeded template boilerplate.

---

## 🧭 Subskill Runbooks

| Runbook | Purpose |
| :--- | :--- |
| [`subskills/01-core-ui-shell.md`](file:///C:/Users/alimz/.gemini/config/skills/wiki/subskills/01-core-ui-shell.md) | Hyper-minimalist 3-column & 2-column layout templates, icon-first headers, and solid pod styling. |
| [`subskills/02-interactive-modules.md`](file:///C:/Users/alimz/.gemini/config/skills/wiki/subskills/02-interactive-modules.md) | On-demand Mermaid zoom/pan, wikilink parsing, and code blocks. |
| [`subskills/04-vault-migration.md`](file:///C:/Users/alimz/.gemini/config/skills/wiki/subskills/04-vault-migration.md) | Markdown sanitizer and frontmatter extractor for existing vaults. |
