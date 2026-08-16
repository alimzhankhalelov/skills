---
name: AI-Wiki Hyper-Minimalist Design System
description: Intentional, high-contrast, borderless documentation design system inspired by functional minimalism, flat solid pods, and icon-first controls.
colors:
  light:
    background: "#FBFBFA"
    surface: "#EBEBE8"
    surface_hover: "#E2E2DE"
    surface_active: "#D8D8D4"
    text_primary: "#09090B"
    text_secondary: "#71717A"
    accent: "#0969DA"
    code_bg: "#EBEBE8"
    code_text: "#18181B"
    success: "#10B981"
  dark:
    background: "#111113"
    surface: "#1C1C20"
    surface_hover: "#25252A"
    surface_active: "#2E2E35"
    text_primary: "#FAFAFA"
    text_secondary: "#A1A1AA"
    accent: "#58A6FF"
    code_bg: "#222226"
    code_text: "#EDEDED"
    success: "#34D399"
typography:
  font_family: "Plus Jakarta Sans, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
  code_font_family: "'JetBrains Mono', 'Fira Code', ui-monospace, monospace"
  scale:
    h1:
      fontSize: "3rem"
      fontWeight: "800"
      letterSpacing: "-0.03em"
      lineHeight: "1.15"
    h2:
      fontSize: "1.875rem"
      fontWeight: "700"
      letterSpacing: "-0.025em"
      lineHeight: "1.25"
    h3:
      fontSize: "1.375rem"
      fontWeight: "600"
      letterSpacing: "-0.02em"
      lineHeight: "1.3"
    body:
      fontSize: "1.09rem"
      fontWeight: "400"
      letterSpacing: "-0.012em"
      lineHeight: "1.85"
    sidebar:
      fontSize: "1rem"
      fontWeight: "500"
      letterSpacing: "-0.01em"
      lineHeight: "1.5"
    code:
      fontSize: "0.88em"
      fontWeight: "400"
rounded:
  sm: "6px"
  md: "10px"
  lg: "14px"
  xl: "16px"
  "2xl": "20px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  "2xl": "48px"
components:
  card:
    border: "none"
    background: "var(--surface)"
    borderRadius: "20px"
    padding: "20px sm:24px"
    hoverBackground: "var(--surface_hover)"
  button_icon:
    border: "none"
    background: "var(--surface)"
    borderRadius: "12px"
    padding: "10px"
    hoverBackground: "var(--surface_hover)"
  badge:
    border: "none"
    background: "var(--surface)"
    color: "var(--text_primary)"
    borderRadius: "8px"
    padding: "6px 12px"
    textTransform: "uppercase"
    fontWeight: "700"
---

# AI-Wiki Hyper-Minimalist Design System

## 1. Overview & Core Philosophy

The **AI-Wiki Design System** is built upon the principle of **Intentional Functional Minimalism** (inspired by Google Keep and modern Swiss typography). It eliminates visual pollution, decorative line dividers, and verbose interface controls in favor of:

1. **Zero Divider Lines (`border-none`):** Containers and sections are bounded solely by background tonal contrast, never by 1px borders or glowing outlines.
2. **Flat Solid Pods:** Content blocks, sidebar items, search inputs, and cards sit on tactile solid surfaces (`#EBEBE8` in light mode, `#1C1C20` in dark mode) against a clean canvas (`#FBFBFA` / `#111113`).
3. **Icon-First Ergonomics:** Verbal UI clutter (such as "Show properties", "Share link", "Search docs") is removed; controls are tucked behind universally recognizable Lucide icons.
4. **Left-Aligned Content Flow:** Everything follows a strict left-aligned reading column with generous, breathing whitespace.
5. **High Legibility Scale:** Enhanced editorial typography (`17.5px` body with `1.85` line-height) guarantees effortless, long-form reading across desktop and mobile screens.

---

## 2. Color Palette & Surface Contrast

### Light Mode (Warm Minimalist Canvas)
* **Background (`#FBFBFA`):** Warm, soft paper-like ivory that reduces eye fatigue compared to harsh `#FFFFFF`.
* **Surface / Pods (`#EBEBE8`):** Tactile grey-beige pods with strong, distinct contrast against the background.
* **Surface Hover (`#E2E2DE`):** Subtle darkening on hover for instant tactile confirmation.
* **Text Primary (`#09090B`):** Deep charcoal ink for maximum WCAG AAA contrast.
* **Text Muted (`#71717A`):** Balanced zinc for secondary metadata and subtitles.

### Dark Mode (Deep OLED Monochrome)
* **Background (`#111113`):** Deep charcoal canvas without violet/purple tinting.
* **Surface / Pods (`#1C1C20`):** Matte dark zinc pod surfaces.
* **Surface Hover (`#25252A`):** Tonal lift for hover states.
* **Text Primary (`#FAFAFA`):** Crisp, readable off-white.
* **Text Muted (`#A1A1AA`):** Muted slate for metadata.

---

## 3. Typography & Hierarchy

The typography pairs **Plus Jakarta Sans** (humanist sans-serif with geometric precision) with **JetBrains Mono** (for deterministic code, properties, and markdown syntax).

* **Page Title (H1):** `48px` / `800` weight / `-0.03em` tracking.
* **Section Heading (H2):** `30px` / `700` weight / `-0.025em` tracking.
* **Subsection Heading (H3):** `24px` / `600` weight / `-0.02em` tracking.
* **Body Text:** `17.5px` / `400` weight / `1.85` line-height / `-0.012em` tracking.
* **Inline Code:** `0.88em` / `400` font-normal inside a rounded, borderless pod (`bg-[#EBEBE8]` / `bg-[#222226]`).

---

## 4. Spacing, Geometry & Pods

* **Spacing Grid:** 8px base grid (`8px`, `16px`, `24px`, `32px`, `48px`).
* **Radius Scale:** Soft, modern organic corners (`12px` for buttons, `16px` for small pods, `20px` for cards and code containers).
* **Responsive Layout:**
  * **Desktop (≥ 1280px):** 3-column golden ratio (Navigation Sidebar 288px | Main Reading 896px | Table of Contents 256px).
  * **Tablet (768px – 1279px):** 2-column (Navigation Sidebar | Main Content).
  * **Mobile (< 768px):** Single-column with slide-over drawer navigation, full-width fluid pods, and zero horizontal scroll.

---

## 5. Interactions & Micro-Motion

* **Hover Transitions:** 150ms ease transitions on background color changes (`transition-colors duration-150`).
* **Share Action:** Instant copy of current URL with SVG checkmark morph animation (`Check` icon) and 2-second confirmation state.
* **Property Collapsing:** Smooth zero-reflow accordion for technical document metadata.
* **Interactive Code & Diagram Blocks:** Zero-border code copy buttons and interactive Mermaid diagram pan/zoom controls.
