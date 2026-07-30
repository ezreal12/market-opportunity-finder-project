---
번호: 185
URL: https://www.spheron.network/blog/nvfp4-vs-mxfp4-gpu-cloud-4bit-quantization-guide/
도메인: www.spheron.network
조회일: 2026-07-29
인용문서: T1
아카이브상태: 성공
---

# NVFP4 vs MXFP4: 4-Bit Quantization Format Decision Guide for LLM Inference (2026)

**Publication Date:** June 13, 2026
**Author:** Not specified in document

## Overview
The document compares two 4-bit quantization formats for LLM inference on Blackwell GPUs. Both use E2M1 encoding for weights but differ fundamentally in "block size and scale precision."

## Key Technical Differences

**Format Specifications:**
- **NVFP4:** 16-element blocks with FP8 (E4M3) scale; 0.5 bits overhead per weight
- **MXFP4:** 32-element blocks with E8M0 scale; 0.25 bits overhead per weight

The smaller NVFP4 blocks better capture local weight distribution shapes, particularly in handling outlier values that appear frequently in transformer matrices.

## Accuracy Comparison

Three factors influence quality differences:

1. **Block size** — Smaller blocks reduce outlier impact on neighboring values
2. **Scale precision** — FP8 mantissa resolution outperforms pure-exponent E8M0 at typical weight ranges
3. **Calibration interaction** — MR-GPTQ calibration "closes most of the gap" between formats by distributing outliers through Hadamard rotation

MXFP4 with MR-GPTQ approaches NVFP4 quality for most tasks, though NVFP4 maintains advantages on complex reasoning and math workloads.

## Hardware Support

| Hardware | NVFP4 | MXFP4 |
|----------|-------|-------|
| NVIDIA Blackwell (B200, B300, RTX 5090, RTX PRO 6000) | Yes | Yes |
| AMD MI355X | No | Yes |
| Pre-Blackwell NVIDIA (H100, H200, A100) | No | No |

Both formats execute through identical FP4 tensor cores on Blackwell hardware, making throughput equivalent.

## Framework Support

**TensorRT-LLM** (v0.17+), **vLLM**, **SGLang**, and **nvidia-modelopt** all support both formats. MoE models in vLLM require the `VLLM_USE_FLASHINFER_MOE_FP4=1` environment variable for NVFP4.

## Cost and Throughput

For Llama 70B-class models on B200: approximately 12,841 tokens/second, yielding roughly $0.159 per million tokens (on-demand pricing as of June 2026). Both formats reach identical throughput on equivalent hardware.

## Deployment Decision Matrix

**Choose NVFP4 when:**
- Targeting NVIDIA Blackwell exclusively
- Maximizing output quality matters most
- Pre-quantized checkpoints available under `nvidia/` namespace
- Using MoE models with vLLM

**Choose MXFP4 when:**
- Cross-platform compatibility needed (NVIDIA + AMD)
- Deploying to AMD MI355X hardware
- Organizational standardization on OCP format

## Deployment Workflow

The guide outlines five steps:
1. Provision Blackwell GPU via Spheron
2. Search for pre-quantized NVFP4 checkpoints on Hugging Face
3. Use nvidia-modelopt for custom quantization if needed
4. Deploy via vLLM with appropriate flags
5. Validate against baseline using lm-evaluation-harness (targeting <1.5% MMLU degradation)

## Critical Caveat

The document explicitly warns: "Do not rely on invented specific figures from any source, including this post, for production quality decisions. Run your own evaluation on your model and task before committing to a format."

For reasoning-intensive tasks, neither 4-bit format guarantees adequate quality; FP8 may be necessary.
