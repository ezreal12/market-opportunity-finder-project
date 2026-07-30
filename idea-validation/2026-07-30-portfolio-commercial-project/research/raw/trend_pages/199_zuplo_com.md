---
번호: 199
URL: https://zuplo.com/blog/agent-protocol-stack-mcp-a2a-acp-2026
도메인: zuplo.com
조회일: 2026-07-29
인용문서: T2
아카이브상태: 성공
---

# MCP, A2A, and Where ACP Went

**Author:** Martyn Davies
**Date:** July 3, 2026
**Read Time:** 10 min

## Summary

The article explains the current state of agent protocols in 2026.

**Two Core Protocols:**
- MCP (Model Context Protocol) connects agents to tools like databases and APIs
- A2A (Agent2Agent) enables communication between autonomous agents

**What Happened to ACP:**
The Agent Communication Protocol, which emerged from IBM Research in 2025, overlapped significantly with A2A. Rather than compete, "ACP was joining A2A under the Linux Foundation umbrella" in August 2025, with the ACP team contributing directly to the unified standard.

**Discovery and Authentication:**
Agents publish capabilities through an AgentCard served at `/.well-known/agent-card.json`. This document describes the agent's abilities, supported features, and authentication requirements. A2A uses existing OAuth 2.0 patterns rather than inventing new schemes.

**Security Considerations:**
The landscape includes tool poisoning, prompt injection, excessive agency, and confused-deputy attacks. OWASP now maintains dedicated threat lists for agentic systems, emphasizing that "model-side guardrails help, but they are probabilistic and never catch everything."

**Gateway Architecture:**
A single gateway can govern both protocols. MCP gateways issue and bind tokens, while A2A gateways validate credentials agents already carry, making A2A governance identical to standard API security practices.
