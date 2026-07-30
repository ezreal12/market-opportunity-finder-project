---
번호: 169
URL: https://www.marktechpost.com/2025/10/28/liquid-ai-releases-lfm2-colbert-350m-a-new-small-model-that-brings-late-interaction-retrieval-to-multilingual-and-cross-lingual-rag/
도메인: www.marktechpost.com
조회일: 2026-07-29
인용문서: T3
아카이브상태: 성공
---

# Liquid AI Releases LFM2-ColBERT-350M: A New Small Model that brings Late Interaction Retrieval to Multilingual and Cross-Lingual RAG

**Author:** Asif Razzaq

**Publication Date:** October 28, 2025

**Website:** MarkTechPost

---

## Main Content Summary

Liquid AI introduced LFM2-ColBERT-350M, a compact retrieval model designed for multilingual and cross-lingual search applications. The model features "inference speed on par with models that are 2.3 times smaller" while delivering multilingual capabilities.

**Technical Specifications:**
- 350 million parameters with 25 layers (18 convolution, 6 attention, 1 dense)
- 32k token context length with 128-dimensional output
- Supports 8 languages: English, Arabic, Chinese, French, German, Japanese, Korean, and Spanish
- Uses MaxSim similarity function with BF16 training precision
- Licensed under LFM Open License v1.0

**Key Innovation:**
Late interaction technology enables token-level scoring between separately encoded queries and documents, allowing documents to be indexed once while supporting queries across multiple languages.

**Performance:**
Testing on an extended NanoBEIR benchmark demonstrates superior multilingual performance compared to GTE-ModernColBERT-v1, with particularly strong results in German, Arabic, Korean, and Japanese.
