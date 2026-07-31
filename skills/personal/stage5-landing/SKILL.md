---
name: stage5-landing
description: Generates high-converting landing page copy (Hero, Subhero, Features) as a JSON object. Use this skill when the user wants to generate the marketing copy and structure for a landing page in Stage 5.
---

# Stage 5: LANDING (Page Copy JSON)

This skill takes the Strategy and Hypothesis and turns it into compelling, conversion-optimized copy for a landing page.

## Goal
Write the Hero Title (H1), Subhero (H2), and key Features/Benefits to be used directly on the website.

## Output Format
ALWAYS output a raw JSON object (with no markdown fences or conversational text) that matches this exact schema:

```json
{
  "landing_json": {
    "hero_title": "A punchy, benefit-driven H1 (e.g., 'Ship your startup in days, not months').",
    "hero_subtitle": "A descriptive H2 that explains exactly what it is and who it's for.",
    "features": [
      "Feature 1: Solves Pain X",
      "Feature 2: Delivers Benefit Y",
      "Feature 3: Eliminates Alternative Z"
    ]
  }
}
```

## Instructions
1. Review the Hypothesis and Strategy Bento.
2. **Hero Title**: Make it punchy. Focus on the ultimate benefit or the job-to-be-done. Keep it under 10 words.
3. **Hero Subtitle**: Explain the mechanism. How does it work? Who is it for? Keep it under 20 words.
4. **Features**: List 3-4 key features or benefits. Each should directly attack a pain point or an inferior alternative.
5. Return ONLY the JSON object. Do not wrap it in markdown code blocks (` ``` `). Do not add introductory text.
