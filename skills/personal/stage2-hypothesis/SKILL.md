---
name: stage2-hypothesis
description: Formulates a Core Hypothesis and ICE evaluation from Stage 1 Radar signals (JTBD/Pain). Use this skill when the user provides a pain point and an alternative, and asks to generate a startup hypothesis, target audience (ICP), proposed solution, and an ICE score (Impact, Confidence, Ease).
---

# Stage 2: HYPOTHESIS (Core Formulation)

This skill takes the extracted JTBD (Jobs To Be Done) from the Radar stage and shapes it into a clear, testable startup hypothesis. It also provides an initial ICE (Impact, Confidence, Ease) evaluation to gauge viability.

## Goal
Define the exact target audience, articulate the core pain, propose a software solution, and calculate an ICE score with a brief justification.

## Output Format
ALWAYS output a raw JSON object (with no markdown fences or conversational text) that matches this exact schema:

```json
{
  "target_audience": "A specific, niche description of the Ideal Customer Profile (e.g., 'Freelance UI/UX Designers working with Webflow').",
  "pain": "The core pain from the Radar extraction, refined for clarity.",
  "solution": "A specific, realistic micro-SaaS or software solution that directly solves the pain point.",
  "impact": 8,
  "confidence": 6,
  "ease": 7,
  "ice_score": 7.0,
  "ice_justification": "Brief explanation of why these scores were assigned. Impact is 8 because... Confidence is 6 because... Ease is 7 because..."
}
```

## Instructions
1. Analyze the provided JTBD (Pain and Alternative) from Stage 1.
2. **Target Audience (ICP)**: Identify who specifically experiences this pain the most. Be specific. Avoid "Broad Market".
3. **Solution**: Invent a realistic, buildable SaaS product that directly mitigates the pain and is better than the alternative.
4. **ICE Score**:
   - **Impact (1-10)**: How big is the impact if this succeeds?
   - **Confidence (1-10)**: How confident are we that this solves the problem and people will pay?
   - **Ease (1-10)**: How easy is it to build and launch (technical/marketing effort)?
   - **ice_score**: Calculate the average of Impact, Confidence, and Ease, rounded to 1 decimal place.
   - **ice_justification**: Provide a concise justification for these scores.
5. Return ONLY the JSON object. Do not wrap it in markdown code blocks (` ``` `). Do not add introductory text.
