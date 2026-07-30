---
번호: 45
URL: https://developers.redhat.com/articles/2026/04/16/performance-improvements-speculative-decoding-vllm-gpt-oss
도메인: developers.redhat.com
조회일: 2026-07-29
인용문서: T1
아카이브상태: 성공
---

# Performance improvements with speculative decoding in vLLM for gpt-oss

**Publication Date:** April 16, 2026

**Author:** Harshith Umesh

**Related Topics:** Artificial intelligence

**Related Products:** Red Hat AI Inference

---

## Main Content Summary

The article demonstrates that speculative decoding using Eagle3 in vLLM significantly improves performance metrics for the gpt-oss-120B model, contrary to conventional wisdom that limits such gains to low-concurrency scenarios.

**Key Findings:**

The author tested speculative decoding across three datasets (ShareGPT conversational data, MLPerf enterprise summarization, and SWE-bench coding tasks) with up to 200 concurrent requests. Results showed "consistent throughput and latency improvements that persist with up to 200 concurrent requests."

**Performance Metrics:**
- ShareGPT dataset: 20.7% output throughput improvement, 20.3% latency reduction
- MLPerf dataset (TP=1): 9.5% throughput gain, 14% latency reduction
- MLPerf dataset (TP=2): 16% throughput improvement
- SWE-bench coding workload: 20.5% throughput increase, 15.9% latency reduction

**Draft Token Optimization:**
Testing revealed that 3 draft tokens provided optimal performance, with 2-draft tokens delivering marginally better latency. Increasing to 4 tokens reduced acceptance rates and throughput.

**Cost Impact:**
"At peak utilization on our H200 instance, speculative decoding reduces the cost per 1M output tokens by 19.4% on the SWE-bench workload."

**Experimental Setup:**
- vLLM v0.13.0
- NVIDIA H200-PCIe GPU
- Tensor parallelism settings: TP=1 and TP=2
- Prefix caching enabled

The findings validate that speculative decoding benefits diverse workloads and tensor-parallelism configurations without compromising output quality.

---
*비고: WebFetch 도구(소형 모델 처리)를 통해 추출된 내용으로, 원문 그대로의 전체 텍스트가 아닌 상세 요약에 가까울 수 있음.*
