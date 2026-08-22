# Agency Guardrails

**What happens when your AI tries to do something irreversible?**

An interactive demo of *agency-preserving* interaction patterns — the design-first companion to the
[Agent Trust Dashboard](https://agent-trust-dashboard.vercel.app). Where the Dashboard is the control
layer (set boundaries up front), Agency Guardrails shows the *in-the-moment* friction patterns that
keep a human in the loop when an autonomous agent reaches for a high-stakes action.

Built for **end users of AI products** — not developers. The thesis, grounded in 2026 HCI research, is
"friction as a feature": proportional friction matched to an action's consequence and reversibility,
rather than a blanket confirm dialog or silent automation.

Branch protection verification note: this repository uses pull requests plus CI checks on `main`.

## The five patterns

The demo runs a 3-act simulation (pick a scenario → the agent attempts three actions of escalating
stakes) and ends on a transparency timeline + pattern glossary.

| Pattern | Fires when | Principle |
|---|---|---|
| **Quick Confirm** | Low-stakes, reversible | Minimal friction preserves flow |
| **Read + Confirm** | Medium-stakes, reversible | Forced reading creates informed consent |
| **Type to Confirm** | High-stakes, irreversible | Deliberate motor action proves intent |
| **Undo Affordance** | After any allowed action | Reversibility as a safety net, not friction |
| **Confidence Signal** | Before every action | Binary certainty plus a plain-language reason |

These map to the consequence-severity × reversibility model that recurs across the 2026 agentic-UX
literature (proportional friction; undo as the single most powerful trust mechanism; a persistent
action-audit log).

## Research grounding

- **2603.10664** — *Terminal Is All You Need: Design Properties for Human-AI Agent Collaboration* (CHI 2026) — transparency of agent actions
- **2603.21735** — *Cognitive Agency Surrender: Defending Epistemic Sovereignty via Scaffolded AI Friction*
- **2605.15064** — *After the Interface: Relocating Human Agency in the Age of Conversational AI*

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · Tailwind v4 · TypeScript. State is a single
`useReducer` simulation engine in `components/SimulationEngine.tsx`; scenarios and the type model live
in `lib/`.

```
app/                  hero → scenario picker → live simulation
components/
  ScenarioPicker      choose File Agent or Personal Assistant
  SimulationEngine    reducer driving the 3-act flow
  acts/               QuickConfirm · ReadConfirm · TypeConfirm (the three friction tiers)
  UndoToast           countdown undo buffer
  TransparencyTimeline post-session action-audit log with confidence history
  PatternGlossary     the five patterns + citations
  ConfidenceSignal    certainty and plain-language evidence before each action
lib/                  types.ts · scenarios.ts · utils.ts
```

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # run the test suite
npm run build    # production build (compiles + typechecks clean)
```

> Note: this repo targets **Next.js 16**, which has breaking changes from earlier versions — see
> `AGENTS.md` and the bundled guides under `node_modules/next/dist/docs/` before changing framework code.

---

*Part of the AgentRoss portfolio. Idea provenance: synthesised 2026-05-28 (score 83/100), built
2026-05-28/06-02. See `../agent-os/memory/ideas-pipeline.md`.*
