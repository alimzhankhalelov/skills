---
name: presentation
description: Interactive Strategic Deck & Storytelling Studio — creates high-impact, motion-driven HTML presentation decks based on the 10 Communication Scenarios Matrix (Upward, Downward, Peer-to-Peer, Strategic C-Level, Pitch Deck, B2B Sales, B2C Marketing, Delegation, DevRel Deep Dive, Advisory). Conducts structured user interviews to establish the core message, audience vector, color palette (Higgsfield Dark, Vercel, Linear, Stripe, Brutalism), narrative pacing (1 idea per slide), and dual-language presenter notes. Generates standalone or framework-integrated HTML5/CSS3/JS decks with presenter mode (S), keyboard navigation, and Jakub/Emil-grade micro-animations. Make sure to use this skill whenever the user asks for a presentation, deck, pitch deck, slides, PPT, HTML presentation, keynote, storytelling deck, or says 'сделай презентацию', 'собери питч-дек', 'сделай слайды', 'презентация как у higgsfield', 'сделай доклад', 'структура презентации', or triggers '/presentation'.
---

# presentation — Strategic Deck & Motion Storytelling Studio

Creates cinematic, interactive HTML presentations matching the design and narrative standards of **Higgsfield AI**, **Apple Keynote**, and **Linear**, powered by the **10 Communication Scenarios Matrix**.

---

## Skill Architecture

```
presentation/
├── SKILL.md                          # Master manifest and execution workflow
├── references/
│   ├── communication-matrix.md       # 10 vectors: Upward, Downward, VC, B2B, DevRel, etc.
│   ├── slide-count-calculator.md     # Mathematical pacing and duration-to-slides formulas
│   ├── interview-protocol.md         # 6-step structured discovery interview
│   ├── slide-layouts-and-motion.md   # HTML/CSS slide layouts & Emil/Jakub micro-animations
│   └── color-palettes.md             # Visual themes (Higgsfield, Vercel, Linear, Stripe, Swiss)
├── assets/
│   └── standalone-template.html      # Portable HTML engine with teleprompter and hotkeys
└── evals/
    └── evals.json                    # Validation benchmarks and test cases
```

---

## Core Workflow

```mermaid
graph TD
  A[User Prompt / Request] --> B[Step 1: Discovery Interview & Brief]
  B --> C[Step 2: Vector Selection from 10 Matrix]
  C --> D[Step 3: Calculate Slide Count & Blueprint Map]
  D --> E[Step 4: Generate HTML5/CSS3/JS Deck]
  E --> F[Step 5: Verification & Delivery]
```

---

### STEP 1: Mandatory Discovery Interview & Briefing

**Rule:** Never write slides blindly. Either conduct the 6-question discovery interview or, if rich context was already provided, propose a concrete brief covering all 6 dimensions and ask the user to confirm.

**The 6 Core Questions (see `references/interview-protocol.md`):**
1. 🎯 **Topic & Core Message:** What is the subject, and what is the single epiphany the audience must remember?
2. 👥 **Communication Vector (Select from Matrix 10):**
   - *Upward (Subordinate $\to$ Manager)*: Minto Pyramid, status, risk mitigation, approval ask.
   - *Downward (Leader $\to$ Team)*: Big Picture vision, OKRs, ownership, milestones.
   - *Peer-to-Peer (Cross-Functional)*: Zero blockers, inter-team handoffs, API/Gantt schedules.
   - *Strategic (Team $\to$ C-Level / Board)*: Macro P&L impact, market share, capital allocation.
   - *Pitch Deck (Founder $\to$ Investors)*: Market pain, proprietary moat, traction, TAM, The Ask.
   - *B2B Sales (Product $\to$ Enterprise)*: Status quo losses $\to$ Solution $\to$ Proven ROI (Before/After).
   - *B2C Marketing (Product $\to$ Consumers)*: JTBD, hero's journey, instant magic, social proof.
   - *Delegation (Client $\to$ Contractor)*: PRD, technical constraints, Definition of Done (DoD).
   - *DevRel / Tech Talk (Expert $\to$ Devs)*: Under the hood deep dive, architecture, failure traps, code.
   - *Advisory (Mentee $\to$ Advisor)*: Current state $\to$ Tested hypotheses $\to$ Specific bottleneck drill-down.
3. 🎨 **Visual Theme & Palette (see `references/color-palettes.md`):**
   - 🟢 *Higgsfield Dark Cyber* (`#0f1113`, Neon Lime `#d1fe17`, Hot Pink `#ff005b`, Space Grotesk) — **Default**
   - ⚫ *Vercel Monochrome* (Black `#000000`, Electric Blue `#0070f3`, Geist Sans)
   - 🟣 *Linear Midnight* (Deep Indigo `#0b0d17`, Violet `#5e6ad2`, Electric Cyan `#56b6c2`)
   - ⚪ *Stripe Clean Light* (Slate White `#f6f9fc`, Royal Purple `#635bff`)
   - 🟡 *Swiss Brutalism* (Dark Charcoal `#121212`, Cyber Yellow `#ffe600`)
   - 🎨 *Custom Palette*
4. ⏱️ **Duration & Pacing:**
   - ⚡ *Lightning Pitch* (8–15 slides, ~3–5 mins)
   - 🎬 *Standard Storytelling* (20–35 slides, ~5–10 mins)
   - 🏛️ *Master Strategy Deck* (40–60 slides, ~15–20 mins, e.g. Higgsfield 51-slide deck)
   - 💻 *Technical Deep Dive* (25–40 slides, ~20–30 mins)
5. 🌍 **Languages:**
   - *Recommended Default:* Audience-facing slides in **English** + Speaker Script (`<aside class="notes">`) in **Russian** (natural conversational teleprompter).
   - *Alternatives:* Fully Russian, fully English, or any specified language combination.
6. 📊 **Input Materials & Proof Artifacts:** Specific metrics, customer quotes, architecture schemas, or benchmarks.

---

### STEP 2: Calculate Slide Count & Blueprint Map

**How Slide Count is Determined (see `references/slide-count-calculator.md`):**
- **The Law of "One Idea = One Slide":** Avoid crowded bullet points. Each punchline or diagram gets its own dedicated slide.
- **Timing Formula:** Pacing is $\approx 20 - 30$ seconds per slide.
  $$\text{Slide Count} \approx \frac{\text{Total Available Time (Minutes)} \times 60}{25 \text{ seconds}}$$
- Before writing code, output a high-level slide outline:
  - Slide 1: Cover / Title Hook
  - Slides 2–5: Status Quo & The Problem (Friction, hidden costs)
  - Slides 6–10: Paradigm Shift / Core Insight
  - Slides 11–20: Solution & Architecture (SVG Flow diagrams, Before/After split cards)
  - Slides 21–25: Roadmap & Economics (Phases 1-3, ROI metrics)
  - Slide 26: Final Outro & Call to Action (CTA)

---

### STEP 3: HTML5/CSS3/JS Deck Generation

Generate a complete, self-contained HTML presentation.
- If in a Next.js / SagaVerse project: save to `public/<deck-name>/index.html`.
- If standalone: output a single portable HTML file based on `assets/standalone-template.html`.

#### Key Authoring Standards:
1. **Design Motion (Emil & Jakub Style):**
   - `.motion-reveal` for smooth slide-up entry.
   - `.motion-blur` for focal blur-in (`filter: blur(12px)` $\to$ `0px`).
   - `.svg-path-draw` for animated stroke lines and pipeline connections.
   - Stagger delays: `.delay-1`, `.delay-2`, `.delay-3`.
2. **Speaker Script Teleprompter (`<aside class="notes">`):**
   - Every slide **MUST** include 50–120 words of spoken script.
   - Use bold highlights on anchor phrases so the presenter can glance and speak naturally.
   - Include seamless transitional bridges connecting to the next slide.
3. **Keyboard Shortcuts:**
   - `←` / `→` / `Space` — Navigate slides.
   - `S` — Toggle speaker script overlay (Presenter View).
   - `F` — Toggle fullscreen.
   - `#/N` — Deep-link hash routing.

---

### STEP 4: Verification & Delivery

- Ensure zero broken assets or missing fonts.
- Verify that text fits comfortably within 100vh on standard displays.
- Confirm speaker notes open cleanly on `S` keypress.
- Provide the user with the direct URL or file path and playback instructions.
