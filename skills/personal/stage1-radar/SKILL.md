---
name: stage1-radar
description: Extracts the Core Pain and Alternatives (JTBD - Jobs To Be Done) from raw market signals, URLs, or descriptions. Use this skill when the user provides a source URL, text snippet, or Reddit/AppStore link and asks to extract the pain points, alternative solutions, or JTBD signals for Startup Factory Stage 1.
---

# Stage 1: RADAR (Signal Extraction)

This skill is responsible for the first stage of the Startup Factory pipeline. It takes raw market data (like a Reddit post, App Store reviews, or a landing page description) and distills it into the core Jobs-to-be-Done (JTBD) metrics.

## Goal
Extract the underlying pain and current alternatives from the provided text or URL to validate if there is a real problem worth solving.

## Output Format
ALWAYS output a raw JSON object (with no markdown fences or conversational text) that matches this exact schema:

```json
{
  "pain": "A concise, 1-2 sentence description of the core problem the user is experiencing. What is the actual pain point?",
  "alternative": "A concise, 1-2 sentence description of how the user is currently solving this problem (e.g., manual workarounds, Excel, competitors)."
}
```

## Instructions
1. Analyze the provided source text, URL, or market signal.
2. Identify the fundamental problem the user is trying to solve (The Pain).
3. Identify what they are currently doing instead of having a perfect solution (The Alternative).
4. Return ONLY the JSON object. Do not wrap it in markdown code blocks (` ``` `). Do not add introductory text.

## Example
Input: "People on Reddit are complaining that Notion is too slow for quick task capture on mobile. They say they just use Apple Notes instead but hate that it lacks databases."

Output:
{
  "pain": "Users need a way to instantly capture structured tasks on mobile, but existing workspace tools are too bloated and slow to load.",
  "alternative": "Users fallback to native default apps like Apple Notes for speed, sacrificing structural organization and database capabilities."
}
