---
번호: 33
URL: https://codex.danielvaughan.com/2026/06/04/openai-june-2026-platform-deprecations-evals-agent-builder-prompts-codex-cli-migration/
도메인: codex.danielvaughan.com
조회일: 2026-07-29
인용문서: T4
아카이브상태: 성공
---

# OpenAI's June 2026 Platform Deprecations

**Published:** June 4, 2026 (Updated July 5, 2026)
**Author:** Daniel Vaughan

## Summary

OpenAI announced the deprecation of three platform services on June 3, 2026, all shutting down November 30, 2026:

**1. Reusable Prompts API (`v1/prompts`)**
This service allowed developers to store parameterized prompt templates on OpenAI's servers. OpenAI now advocates embedding prompts directly in codebases for better version control and CI/CD integration.

**2. Evals Platform**
The managed dashboard for defining evaluations, uploading test datasets, and tracking model performance is being discontinued. OpenAI recommends transitioning to either the newer Datasets feature or Promptfoo, describing Promptfoo as "an open-source, vendor-neutral framework."

**3. Agent Builder**
The visual, node-based canvas for composing workflows without coding is consolidating into two approaches: the Agents SDK (code-first orchestration) and ChatGPT Workspace Agents (natural-language creation).

**4. Legacy Image Models**
Three GPT image models (`gpt-image-1-mini`, `gpt-image-1.5`, `chatgpt-image-latest`) retire December 1, 2026, with `gpt-image-2` as their replacement.

## Impact on Codex CLI

Codex CLI users face minimal direct disruption since the CLI emphasizes code-first patterns already aligned with OpenAI's consolidation strategy. The primary concern involves evaluation infrastructure—teams relying on the Evals dashboard must migrate to alternatives before October 31, 2026.

---
*비고: WebFetch 도구(소형 모델 처리)를 통해 추출된 내용으로, 원문 그대로의 전체 텍스트가 아닌 상세 요약에 가까울 수 있음.*
