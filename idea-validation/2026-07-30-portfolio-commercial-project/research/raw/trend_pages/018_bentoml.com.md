---
번호: 18
URL: https://bentoml.com/llm/inference-optimization/prefill-decode-disaggregation
도메인: bentoml.com
조회일: 2026-07-29
인용문서: T1
아카이브상태: 성공
---

**참고: 원본 URL이 301 리다이렉트되어 실제로는 https://handbook.modular.com/inference-optimization/prefill-decode-disaggregation 에서 콘텐츠를 가져옴 (bentoml.com의 LLM Inference Handbook이 modular.com으로 이전된 것으로 추정).**

# LLM Inference Handbook - Prefill-Decode Disaggregation

**Title:** Prefill-decode disaggregation
**Publication Date/Author:** 페이지 내 명시 없음

## Content Extraction

### Main Definition
Prefill-decode (PD) disaggregation represents a serving architecture that operates "the two main phases of LLM inference, prefill and decode, on separate hardware resources."

### Core Problems with Colocation
The document identifies that when prefill and decode run together, they create scheduling conflicts. Since prefill is compute-intensive and decode is memory-bandwidth dependent, running them concurrently means "only one phase can run at a time," causing increased Inter-Token Latency (ITL) and Time-To-First-Token (TTFT) delays.

### Key Benefits of Disaggregation
- Independent scaling of resources based on workload characteristics
- Parallel execution preventing interference between phases
- Improved tail latency by eliminating single long prefills from blocking decode requests

### Important Limitations
The document emphasizes that disaggregation "isn't always a silver bullet." Performance can degrade 20-30% for smaller workloads, and KV cache transfer costs between workers may outweigh performance gains unless infrastructure supports "fast, low-latency communication protocols."

### Cross-Cluster Implementation
The content describes distributed disaggregation across datacenters, highlighting the "Prefill-as-a-Service" approach that selectively routes only long, uncached requests to remote prefill clusters while keeping shorter requests local.
