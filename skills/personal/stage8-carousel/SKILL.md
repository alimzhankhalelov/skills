---
name: stage8-carousel
description: Generates high-converting, viral 5-slide visual carousel JSON (Relay Dark Cyan Theme, Text Markup Tokens, Clickbait Hook, Split Comparison Diagram, Top Segmented Progress Bar, and Large Domain Outro) for Startup Factory Stage 8.
---

# Stage 8: CAROUSEL (Viral 5-Slide Visual Carousel JSON)

This skill takes the Hypothesis, Strategy, and Landing copy to generate an avant-garde, high-converting 5-slide visual carousel formatted for social media and landing decks (1:1 aspect ratio).

## Design System & Theme: Relay Dark Cyan
- **Background**: Deep matte black `#0A0A0A` (100% full-bleed canvas, NO outer border frames).
- **Primary Text**: Crisp white `#FFFFFF` (headline font).
- **Secondary Text**: Muted gray `#94A3B8` (subtitles and secondary metrics).
- **Accent Brand Color**: Vibrant cyan / electric turquoise `#38BDF8` (CTA buttons, active indicators, highlights).
- **Surface / Cards**: Dark charcoal `#13151A` with subtle stroke `rgba(255, 255, 255, 0.08)`.
- **Top Segmented Progress Bar**: 5 segments at the top of every slide, active segment glows cyan (`#38BDF8`).

## Inline Text Markup Rules:
- Wrap 1-2 key pain points in `==text==` for background cyan marker highlight (`rgba(56, 189, 248, 0.15)`).
- Wrap high-impact outcomes/numbers in `**text**` for bold cyan accent color.
- Wrap inferior legacy habits in `~~text~~` for strikethrough.
- Keep markup sparse: maximum 1-2 highlighted phrases per slide.

## 5-Slide Narrative Architecture:
1. **Slide 1 (Hook / Acute Pain)**: Visceral everyday struggle + **Clickbait Action Hook Button** instead of "Swipe" (e.g., `"The 60-sec fix →"`, `"The $40k mistake →"`, `"Why 90% fail here →"`).
2. **Slide 2 (Root Cause / The Bottleneck)**: Why standard/manual tools fail.
3. **Slide 3 (The Mechanism / Architecture)**: The 3-step solution workflow.
4. **Slide 4 (Split Comparison Diagram)**: Side-by-side comparison (Legacy/Competitors vs Our Product).
5. **Slide 5 (Outro & High-Impact CTA)**: Punchy closing verdict + prominent direct domain URL and offer badge.

## Output Format
ALWAYS output a raw JSON object (with no markdown fences or conversational text) that matches this exact schema:

```json
{
  "carousel_json": {
    "theme": {
      "background": "#0A0A0A",
      "text_primary": "#FFFFFF",
      "text_secondary": "#94A3B8",
      "accent": "#38BDF8",
      "surface": "#13151A"
    },
    "slides": [
      {
        "slide_number": 1,
        "type": "hook",
        "headline": "You spend ==6 hours== tweaking flowchart lines, only to hear: '**What does this chart mean?**'",
        "subtitle": "Why visual communication for technical leaders is completely broken in 2026.",
        "cta_text": "The 60-sec fix →"
      },
      {
        "slide_number": 2,
        "type": "root_cause",
        "headline": "Manual drawing tools turn engineers into **underpaid graphic designers**.",
        "subtitle": "You lose context, drag anchor points endlessly, and diagrams become outdated within 48 hours.",
        "cta_text": "Next →"
      },
      {
        "slide_number": 3,
        "type": "mechanism",
        "headline": "Generate **executable architecture** straight from code & text.",
        "subtitle": "Stop drawing boxes. Define relations once and let the deterministic engine lay out the canvas.",
        "steps": [
          "1. Write Markdown / JSON specs",
          "2. AI builds layout hierarchy",
          "3. Instant export to clean SVG"
        ],
        "cta_text": "Compare →"
      },
      {
        "slide_number": 4,
        "type": "comparison",
        "headline": "Traditional Vector Tools vs **Our Engine**",
        "comparison": {
          "legacy": {
            "title": "Legacy / Competitors",
            "points": [
              "~~6 hours of manual alignment~~",
              "Broken connections on drag",
              "Out of sync with codebase"
            ]
          },
          "product": {
            "title": "With Our Product",
            "points": [
              "**Instant auto-generation**",
              "Zero layout fatigue",
              "100% synchronized with Git"
            ]
          }
        },
        "cta_text": "Get access →"
      },
      {
        "slide_number": 5,
        "type": "outro",
        "headline": "Never draw manual boxes for executive reviews again.",
        "domain_url": "product.dest.page",
        "offer_badge": "Free 14-day trial • No CC required",
        "cta_text": "Start Free Trial ↵"
      }
    ]
  }
}
```

## Instructions
1. Review the Hypothesis, Strategy Bento, and Pain point.
2. Ensure headlines are punchy (< 15 words) and readable on mobile devices.
3. Slide 1 CTA MUST be an intriguing open-loop clickbait hook.
4. Slide 4 MUST feature strong, asymmetric comparison points between Legacy and the Solution.
5. Return ONLY the JSON object. Do not wrap it in markdown code blocks (` ``` `). Do not add introductory text.
