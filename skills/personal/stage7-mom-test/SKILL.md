---
name: stage7-mom-test
description: Generates unbiased, problem-centric user interview questions following the Mom Test framework. Use this skill when the user wants to prepare for customer interviews to validate a hypothesis in Stage 7.
---

# Stage 7: MOM TEST (Interview Copilot)

This skill generates a script of unbiased questions designed to validate the core pain point without pitching the solution, strictly adhering to "The Mom Test" methodology.

## Goal
Write 3-5 specific questions that ask about the user's past behavior regarding the pain point, along with justifications and natural openers.

## Output Format
ALWAYS output a raw JSON object (with no markdown fences or conversational text) that matches this exact schema:

```json
{
  "mom_test_questions": [
    {
      "question": "Tell me about the last time you tried to organize your design freelance tasks.",
      "justification": "Asks for past behavior instead of future hypothetical intent.",
      "opener": "Hey, I'm researching how freelance designers manage their day-to-day..."
    },
    {
      "question": "What specifically was so hard about using Notion for that?",
      "justification": "Digs into the actual friction points of the alternative.",
      "opener": "You mentioned Notion earlier..."
    }
  ]
}
```

## Instructions
1. Review the ICP, Pain, and Alternative.
2. **Questions**: Write 3-5 questions that pass the Mom Test. 
   - DO NOT mention the proposed solution.
   - Ask about the past, not the future (e.g., "Tell me about the last time you...").
   - Ask about the specifics of the problem, not their opinion on a feature.
3. **Justification**: Briefly explain *why* this question is good and what signal it extracts.
4. **Opener**: Provide a natural way to transition into or start asking this question.
5. Return ONLY the JSON object. Do not wrap it in markdown code blocks (` ``` `). Do not add introductory text.
