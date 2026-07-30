---
번호: 69
URL: https://github.com/sgl-project/sglang/issues/21703
도메인: github.com
조회일: 2026-07-29
인용문서: T1
아카이브상태: 성공
---

# [Roadmap] Prefill-Decode Disaggregation Roadmap (2026 Q2)

**Issue #21703**
**Author:** ShangmingCai
**Date:** March 30, 2026

## Summary

This GitHub issue serves as a roadmap tracker for Prefill-Decode (PD) Disaggregation features planned for Q2 2026 in the SGLang project. The post outlines ongoing developments and experimental features across several categories.

## Key Sections

**Interface Refactoring**
- Query DP rank support from bootstrap server for improved load balancing
- PD decode KV receiver bootstrap refactoring for readability and bug fixes

**Advanced Features**
- Context parallel compatibility enhancements
- GPU staging buffer implementation for heterogeneous TP KV transfers
- Hisparse compatibility for sparse KV cache management
- HiCache prefetching and delta KVCache transfers for agentic scenarios
- Decode-side RadixCache support for prefix reuse
- Optimistic prefill to reduce time-to-first-token
- Speculative decoding with heterogeneous model architectures
- Layerwise KVCache transfer with pipelined RDMA overlap
- Runtime role transitions between prefill and decode
- Prefill PP + MTP support

**Routing Strategy Enhancements**
- Heterogeneous instance support across prefill/decode pools
- Extended role categorization for different context lengths
- Session-based load-balanced routing strategies

**Other Areas**
- EPD performance and architecture enhancements
- New model support (Qwen3.5 with hybrid linear attention)

The roadmap remains open to additional feature requests and contributions.
