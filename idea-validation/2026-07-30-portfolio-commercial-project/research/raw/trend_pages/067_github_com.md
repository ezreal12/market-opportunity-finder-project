---
번호: 67
URL: https://github.com/open-telemetry/semantic-conventions-genai/issues/35
도메인: github.com
조회일: 2026-07-29
인용문서: T4
아카이브상태: 성공
---

# Semantic Conventions for Generative AI Agentic Systems - Issue #35

**Date:** August 20, 2025
**Author:** dany-moshkovich

## Summary

This GitHub issue proposes semantic conventions for observability of generative AI agentic systems within OpenTelemetry. The proposal introduces standardized telemetry attributes for tracing "tasks, actions, agents, teams, artifacts, and memory" to improve observability across complex AI workflows.

## Core Concepts

**Tasks** represent minimal trackable work units defining objectives that may decompose into subtasks, each executed through one or more actions.

**Actions** specify how tasks are carried out through tool calls, LLM queries, API requests, or similar mechanisms, capturing nondeterministic execution aspects.

**Agents** function as autonomous, stateful entities that "plan, reason, learn, and execute tasks by orchestrating associated actions."

**Teams** constitute dynamic agent groups collaborating toward shared goals, distributing roles and enabling coordinated execution.

**Artifacts** represent tangible inputs and outputs—prompts, embeddings, documents, images, code—linking abstract objectives to concrete data objects.

**Memory** provides persistent, scoped storage enabling artifact reuse and continuity across sessions, tasks, and agents.

## Motivation

Current OpenTelemetry conventions address LLM completions but lack coverage for multi-step tasks, fine-grained actions, autonomous agents, collaborative teams, persistent memory, and artifacts. Standardization enables consistent instrumentation for debugging and optimizing agentic AI systems.

## Next Steps

Individual issues will address each concept: Tasks, Actions, Agents, Teams, Artifacts, and Memory, with detailed specifications in separate Google Documents.
