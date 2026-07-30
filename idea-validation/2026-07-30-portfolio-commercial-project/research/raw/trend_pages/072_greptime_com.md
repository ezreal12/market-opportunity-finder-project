---
번호: 72
URL: https://greptime.com/blogs/2026-05-09-opentelemetry-genai-semantic-conventions
도메인: greptime.com
조회일: 2026-07-29
인용문서: T4
아카이브상태: 성공
---

# How OpenTelemetry Traces LLM Calls, Agent Reasoning, and MCP Tools

**Published:** May 21, 2026
**Author:** Dennis Zhuang, Founder and CEO, Greptime
**Category:** Engineering

## Summary

This article examines OpenTelemetry's GenAI Semantic Conventions, which standardize observability for large language model applications across six architectural layers.

## Key Content

**Evolution and Status:**
The GenAI Special Interest Group formed in April 2024 under OpenTelemetry. The specification has progressed through versions 1.37–1.41, with each release adding capabilities. As of v1.41, the conventions remain in Development status with no public timeline for stabilization, though the core concepts have stabilized.

**Six-Layer Architecture:**

1. **Client Spans** – Standardizes model calls with attributes like `gen_ai.provider.name`, `gen_ai.request.model`, token usage, and finish reasons.

2. **Agent & Workflow Spans** – Introduces new span types (`create_agent`, `invoke_agent`, `invoke_workflow`, `execute_tool`) to capture agent reasoning beyond microservice patterns.

3. **MCP Semantic Conventions** – Establishes context propagation across Model Context Protocol boundaries using `mcp.method.name`, `mcp.session.id`, and related attributes.

4. **Events and Content Capture** – Defines opt-in recording of prompts/completions via `gen_ai.client.inference.operation.details` events and `gen_ai.evaluation.result` for quality metrics, with three capture modes (none, span attributes, external storage).

5. **Metrics** – Emphasizes two client histograms: `gen_ai.client.operation.duration` and `gen_ai.client.token.usage`, with recommended bucket boundaries from 1 to 67M tokens.

6. **Provider-Specific Conventions** – Adds provider discriminators (OpenAI, Anthropic, AWS Bedrock, Azure) for unique capabilities like cache tokens and reasoning tokens.

**Practical Integration:**
The OpenAI Python SDK instrumentation is the most mature, requiring minimal setup. Content capture balances privacy and debuggability through configurable modes suitable for different production scenarios.
