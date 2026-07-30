---
번호: 84
URL: https://langfuse.com/resources/engineering/golden-dataset-evaluation
도메인: langfuse.com
조회일: 2026-07-29
인용문서: T4
아카이브상태: 성공
---

# Golden Dataset Evaluation: Build and Maintain LLM Test Sets

## Key Content Summary

**Main Topic:** Building and maintaining golden datasets—curated collections of test cases for LLM applications with reviewed reference outputs or explicit pass criteria.

**Core Definition:** A golden dataset comprises trusted test cases where domain experts have confirmed expected outputs, enabling measurable comparison rather than informal spot-checking.

## Essential Components

**Three Critical Properties:**
1. **Scope:** One dataset per component/behavior (retrieval, routing, summarization)
2. **Size:** Matched to purpose—10 items for single issues, 100-1000 for full regression testing
3. **Coverage:** Focus on documented failure modes rather than exclusively happy-path scenarios

**Recommended Sizes by Purpose:**
- Exploring single issues: ~10 items
- Testing model capability boundaries: ~10 complex examples
- CI checks on larger changes: 100-1000 items
- Guardrail testing: Large and growing

## Building Methodology

**Primary Sources (in order of preference):**
1. Production traces with expert review
2. CSV imports of existing test cases
3. Synthetic generation for coverage gaps

**Technical Implementation:**
- Dataset items can include media attachments (images, audio, documents)
- JSON Schema validation enforces structural consistency
- Automatic versioning tracks all modifications by timestamp

## Maintenance Framework

**Active Practices:**
- Route production failures into datasets immediately
- Deduplicate near-identical items to prevent overweighting
- Archive obsolete items rather than deleting them
- Conduct quarterly reviews of aging items

**Version Management:** Experiments record which dataset version they tested against, enabling reproducible comparisons across time periods.

## Prompt Comparison Workflow

Evaluation methodology involves running separate experiments per prompt version against pinned dataset versions, then comparing output deltas across identical test items to identify regressions or improvements.

**Key Principle:** "Two reading disciplines keep the deltas honest: verify that the evaluator's verdict matches actual output quality on a few spot-checked rows before trusting an aggregate, and treat a small aggregate delta composed of large offsetting item-level swings as a behavior change worth reading, not a wash."
