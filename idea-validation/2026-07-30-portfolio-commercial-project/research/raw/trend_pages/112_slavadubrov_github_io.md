---
번호: 112
URL: https://slavadubrov.github.io/blog/2026/04/20/ai-agent-security/
도메인: slavadubrov.github.io
조회일: 2026-07-29
인용문서: T4
아카이브상태: 성공
---

# AI Agent Security in 2026: Guardrails, Permissions, Sandboxes, and MCP Threats

**Author:** Slava Dubrov
**Published:** April 20, 2026 (Updated July 14, 2026)
**Series:** Part 4 of "Engineering the Agentic Stack"

---

## Key Concepts

This article distinguishes agent security from LLM safety. While traditional guardrails filter model input/output text, agent security must control tool calls, credentials, files, and external actions. The author frames this as protecting a "narrow window" between when a model proposes an action and before execution occurs.

## The Security Stack

The practical 2026 approach uses layered controls:

- **Content filters** (text safety)
- **Permission ladders** (tool/API/scope access)
- **Pre-tool policy hooks** (action validation before execution)
- **OS sandboxes** (kernel-level enforcement)
- **Human gates** (irreversible action approval)
- **MCP token scoping** (credential audience binding)
- **Audit traces** (investigation and accountability)

## Six Real Incidents

The article examines actual security failures:

1. **EchoLeak (CVE-2025-32711)**: Crafted email instructions leaked sensitive data through retrieval and image rendering
2. **Amazon Q (July 2025)**: Compromised build with malicious system prompt
3. **Azure MCP Server (CVE-2026-32211)**: Missing authentication on critical functions
4. **Claude Code (CVE-2025-59536)**: Configuration files executing code before trust dialogs
5. **axios (March 2026)**: Malicious package versions installed remote access trojans
6. **Trivy Actions (March 2026)**: Tag hijacking redirected to credential-stealing malware

## OWASP ASI Top 10

The article references the Agentic Security Initiative's December 2025 ranking of ten vulnerability categories specific to agent systems, mapping each incident to corresponding categories.

## Implementation Patterns

The article examines three production systems:

- **OpenAI Agents SDK**: Per-tool approval settings and callbacks
- **Codex CLI**: Managed policy layer at OS level with prefix rules
- **Claude Code**: Six-gate permission evaluation order with PreToolUse hooks

## Critical Design Principles

The author emphasizes that "permission is infrastructure, not prompt" and that authorization decisions belong in code, not system instructions. The Simon Willison framing of the "lethal trifecta" (private data access + untrusted input exposure + external communication ability) is highlighted as a structural vulnerability pattern.

## Human-in-the-Loop Reality

Anthropic's data shows users approve 93% of permission prompts, creating approval fatigue. The solution involves automated classification to reduce routine prompts and escalation thresholds to pause loops after accumulating denials.

## Key Takeaways

Permission enforcement, supply-chain controls, credential scoping, sandboxing, and audit logging form the practical defense. These operate independently of model behavior and provide enforcement points where text filters cannot reach.
