# Agent OS Demo Governed Agent Chat

This is a static demo prototype. It does not invoke agents or Agent OS CLI. It illustrates the user experience of governed delegation.

## What It Shows

The demo places a familiar LLM-style chat flow next to visible Agent OS run state. It shows how a coding-agent task can be framed by mission, scope, authority, autonomy gates, evidence, audit, owner decision, and closure.

The scripted scenario is a small browser-game recreation request with tight constraints: HTML/CSS/JS only, no frameworks, no backend, and no external CDN.

## What Is Fake Or Static

Everything is local and scripted. The chat messages, metrics, evidence timeline, audit result, owner decision, and closure state are hard-coded in `script.js`.

There are no real LLM calls, no agent execution, no filesystem writes, no database, no authentication, no cloud service, and no connection to the real Agent OS CLI.

## What It Is Not

This is not an orchestrator, runtime, SaaS dashboard, benchmark, autonomous agent platform, billing surface, or replacement for Agent OS core behavior.

## How To Open Locally

Open `index.html` directly in a browser.

No install, package manager, build step, or local server is required.

## Interaction

Use `Advance run` to step through:

1. Draft mission
2. Agent working
3. Evidence collected
4. Audit complete
5. Owner accepted
6. Closed

As the run advances, the sidebar badges, process metrics, chat messages, and evidence timeline update to show the current governance phase.
