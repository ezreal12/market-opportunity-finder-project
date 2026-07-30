---
번호: 144
URL: https://www.digitalapplied.com/blog/gguf-vs-awq-vs-gptq-vs-mlx-llm-quantization-formats-2026
도메인: www.digitalapplied.com
조회일: 2026-07-29
인용문서: T1
아카이브상태: 성공
---

# GGUF vs AWQ vs GPTQ vs MLX: LLM Quant Formats 2026

**Publication Date:** June 28, 2026

**Author:** Digital Applied Team (Senior engineers)

**Read Time:** 14 minutes

---

## Key Content Summary

The article distinguishes between three categories of quantization approaches:

**File Formats (Self-contained):**
- GGUF, EXL2, and MLX bundle weights, tokenizers, and metadata into single portable files tied to specific runtimes.

**Algorithms (Stored as Safetensors):**
- GPTQ and AWQ are quantization procedures whose outputs are standard Hugging Face safetensors shards plus configuration files.

**On-the-fly Quantization:**
- bitsandbytes compresses weights at load time without pre-quantized files, enabling QLoRA fine-tuning.

### Format-Specific Insights

**GGUF:** Runs across CPU, NVIDIA, AMD, and Apple Silicon with partial offload capability. K-quants reportedly match GPTQ-4 quality at equivalent bit-widths. Notably, testing showed Q5_0 quantization marginally outperformed FP16 baseline on aggregate benchmarks.

**GPTQ:** Established GPU standard that quantizes 175B-parameter models in ~4 GPU hours. Largely superseded by AWQ for new releases but maintains extensive legacy library.

**AWQ:** Activation-Aware Weight Quantization reduced INT4 perplexity penalty by approximately 74% (4.57 to 1.17) by protecting top 1% salient weights. Over 6 million downloads on Hugging Face.

**EXL2:** NVIDIA-exclusive format supporting fractional bitrates between 2-8 bits per weight. Reportedly achieves 38 tokens/second on 70B models at 2.55 bpw on single 24GB GPU.

**MLX:** Apple's unified-memory framework achieving up to 546 GB/s bandwidth on M4 Max. Ollama's March 2026 transition to MLX backend improved Qwen prefill from 1,154 to 1,810 tokens/second (vendor-reported).

**bitsandbytes:** Only training-safe format enabling QLoRA fine-tuning of 13B models on 16GB T4 GPUs through frozen NF4 base with trainable LoRA adapters.

### Decision Framework

Hardware selection determines format choice:
- CPU/mixed: GGUF
- NVIDIA production: AWQ (or EXL2 for maximum throughput)
- Apple Silicon: MLX
- Fine-tuning: bitsandbytes NF4

The article emphasizes benchmarking on proprietary workloads before commitment, noting that theoretical results may not translate universally.
