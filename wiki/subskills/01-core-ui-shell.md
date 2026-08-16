# Subskill 01: Hyper-Minimalist UI Shell & UX/UI Layout Standards

This runbook establishes the layout geometry, color token system, typography rules, interactive micro-states, and mobile responsiveness standards for the AI-Wiki platform.

---

## 1. 📐 Mathematical 3-Column Top Baseline Alignment (Zero Top Gap)

In standard 3-column documentation layouts (Left Navigation, Central Reader, Right Table of Contents):
- **The Zero-Gap Rule**: All 3 columns MUST begin at the **exact same vertical coordinate** (`y = containerTop`) directly beneath the sticky header with `0.0px` deviation.
- **Root Cause of Top Gaps**: Placing `sticky top-*` inside nested flex child `<div>`s causes browsers to add the top offset to the initial non-scrolled bounding box, pushing sidebars down by 80–100px.
- **The Correct Architecture**:
  - Apply `sticky top-0 self-start` directly to the `<aside>` tags.
  - Set the container to `items-start` with consistent compact padding (`pt-4 sm:pt-6 pb-12`).
  - Result: All 3 columns start on an identical horizontal baseline at `scrollTop = 0` and stick seamlessly as the user scrolls.

---

## 2. 🎨 High-Contrast Solid Pod Color System

Never use low-contrast washed-out containers or noisy rainbow tags.

| Surface Role | Light Theme Token | Dark Theme Token | Visual Purpose |
| :--- | :--- | :--- | :--- |
| **Canvas Background** | `#FBFBFA` (Warm Paper) | `#111113` (Deep Obsidian) | Base background for zero eye fatigue |
| **Pod Surface (Cards/Buttons)** | `#EBEBE8` | `#1C1C20` | Crisp 5% contrast for grouped elements |
| **Active Nav Item** | `#E4E4E0` | `#25252A` | Clear active state without colored borders |
| **Primary Text** | `#09090B` / `#18181B` | `#FAFAFA` / `#E4E4E7` | Maximum contrast readability |
| **Muted Meta / Subtitles** | `#71717A` | `#A1A1AA` | Secondary hierarchy |

- **Zero Borders**: Strictly enforce `border-none` / remove all CSS borders and `<hr>` dividers across the entire shell. Visual separation is achieved strictly through solid pod background contrast and intentional whitespace.

---

## 3. ✍️ Typography & Reading Hierarchy

- **Font Pairing**: `Plus Jakarta Sans` (headings and UI elements) + `JetBrains Mono` (code, version pills, hashes).
- **Body Prose**: `16px` on mobile, `17.5px` on desktop with generous `leading-[1.85]` for deep technical reading.
- **Inline Code Tokens (`<code>`)**: Compact inline styling (`px-1.5 py-0.5 rounded-md text-[0.88em] bg-[#EBEBE8] dark:bg-[#1C1C20]`), avoiding oversized button-like code blocks.

---

## 4. ⚡ Instant Icon-First Controls & Interaction Micro-States

- **Icon-First Navigation**:
  - Search: `<Search />` icon button (`title="Search (⌘K)"`).
  - Share Link: `<Share2 />` icon button with instant 2-second green checkmark morph animation (`Check` SVG + "Ссылка скопирована!" tooltip).
  - Theme Toggle: `<Sun />` / `<Moon />` icon button with instant `localStorage` persistence.
  - Properties Toggle: Minimal chevron `<ChevronDown />` button rotating `-90deg` when collapsed.
- **Collapsible State Preservation**:
  - Properties collapse state persisted in `localStorage('wiki_properties_collapsed')`.
  - Folder tree collapse states persisted as a JSON array in `localStorage('wiki_collapsed_folders')`.

---

## 5. 🔗 Deterministic Wikilinks (`[[Wikilinks]]`)

- Regex parses `[[Slug]]` and `[[Slug|Custom Label]]`.
- **Target Verification**: Wikilinks only render as clickable anchor links if the target page **actually exists** in the indexed wiki.
- **Bracket Sanitization**: Always strip the raw `[[ ]]` bracket characters from display labels.
- **Non-Existent Fallback**: Non-matching terms gracefully render as styled inline code tokens (`<code>term</code>`) rather than dead 404 links.

---

## 6. 📱 Mobile Responsiveness & Zero-Overflow (`scrollWidth === clientWidth`)

- **Strict Containment**: Every page must satisfy `document.documentElement.scrollWidth === document.documentElement.clientWidth` across all viewports (`320px` to `1440px+`).
- **Horizontal Scrolling Primitives**: Code blocks, Markdown tables, and Mermaid diagram containers must have explicit `overflow-x: auto` and `break-words [overflow-wrap:anywhere]`.
- **Mobile Drawer**: Slide-over drawer menu triggered by a hamburger button (`Menu` / `X`) for fast, thumb-friendly navigation on mobile devices.
