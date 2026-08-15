# Flowchart Node & Schema Reference

When generating an interactive flowchart for any skill or multi-stage pipeline, map each step in the skill's execution logic to one of the following structured node types.

---

## 1. Node Types & Semantic Meaning

| Node Type | Shape | Recommended Color | Purpose & Usage |
| :--- | :--- | :--- | :--- |
| `trigger` | Rounded Box | `#00f0ff` (Cyan) | Input trigger, user prompt, slash command, webhook, or cron timer. |
| `process` | Rounded Box | `#38bdf8` (Sky Blue) | Deterministic operation, script execution, file parsing, formatting. |
| `subagent` | Rounded Box | `#a855f7` (Purple) | Delegation to specialized subagent (`invoke_subagent`), deep thinking node. |
| `decision` | Diamond | `#f59e0b` (Amber) | Conditional branching, approval gate, validation check, routing rule. |
| `verification` | Rounded Box | `#10b981` (Emerald) | Automated test run, assertion check, lint validation, schema verification. |
| `artifact` | Rounded Box | `#06b6d4` (Teal) | Creation of output file, report, PR, commit, `walkthrough.md`, `SKILL.md`. |
| `error_catch` | Rounded Box | `#f43f5e` (Rose) | Fallback handler, rollback, human clarification prompt, exception fix. |

---

## 2. Node JSON Object Schema

```json
{
  "id": "unique_string_id",
  "step": 1,
  "type": "trigger | process | subagent | decision | verification | artifact | error_catch",
  "title": "Short Descriptive Title (max 25 chars)",
  "subtitle": "Role or Category (e.g., AST Guard, Orchestrator)",
  "desc": "Detailed explanation of what occurs in this step, why it matters, and how it executes.",
  "action": "Exact command or tool invoked, e.g. view_file() or git commit",
  "output": "Resulting file or memory state, e.g. analysis.json",
  "condition": "Optional for decisions: 'If pass -> Step 4 | If fail -> Step 2 retry'",
  "x": 100,
  "y": 450,
  "w": 180,
  "h": 90,
  "color": "#00f0ff"
}
```

---

## 3. Edge Connector Schema

```json
{
  "from": "source_node_id",
  "to": "target_node_id",
  "label": "Optional condition text on edge",
  "type": "default | success | failure",
  "curved": false
}
```

- `curved: true` is used for loop-backs (returning from error or retry steps to earlier pipeline stages).
- `type: "success"` renders green connection line; `type: "failure"` renders red/amber connection line.

---

## 4. 16:9 Canvas Coordinate Grid Best Practices

The 16:9 canvas uses a native SVG `viewBox="0 0 1750 900"`.

- **Horizontal Pipeline Flow (Left to Right):**
  - Columns start at `x: 100` and advance by `+280px` to `+320px` per stage.
  - Baseline vertical center is `y: 450` (or `y: 400` to `y: 500`).
  - Top branches (e.g. Success / Deep Path): `y: 280` - `320`.
  - Bottom branches (e.g. Failure / Auto-Fix Loop): `y: 580` - `640`.
- **Node Dimensions:**
  - Standard card: `w: 180` to `210`, `h: 85` to `95`.
  - Decision diamond: `w: 160` to `180`, `h: 90` to `100`.
- **Spacing:**
  - Keep at least `80px` between node boxes horizontally for clear edge labels.
  - Keep at least `60px` between parallel vertical branch lanes.
