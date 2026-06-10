---
name: hard-paywall-onboarding
description: Create high-fidelity, high-conversion hard paywall onboarding flows (30+ screens) using behavioral psychology, sunk cost strategy, and premium design patterns from taste-skill.
---
# Hard Paywall Onboarding Skill

## 1. CONTEXT EXTRACTION & BLUEPRINT
When activated, ALWAYS start by reading the repository context, project goals, and `agents.md`.
Then, use the **grill-me** method: relentlessly interview the user about the app's value proposition, target audience, and core metrics they want to track in the onboarding. Do not proceed until you have a deep understanding.
Save this gathered context into a file named `onboarding_context.md`.

## 2. THE PSYCHOLOGICAL SITEMAP
Based on the gathered context, generate a text-based flowchart/sitemap of 20-30 screens, explicitly using this psychological progression:
1. **START TRUST:** Premium Logo + Clear Value Prop (Hook the user).
2. **FREE MARKET RESEARCH:** Low friction questions to build habit.
3. **SUNK COST & PERSONALIZATION:** Baseline data gathering, priming them to believe the plan is "custom".
4. **AFFIRMATION & PROOF:** Social proof (e.g., 4.8★), honesty about the journey (first week slow, then results).
5. **BUILD ANTICIPATION:** Show the AI "calculating" the custom plan.
6. **LOCK PROGRESS:** Force account creation (Apple/Google) to save the plan.
7. **HARD PAYWALL:** Present the paywall as the final, logical step to unlock the custom plan.
8. **DISCOUNT PAYWALL:** A spin-the-wheel or limited-time 80% discount for churn risk.

For each screen in the sitemap, output:
- **Purpose:** 
- **User Thinks:** 

## 3. LOW-FIDELITY WIREFRAMES
After the user approves the sitemap, generate text-based low-fidelity wireframes for each screen. Focus on the copy, progression, and the exact data being asked.

## 4. HIGH-FIDELITY IMPLEMENTATION (TASTE-SKILL)
Once low-fidelity is approved, implement the screens using the `taste-skill` premium frontend guidelines:
- **No AI Slop:** Banned center-aligned generic cards, purple glow, or em-dashes.
- **Premium Layouts:** Use asymmetric layouts, bento grids, and high-contrast typography (sans-serif like Geist or Outfit).
- **Images:** Provide working placeholders (`<!-- TODO: hero product photo, 1600x1200 -->`) with specific AI image generation prompts. If generating images, explicitly add: `[Remove Background]` or `[Use Hex Color #XXXXXX for background]`.

## 5. REPETITION & CONSISTENCY
Ensure UI consistency across all 30 screens. Keep the corner radius, typography scale, and accent colors locked.
