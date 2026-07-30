---
번호: 160
URL: https://www.jeremydaly.com/context-engineering-for-commercial-agent-systems/
도메인: www.jeremydaly.com
조회일: 2026-07-29
인용문서: T2
아카이브상태: 성공
---

# Context Engineering for Commercial Agent Systems

**Author:** Jeremy Daly  
**Published:** February 22, 2026

## Summary

This comprehensive guide addresses how commercial, multi-tenant agent systems must engineer context to ensure isolation, predictability, and correctness at scale. Rather than theoretical abstraction, it synthesizes lessons from production systems including Claude Code, Cursor, and AWS AgentCore.

### Core Thesis

The document argues that "models are commoditized. Context is not." Success depends on disciplined context infrastructure—not model selection—across dimensions like tenant isolation, deterministic replay, and economic predictability.

### Key Architectural Principles

**Memory Classification:** Memory requires both scope (security boundary) and type (semantic role). The guide defines four scopes—global, tenant, user, and session—and five types: policy, preference, fact, episodic, and trace.

**Truth vs. Acceleration:** Systems must separate canonical stores (authoritative, immutable event logs and structured memory) from derived stores (rebuildable projections like vector indexes). Treating acceleration layers as truth causes drift and integrity failures.

**Context Engine Loop:** A disciplined ten-step process replaces ad-hoc context handling: ingestion, planning, retrieval, assembly, semantic stabilization, garbage collection, inference, promotion gating, trace emission, and lifecycle management.

**Multi-Agent Isolation:** Subagents receive explicitly scoped input—not parent context wholesale—and their outputs are treated as promotion events requiring validation before entering durable memory.

**Promotion Discipline:** The transition from session to durable memory is "the most dangerous operation." Global scope is write-locked; tenant writes require verification; policies are never promotable.

**Asynchronous Hardening:** Inference writes minimal canonical records immediately; enrichment (embeddings, deduplication, verification) occurs off-critical-path, preventing failures from blocking correctness.

**Privacy as Routing:** Privacy guarantees require structural data-plane separation—separate storage paths, encryption domains, and retention policies—not conditional flags checked after writes occur.

### Observable Ecosystem Convergence

The guide documents production patterns across multiple platforms implementing similar constraints independently: Cursor's file-based memory scoping, Claude Code's subagent isolation, Amazon Bedrock AgentCore's lifecycle states, and Letta's typed memory blocks all reflect convergent architectural choices driven by identical production pressures.
