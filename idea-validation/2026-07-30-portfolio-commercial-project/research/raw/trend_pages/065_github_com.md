---
번호: 65
URL: https://github.com/ai-boost/awesome-harness-engineering
도메인: github.com
조회일: 2026-07-29
인용문서: T2
아카이브상태: 성공
---

# Awesome Harness Engineering - Repository Summary

## Overview
This GitHub repository is a curated collection of resources, patterns, and templates for building reliable AI agent harnesses. It's maintained by the ai-boost organization and has earned 3.3k stars.

## Key Sections

### Foundations
The repository opens with canonical essays defining harness engineering as a discipline. Foundational pieces include:

- OpenAI's framing describing harness engineering as "the scaffolding that lets Codex and similar agents operate reliably"
- Anthropic's guide on agent architecture covering when to use workflows versus agents
- Martin Fowler's synthesis characterizing harness engineering as three interlocking systems: "context engineering (curating what the agent knows), architectural constraints (deterministic linters and structural tests), and entropy management"

### Design Primitives
The collection organizes practical components by problem domain:

**Agent Loop** - Covers the Thought/Action/Observation cycle structure, with reference implementations and lifecycle hooks

**Planning & Task Decomposition** - Addresses milestone-based planning artifacts and plan-then-execute agent patterns

**Context Delivery & Compaction** - Explores managing finite context windows through compression, caching, and selective information delivery

**Tool Design** - Discusses naming conventions, schema design, and error messages that improve agent reliability

**Skills & MCP** - Documents the Model Context Protocol for standardized tool connectivity and skill frameworks

**Memory & State** - Addresses persistent storage and cross-session context management

**Verification & CI Integration** - Covers evaluation harnesses and deployment gates

**Observability & Tracing** - Discusses monitoring and debugging agent behavior

**Human-in-the-Loop** - Addresses approval flows and human oversight mechanisms

### Notable Practical Tools
The repository references working implementations like:
- LangChain's LangGraph for explicit loop control
- Microsoft's TaskWeaver for plan-execute decomposition
- Anthropic's MCP Inspector for debugging tool integrations

## License & Contribution
The repository is CC0 licensed and welcomes contributions through pull requests, with 113 open PRs indicating active community engagement.
