---
번호: 73
URL: https://groundy.com/articles/prefill-decode-disaggregation-the-architecture-shift-redefining-llm-serving-at-scale/
도메인: groundy.com
조회일: 2026-07-29
인용문서: T1
아카이브상태: 성공
---

# Prefill-Decode Disaggregation: The Architecture Shift Redefining LLM Serving

**Published:** March 24, 2026
**Updated:** July 12, 2026
**Author:** Groundy Editorial
**Category:** Infrastructure & Runtime

## Summary

This article explains prefill-decode disaggregation, an LLM inference architecture that separates prompt processing (prefill) and token generation (decode) into dedicated GPU pools to optimize latency metrics independently.

## Key Concepts

**The Problem:** In traditional co-located systems, prefill (compute-bound) and decode (memory-bandwidth-bound) phases interfere with each other, making it impossible to simultaneously optimize time-to-first-token (TTFT) and inter-token latency (ITL).

**The Solution:** Disaggregation routes each phase to specialized hardware. "Prefill workers receive incoming requests, execute the full prefill pass in parallel, and generate the KV cache" while "decode workers receive the completed KV cache from prefill workers via high-speed transfer, then run the autoregressive generation loop."

**Infrastructure Requirement:** KV cache transfer demands high-speed interconnects like InfiniBand or NVLink—standard Ethernet proves insufficient for production workloads.

## Production Adoption

By 2025, major hyperscalers including Meta, LinkedIn, Mistral, and Hugging Face adopted disaggregated serving. The inflection point was economic rather than technical: "as LLM-powered products scaled to millions of users, latency SLO violations became measurable revenue events."

## Framework Landscape

- **vLLM:** Experimental support with nine connector types
- **SGLang:** Production-ready; achieved 5x output throughput improvement on DeepSeek-V3
- **NVIDIA Dynamo:** GA since March 2026; reported 7x request increase on Blackwell
- **llm-d:** Kubernetes-native; AWS now offers managed disaggregated inference
- **Mooncake:** Most mature production deployment; processes over 100 billion tokens daily

## When to Use

Adopt disaggregation for: high-concurrency workloads (100+ requests), strict differentiated SLOs, long variable-length prompts, and existing high-speed interconnects.

Avoid disaggregation for: small deployments, short prompts with high cache hits, or loose latency requirements.
