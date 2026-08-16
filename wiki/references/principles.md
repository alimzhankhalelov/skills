# Architectural Principles & Invariants (The "Why" Layer)

Every decision in AI-Wiki is governed by 8 immutable first-principles:

---

### P1: Sovereign Markdown Vault (Anti-Vendor Lock-In)
- Documentation belongs in local, plain Git Markdown files (`wiki/` and `.agents/wiki/`).
- The entire knowledge base must be 100% viewable and editable inside Obsidian, VS Code, Cursor, or Vim without the web server running.

---

### P2: Deterministic AST Graph (Zero-Hallucination Triples)
- Knowledge graphs must be statically parsed from explicit AST `[[Wikilinks]]`.
- Never use speculative LLM "auto-triplets" or probabilistic semantic clustering to guess relationships; graph edges represent verified, explicit conceptual links.

---

### P3: Instant Sub-10ms Serving Experience
- Knowledge tools must feel like native desktop software with instant page transitions.
- Pre-rendered static HTML output served directly from memory or optimized static builds ensures <10ms response times without experimental router abort bugs.

---

### P4: Grounded CategoryRAG with Strict Refusal
- When an AI agent or search query asks about an entity not present in verified cards, the engine MUST explicitly refuse to answer rather than hallucinating plausible fiction.

---

### P5: Intentional Minimalism & Zero-Border Solid Pods
- Every element on screen must serve a calculated purpose.
- Zero CSS borders or divider lines (`border-none`). Visual grouping is accomplished strictly through solid flat pods (`#EBEBE8` light / `#1C1C20` dark) and generous whitespace.
- Icon-first single-action controls replace wordy text labels.

---

### P6: Mathematical 3-Column Baseline Alignment
- All 3 layout columns (Left Sidebar, Central Reading Plane, Right Table of Contents) must align to the exact same vertical baseline coordinate (`0.0px` top deviation).
- Sidebar sticky positioning is attached directly to the `<aside>` elements (`sticky top-0 self-start`) preventing nested flex offset gaps.

---

### P7: Progressive Disclosure for Agent Prompts
- Instructions are partitioned into 3 hierarchical layers: Router (`SKILL.md`) for 95% of tasks, Runbooks (`subskills/`) for domain execution, and Templates (`templates/`) for deterministic code reproduction.

---

### P8: Atomic Git Ledger & Git Identity
- Every knowledge compilation or restructuring must produce a clean atomic Git commit with author email `alimzhan.khalelov@gmail.com`.
