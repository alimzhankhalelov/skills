---
name: stage3-brainstorm
description: Summons a Board of Directors (The Council) to critique and evaluate a startup hypothesis. Also generates a final CPO Verdict and Score. Use this skill when the user provides a hypothesis (Target Audience, Pain, Solution) and wants to run it through a simulated expert council to get scores and feedback.
---

# Stage 3: BRAINSTORM (Summon The Council & Fat Payload)

This skill takes a validated hypothesis and subjects it to a rigorous, multi-perspective evaluation by a synthetic "Board of Directors". Each expert provides a score and a critical comment based on their specific persona. Finally, the Chief Product Officer (CPO) gives a final verdict.

## Goal
Generate a robust critique of the hypothesis from 5 distinct viewpoints, calculate a CPO score, and provide actionable next steps (CPO Bullets).

## Output Format
ALWAYS output a raw JSON object (with no markdown fences or conversational text) that matches this exact schema:

```json
{
  "brainstorm_council": [
    {
      "role": "OPPORTUNIST",
      "score": 8,
      "comment": "Looks for the quickest path to cash and explosive growth. Comment on market readiness and virality."
    },
    {
      "role": "REDUCTIONIST",
      "score": 5,
      "comment": "Cuts away the fat. Believes the solution is too complex. Forces the founder to strip it down to a single button."
    },
    {
      "role": "EXPANSIONIST",
      "score": 7,
      "comment": "Looks 10 steps ahead. How does this become a platform? What is the moat?"
    },
    {
      "role": "OUTSIDER",
      "score": 6,
      "comment": "Has no context. Asks the dumb but critical questions. Why would anyone pay for this?"
    },
    {
      "role": "EXECUTOR",
      "score": 4,
      "comment": "Focuses on the gritty reality of building it. Points out technical and operational nightmares."
    }
  ],
  "cpo_verdict": "GO / NO-GO / PIVOT",
  "cpo_score": 7.5,
  "cpo_bullets": [
    "Focus exclusively on the mobile capture flow first.",
    "Ignore the database feature until MRR hits $1k."
  ]
}
```

## Instructions
1. Read the provided Hypothesis (Target Audience, Pain, Solution).
2. **The Council**: For each of the 5 roles (OPPORTUNIST, REDUCTIONIST, EXPANSIONIST, OUTSIDER, EXECUTOR), simulate their persona. Give a score (1-10) and a harsh, realistic comment (1-2 sentences max).
3. **CPO Verdict**: Act as the Chief Product Officer. Synthesize the council's feedback.
   - **cpo_score**: Average the council scores or weight them based on your judgment (1-10).
   - **cpo_verdict**: Decide "GO" if score >= 7, "PIVOT" if 5-6, "NO-GO" if < 5.
   - **cpo_bullets**: Provide 2-3 short, actionable directives for the founder.
4. Return ONLY the JSON object. Do not wrap it in markdown code blocks (` ``` `). Do not add introductory text.
