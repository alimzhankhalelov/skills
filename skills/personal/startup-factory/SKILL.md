---
name: startup-factory
description: The ultimate mega-skill for the Startup Factory Pipeline. Orchestrates and executes all 8 stages from Idea to GTM: 1. Radar (JTBD extraction), 2. Hypothesis (ICP/ICE), 3. Brainstorm (The Council), 4. Backlog (Strategy Bento), 5. Landing (Copy JSON), 6. Community (Map & Promos), 7. Mom Test (Interview Script), and 8. Carousel (Viral 5-Slide Visual Deck JSON). Use this when the user wants to run an idea through multiple stages or the entire pipeline.
---

# Startup Factory (Mega-Skill)

This skill is the master orchestrator for the Startup Factory 8-stage pipeline. You can run individual stages, or chain them sequentially to transform a raw market signal into a complete, ready-to-execute startup strategy and visual marketing assets.

## Pipeline Workflow

When a user invokes this skill, ask them which stage(s) they want to execute, or if they want you to run the entire pipeline end-to-end. 

If running end-to-end:
1. Collect the initial input (a raw idea, URL, or market signal).
2. Run Stage 1 to extract the JTBD.
3. Feed Stage 1 output into Stage 2 to form a Hypothesis.
4. Feed Stage 2 output into Stage 3 for the Council critique.
5. If the CPO Verdict in Stage 3 is a GO (score >= 7), proceed to Stages 4, 5, 6, 7, and 8 simultaneously or sequentially.

## Stage Schemas & Output Formats

For each stage executed, you MUST output a raw JSON object matching the exact schemas below. Do not wrap them in markdown code blocks (` ``` `). If running multiple stages at once, you may combine the keys into a single master JSON object.

### Stage 1: RADAR (Signal Extraction)
**Input:** Raw market signal, Reddit post, App Store review, or URL.
**Output:**
```json
{
  "pain": "1-2 sentence description of the core problem.",
  "alternative": "1-2 sentence description of how the user is currently solving this problem."
}
```

### Stage 2: HYPOTHESIS (Core Formulation)
**Input:** Pain & Alternative from Stage 1.
**Output:**
```json
{
  "target_audience": "Specific Ideal Customer Profile (e.g., 'Freelance UI/UX Designers').",
  "pain": "Refined core pain.",
  "solution": "Specific, realistic micro-SaaS solution.",
  "impact": 8, "confidence": 6, "ease": 7, "ice_score": 7.0,
  "ice_justification": "Brief justification for the scores."
}
```

### Stage 3: BRAINSTORM (Summon The Council)
**Input:** Target Audience, Pain, Solution from Stage 2.
**Output:**
```json
{
  "brainstorm_council": [
    { "role": "OPPORTUNIST", "score": 8, "comment": "Focuses on quick cash & virality." },
    { "role": "REDUCTIONIST", "score": 5, "comment": "Cuts the fat. Simplifies to 1 feature." },
    { "role": "EXPANSIONIST", "score": 7, "comment": "Looks 10 steps ahead at the platform moat." },
    { "role": "OUTSIDER", "score": 6, "comment": "Asks dumb/critical questions. Why pay for this?" },
    { "role": "EXECUTOR", "score": 4, "comment": "Points out technical/operational nightmares." }
  ],
  "cpo_verdict": "GO / NO-GO / PIVOT",
  "cpo_score": 7.5,
  "cpo_bullets": ["Actionable directive 1", "Actionable directive 2"]
}
```

### Stage 4: BACKLOG (Strategy Bento)
**Input:** Approved Hypothesis (CPO Score >= 7).
**Output:**
```json
{
  "strategy_bento": {
    "icp": "Demographic & Psychographic.",
    "jtbd": "The core Job-to-be-Done.",
    "business_model": "B2B SaaS / Subscription / One-time.",
    "pricing": "Exact pricing strategy (e.g., $29/mo).",
    "gtm_action": "The highest ROI day-1 action to get the first customer."
  }
}
```

### Stage 5: LANDING (Page Copy JSON)
**Input:** Hypothesis and Strategy.
**Output:**
```json
{
  "landing_json": {
    "hero_title": "Punchy, benefit-driven H1 (< 10 words).",
    "hero_subtitle": "Descriptive H2 (< 20 words).",
    "features": ["Solves Pain X", "Benefit Y", "Alternative Z"]
  }
}
```

### Stage 6: COMMUNITY (Map & Stealth Promos)
**Input:** Hypothesis and Strategy.
**Output:**
```json
{
  "community_map": {
    "communities": [
      { "name": "r/SaaS", "url": "https://reddit.com/r/SaaS", "relevance": 9 }
    ],
    "stealth_snippets": [
      "Hey guys, was struggling with X. Built a small tool. Anyone else?",
      "Just hit $1k MRR. Biggest lesson was focusing on [Audience]."
    ]
  }
}
```

### Stage 7: MOM TEST (Interview Copilot)
**Input:** ICP, Pain, Alternative.
**Output:**
```json
{
  "mom_test_questions": [
    {
      "question": "Tell me about the last time you...",
      "justification": "Asks for past behavior, not hypothetical intent.",
      "opener": "I'm researching how [ICP] manage..."
    }
  ]
}
```

### Stage 8: CAROUSEL (Viral 5-Slide Visual Carousel)
**Input:** Hypothesis, Strategy, and Landing Copy.
**Visual Style:** Relay Dark Theme (`#0A0A0A` black background, `#38BDF8` cyan accent, top segmented progress bar, no outer frame).
**Output:**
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
        "subtitle": "Why visual communication for technical leaders is broken.",
        "cta_text": "The 60-sec fix →"
      },
      {
        "slide_number": 2,
        "type": "root_cause",
        "headline": "Manual drawing tools turn engineers into **underpaid graphic designers**.",
        "subtitle": "You lose context, drag anchor points endlessly, and diagrams become outdated.",
        "cta_text": "Next →"
      },
      {
        "slide_number": 3,
        "type": "mechanism",
        "headline": "Generate **executable architecture** straight from code & text.",
        "subtitle": "Define relations once and let the deterministic engine lay out the canvas.",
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
        "headline": "Traditional Tools vs **Our Engine**",
        "comparison": {
          "legacy": {
            "title": "Legacy / Competitors",
            "points": [
              "~~6 hours manual alignment~~",
              "Broken connections on drag",
              "Out of sync with code"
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
