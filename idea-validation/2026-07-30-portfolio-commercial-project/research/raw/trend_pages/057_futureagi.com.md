---
번호: 57
URL: https://futureagi.com/blog/llm-eval-golden-set-design-2026/
도메인: futureagi.com
조회일: 2026-07-29
인용문서: T4
아카이브상태: 성공
---

# LLM Eval Golden Set Design: A 2026 Engineering Guide

**Published:** May 16, 2026
**Author:** NVJK Kartik (Data Scientist)
**Reading Time:** 12 min

## Core Framework

The guide establishes a four-bucket portfolio system for golden sets used in CI evaluation gates:

- **Bucket One (60%):** Stratified production samples organized by intent, persona, and retrieval shape
- **Bucket Two (15%):** Adversarial coverage from jailbreak corpora, Scanner harvests, and synthetic generation
- **Bucket Three (15%):** Hand-written edge cases by domain experts covering rare and regulated scenarios
- **Bucket Four (10%):** Failure replays from Error Feed clusters and past incidents

The author argues that "a golden set is not 'examples you labeled'" but rather a structured fixture that proves something meaningful about production behavior.

## Key Technical Concepts

**Stratification:** Cases must be sampled across three axes—intent type, user persona, and retrieval context shape—to reflect actual production distribution accurately.

**Cohen's Kappa Calibration:** Multi-annotator agreement must exceed 0.7 per rubric before scaling. The guidance emphasizes that "below a Cohen's kappa of 0.7, the labels are noise."

**Sizing Guidance:** Floor recommendation is 300 total cases per route (180 production, 45 adversarial, 45 edge cases, 30 replays). Beyond 1,000 cases per route, sampling becomes more cost-effective than raw size increases.

## Operational Discipline

**Versioning:** Sets require monthly drift refreshes, quarterly adversarial sweeps, and annual re-baselining with version control and differential tracking.

**Provenance Tracking:** Every case must document annotator identity, timestamp, guidance version, source trace, bucket assignment, and outcome anchoring where available.

**Per-Bucket Dashboards:** Aggregate scoring masks regressions; each bucket requires separate CI gate thresholds and dashboard panels.

## Implementation

The guide provides code examples using the ai-evaluation SDK's `Evaluator.evaluate` method, demonstrating how to structure TestCase objects with metadata for stratification and bucket filtering.

**Anti-patterns identified:**
- Synthetic-only datasets without production grounding
- Single annotator labeling
- Bucket conflation in dashboards
- Unevenly refreshed sets
- Missing provenance documentation
- Unaddressed class imbalance

## Platform Integration

Future AGI's three supporting surfaces are: the ai-evaluation SDK (60+ rubric templates, 8 sub-10ms Scanners), traceAI (production trace sampling), and the Future AGI Platform (multi-rubric orchestration, AutoEval generation, Error Feed clustering).

---
*비고: WebFetch 도구(소형 모델 처리)를 통해 추출된 내용으로, 원문 그대로의 전체 텍스트가 아닌 상세 요약에 가까울 수 있음.*
