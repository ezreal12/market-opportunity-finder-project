---
번호: 39
URL: https://denser.ai/blog/hybrid-search-for-rag/
도메인: denser.ai
조회일: 2026-07-29
인용문서: T3
아카이브상태: 성공
---

# Hybrid Search for RAG: Combining BM25 and Dense Vector Search (2026 Guide)

**Author:** Z. Huang
**Published:** Jun 17, 2026
**Updated:** Jun 17, 2026
**Reading Time:** 40 min

---

## Summary

This comprehensive guide explains hybrid search architecture for retrieval-augmented generation systems. The core thesis is that combining sparse keyword retrieval (BM25) with dense vector search produces superior results compared to either method alone.

### Key Performance Data

The WANDS e-commerce benchmark demonstrates meaningful improvements:
- BM25 alone: 0.6983 NDCG
- Dense vector only: 0.6953 NDCG
- Hybrid with RRF: 0.7068 NDCG
- "Hybrid + field boosting reaches 0.7497 NDCG—a 7.4% lift"

Financial document testing showed even larger gains. "Hybrid + Cohere Rerank achieved 0.816 Recall@5 versus 0.587 for dense-only"—representing substantial retrieval improvement.

### Technical Foundation

**BM25** excels at exact matching (product codes, identifiers) but lacks semantic understanding. **Dense vector search** captures conceptual meaning but misses rare terms embeddings haven't encountered.

The solution combines both through a three-stage pipeline:
1. Dual retrieval (parallel BM25 + dense searches)
2. Reciprocal Rank Fusion (RRF) combining results
3. Cross-encoder reranking for final precision

### RRF Algorithm

"RRF requires no tuning, and the different relevance indicators do not have to be related" to work effectively. The formula scores documents by summing reciprocals of rank positions across retrieval methods, using a constant k=60 by default.

### Implementation Notes

Major platforms support hybrid search differently—Qdrant offers native server-side RRF, Pinecone uses alpha-weighting, and Elasticsearch provides RRF on Enterprise plans. Open-source options like Denser Retriever combine both approaches with machine learning reranking.

---
*비고: WebFetch 도구(소형 모델 처리)를 통해 추출된 내용으로, 원문 그대로의 전체 텍스트가 아닌 상세 요약에 가까울 수 있음.*
