---
name: stage6-community
description: Maps relevant communities (Reddit, etc.) and generates stealth promotional snippets for grassroots marketing. Use this skill when the user wants to identify target communities and draft initial engagement copy for Stage 6.
---

# Stage 6: COMMUNITY (Map & Stealth Promos)

This skill builds a go-to-market community map by identifying highly relevant subreddits, forums, or Facebook groups, and writes "stealth" promo snippets that sound authentic and not overly salesy.

## Goal
Identify 3-5 specific online communities where the target audience hangs out, and write 3 authentic promotional snippets that provide value while mentioning the product.

## Output Format
ALWAYS output a raw JSON object (with no markdown fences or conversational text) that matches this exact schema:

```json
{
  "community_map": {
    "communities": [
      {
        "name": "r/SaaS",
        "url": "https://reddit.com/r/SaaS",
        "relevance": 9
      },
      {
        "name": "IndieHackers",
        "url": "https://indiehackers.com",
        "relevance": 8
      }
    ],
    "stealth_snippets": [
      "Hey guys, I was struggling with X for months and couldn't find a good alternative to Y. Ended up building this small tool to fix it. Anyone else have this issue?",
      "Just reached $1k MRR with a tiny tool that does Z. The biggest lesson was focusing purely on the core pain of [Audience]."
    ]
  }
}
```

## Instructions
1. Review the ICP, JTBD, and Solution.
2. **Communities**: Find 3-5 highly relevant, specific communities (e.g., subreddits, HackerNews, IndieHackers, specific Facebook groups). Provide the exact name, URL, and a relevance score (1-10).
3. **Stealth Snippets**: Write 3 short, conversational posts. They MUST sound like a real user/founder sharing a story or asking a question, NOT an advertisement. They should spark conversation.
4. Return ONLY the JSON object. Do not wrap it in markdown code blocks (` ``` `). Do not add introductory text.
