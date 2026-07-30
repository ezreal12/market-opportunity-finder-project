---
번호: 137
URL: https://www.cockroachlabs.com/blog/agentic-ai-costs-at-scale/
도메인: www.cockroachlabs.com
조회일: 2026-07-29
인용문서: T4
아카이브상태: 성공
---

# Managing Agentic AI Costs at Scale

**Published:** June 10, 2026  
**Author:** Quentin Packard, VP Americas Sales, Cockroach Labs

---

## Summary

This article examines why AI agent deployment costs far exceed initial budgets, using Uber's situation—where their entire annual AI budget depleted by April 2026—as a case study.

### Key Cost Drivers

**1. Re-sent Context Problem**
Research shows re-sent context (repeated transmission of prompts, tool definitions, and state) accounts for "62% of total agent inference bills." Models reprocess information they've already seen across multiple calls within workflows.

**2. Context Rot**
Chroma's research found "every single one" of 18 frontier models degrades in quality as input length increases. Accuracy drops occur at 20-30 conversation turns, well within typical agentic workflows.

**3. RAG Stack Costs**
Embedding API calls represent 3-8% of inference spend; vector database hosting adds 5-12%. Data cleaning and preprocessing consumes 30-50% of total RAG project costs.

**4. Orchestration & Hidden Costs**
Inference represents only ~20% of total cost of ownership. The remaining 80% includes orchestration, monitoring, governance, and uncontrolled retry loops.

### Solutions

**Prompt Caching** delivers the highest return—cache reads cost $0.30 per million tokens versus standard $3.00 rates (90% reduction). However, dynamic elements like timestamps destroy cache performance.

### Infrastructure Insight

Database latency directly multiplies token costs through retry-driven spending. Agents retry when reading inconsistent state, resending full conversation context with each attempt. Consistent, low-latency database performance reduces unnecessary retries.

### Central Message

"The token is not the unit of value. The task outcome is." Organizations must measure productivity improvements and business outcomes rather than consumption metrics to justify AI spending.
