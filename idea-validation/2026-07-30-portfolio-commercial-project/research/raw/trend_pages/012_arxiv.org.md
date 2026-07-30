---
번호: 12
URL: https://arxiv.org/html/2606.19544v1
도메인: arxiv.org
조회일: 2026-07-29
인용문서: T4
아카이브상태: 성공
---

# Reliability without Validity: A Systematic, Large-Scale Evaluation of LLM-as-a-Judge Models Across Agreement, Consistency, and Bias

**Authors:** Justin D. Norman, Michael U. Rivera, D. Alex Hughes
**Affiliation:** UC Berkeley School of Information, 102 South Hall Drive, Berkeley CA, 94708
**Publication Date:** arXiv:2606.19544v1, June 17, 2026
**License:** CC BY 4.0

## Core Findings

The research evaluates 21 language model judges from nine providers across three benchmarks (MT-Bench, JudgeBench, RewardBench) using three evaluation protocols, generating approximately 541,000 individual judgments across 118 runs.

**Primary Discovery - Kappa Deflation:** "Every judge's exact-match score exceeds its chance-corrected agreement by between 33.8 and 41.2 percentage points" on MT-Bench, regardless of model generation or provider.

**Cross-Benchmark Instability:** Judge rankings shift dramatically between benchmarks. "Judge rankings shift by up to 14 positions across benchmarks," with only two models (Claude Opus 4.6 and Gemini 3.1 Pro) maintaining top-three positions across all three datasets.

**Consistency-Bias Paradox:** Two production judges demonstrate "high test–retest reliability (≥0.95) coexists with severe position bias (>0.10)" simultaneously—Qwen 3 8B and Gemini 2.5 Flash—indicating that reproducibility does not guarantee validity.

**Verbosity Bias Reduction:** All 21 judges registered verbosity bias below 0.011, substantially lower than 2023-era studies reported (20-40% variance).

## Minimum Viable Validation Protocol (MVVP)

The authors recommend five implementation steps before LLM judge deployment:

1. Report Cohen's κ alongside exact-match figures as the headline reliability metric
2. Measure position bias via paired AB+BA evaluations
3. Conduct test-retest reliability over ≥3 independent runs at temperature 0
4. Evaluate on ≥2 benchmarks spanning preference and correctness label distributions
5. Verify position bias remains below 0.10 when test-retest exceeds 0.95

## Limitations Acknowledged

- Evaluation limited to English text-only benchmarks; multilingual and multimodal settings untested
- Five-week evaluation window (March-April 2026); temporal stability not assessed
- Single pairwise comparison template used; rubric sensitivity not explored
- Logprob-based calibration metrics (ECE, Brier Score) unavailable from most providers
- Thinking-model reasoning channels suppressed for comparability
