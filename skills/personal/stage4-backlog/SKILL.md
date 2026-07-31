---
name: stage4-backlog
description: Generates a Bento Strategy Grid (ICP, JTBD, Business Model, Pricing, GTM Action) for a validated hypothesis. Use this skill when the user wants to strategize the market approach for a newly approved idea in Stage 4.
---

# Stage 4: BACKLOG (Strategy Bento)

This skill takes an approved hypothesis and expands it into a concrete, day-1 executable strategy. It focuses on the business model, pricing, and the immediate go-to-market action.

## Goal
Define the business model, pricing, and day-1 GTM action to turn the hypothesis into a real, launchable product strategy.

## Output Format
ALWAYS output a raw JSON object (with no markdown fences or conversational text) that matches this exact schema:

```json
{
  "strategy_bento": {
    "icp": "Ideal Customer Profile & Demographics (e.g., Solo founders making $1k-$5k MRR).",
    "jtbd": "The core Job-to-be-Done (e.g., 'Help me look like a bigger agency without hiring more people').",
    "business_model": "B2B SaaS / B2C Subscription / One-time purchase / Usage-based.",
    "pricing": "Exact pricing strategy (e.g., '$29/mo with a 7-day free trial').",
    "gtm_action": "The very first actionable step to acquire users on Day 1 (e.g., 'Cold email 50 web design agencies from Clutch.co')."
  }
}
```

## Instructions
1. Review the Hypothesis, Council feedback, and CPO Bullets.
2. **ICP & JTBD**: Refine the audience and pain into a sharp demographic profile and a clean Job-to-be-Done statement.
3. **Business Model & Pricing**: Choose the most realistic business model and propose an initial pricing tier.
4. **GTM Action**: What is the highest ROI action the founder can take *today* to get the first paying customer?
5. Return ONLY the JSON object. Do not wrap it in markdown code blocks (` ``` `). Do not add introductory text.
