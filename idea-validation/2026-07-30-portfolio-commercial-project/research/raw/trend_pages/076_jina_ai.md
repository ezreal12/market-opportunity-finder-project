---
번호: 76
URL: https://jina.ai/models/jina-reranker-v3/
도메인: jina.ai
조회일: 2026-07-29
인용문서: T3
아카이브상태: 성공
---

# jina-reranker-v3

## Subtitle
Listwise reranker for SOTA multilingual document retrieval

## Release Date
October 1, 2025

## Key Model Specifications
- **Parameters**: 597M
- **Input Token Length**: 131K
- **Output Dimension**: 256
- **Base Model**: Qwen3-0.6B
- **Trained Languages**: 24 languages
- **Supported Languages**: 93 languages
- **License**: CC-BY-NC-4.0

## Overview Description
The model represents "a 0.6B parameter multilingual document reranker introducing a novel last but not late interaction architecture." It differs from previous approaches by performing "causal self-attention between query and documents within the same context window, enabling rich cross-document interactions before extracting contextual embeddings from the last token of each document."

## Performance Metrics
- BEIR performance: 61.94 nDCG-10
- HotpotQA: 78.56
- FEVER: 93.95
- MIRACL multilingual: 66.50 across 18 languages
- Code retrieval (CoIR): 63.28

## Training Methodology
Uses "three-stage progressive training with multi-objective loss combining InfoNCE, dispersive loss (0.45), dual matching loss (0.85), and similarity loss (0.85)." Training leverages "structured prompts with system/user/assistant roles, placing query at both beginning and end for bidirectional attention."

## Associated Publication
AAAI 2026 paper: "jina-reranker-v3: Last but Not Late Interaction for Document Reranking" (October 1, 2025)

## Availability Platforms
- Elastic Inference Service
- Jina API
- AWS SageMaker
- Microsoft Azure
- Google Cloud
- Hugging Face
