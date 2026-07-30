---
번호: 50
URL: https://docs.nvidia.com/deeplearning/frameworks/pdf/vLLM-Release-Notes.pdf
도메인: docs.nvidia.com
조회일: 2026-07-29
인용문서: T1
아카이브상태: 성공
---

# vLLM Release Notes (NVIDIA)

**문서 유형:** PDF Release Notes
**작성자/발행:** NVIDIA
**문서 버전/생성일:** RN-11517-001_v26.06, July 2026

비고: 원본은 PDF 바이너리 형식으로 WebFetch(소형 모델)로는 본문 추출이 불가하여, Read 도구로 PDF를 직접 열어 페이지 1-8의 텍스트를 아래에 옮겼습니다(전체 24페이지 중 Chapter 1-4).

---

## Table of Contents
- Chapter 1. vLLM Overview .......... 1
- Chapter 2. Pulling A Container .......... 2
- Chapter 3. Running vLLM .......... 3
- Chapter 4. vLLM Release 26.06 .......... 5
- Chapter 5. vLLM Release 26.05 .......... 7
- Chapter 6. vLLM Release 26.04 .......... 9
- Chapter 7. vLLM Release 26.03 .......... 11
- Chapter 8. vLLM Release 26.02 .......... 13
- Chapter 9. vLLM Release 26.01 .......... 15
- Chapter 10. vLLM Release 25.12 .......... 17
- Chapter 11. vLLM Release 25.11 .......... 19
- Chapter 12. vLLM Release 25.10 .......... 21
- Chapter 13. vLLM Release 25.09 .......... 23

---

## Chapter 1. vLLM Overview

vLLM is a high-throughput and memory-efficient inference and serving engine for Large Language Models (LLMs). It seamlessly integrates with popular models from hubs like Hugging Face and offers a simple Python-based API. At its core is PagedAttention, a novel attention algorithm that manages key-value caches with near-zero memory waste by treating GPU memory like an operating system's virtual memory. This innovation allows for significantly larger batch sizes and provides state-of-the-art serving throughput.

vLLM also implements continuous batching, highly optimized CUDA kernels, and distributed inference through tensor parallelism. Inference requests are processed dynamically in a continuous stream rather than in static batches, which maximizes GPU utilization and dramatically reduces latency for real-world workloads.

For more information about vLLM, including documentation and examples, see: vLLM website

## Chapter 2. Pulling A Container

### About this task
Using the vLLM NGC Container requires the host system to have the following installed:
- Docker Engine
- NVIDIA GPU Drivers
- NVIDIA Container Toolkit

For supported versions, see the Framework Containers Support Matrix and the NVIDIA Container Toolkit Documentation.

*No other installation, compilation, or dependency management is required. It is not necessary to install the NVIDIA CUDA Toolkit*

## Chapter 3. Running vLLM

### Before you begin
To run a container, issue the appropriate command as explained in the Running A Container chapter in the NVIDIA Containers For Deep Learning Frameworks User's Guide and specify the registry, repository, and tags. For more information about using NGC, refer to the NGC Container User Guide.

If you have Docker 19.03 or later, a typical command to launch the container is:
```
docker run --gpus all -it --rm nvcr.io/nvidia/vllm:xx.xx-py3
```

If you have Docker 19.02 or earlier, a typical command to launch the container is:
```
nvidia-docker run -it --rm -v nvcr.io/nvidia/vllm:xx.xx-py3
```

Where: xx.xx is the container version. For example, 25.08.

vLLM can be run by importing it as a Python module:
```python
export VLLM_ATTENTION_BACKEND=FLASHINFER
python3 -c "
from vllm import LLM
from vllm.sampling_params import SamplingParams
llm = LLM(model='TinyLlama/TinyLlama-1.1B-Chat-v0.4', trust_remote_code=True, gpu_memory_utilization=0.70)
sampling_params = SamplingParams(max_tokens=50, temperature=0.0)
prompts = [
  '<s> NVIDIA loves vLLM \U0001F49A',
  '<s> NVIDIA loves',
]
outputs = llm.generate(prompts, sampling_params)
"
```

vLLM can be deployed in a client–server configuration. Start the HTTP inference server inside the container:
```
python3 -m vllm.entrypoints.openai.api_server --model nvidia/Llama-3.1-8B-Instruct-FP8 --trust-remote-code --tensor-parallel-size $num_gpus --quantization fp8 --gpu-memory-utilization 0.90
```

From a client, issue a text-generation request by POST-ing to /generate with a JSON body containing the prompt and sampling parameters:
```
curl -X 'POST' 'http://0.0.0.0:8000/v1/chat/completions' -H 'accept: application/json' -H 'Content-Type: application/json' -d '{
"model": "nvidia/Llama-3.1-8B-Instruct-FP8",
"max_tokens": 1024,
"messages": [{"role":"user", "content": "What is NVIDIA famous for?"}]
}'
```

See `/workspace/README.md` inside the container for information on getting started and customizing your vLLM image.

You might want to pull in data and model descriptions from locations outside the container for use by vLLM. To accomplish this, the easiest method is to mount one or more host directories as Docker bind mounts. For example:
```
docker run --gpus all -it --rm -v local_dir:container_dir nvcr.io/nvidia/vllm:xx.xx-py3
```

## Chapter 4. vLLM Release 26.06

The NVIDIA vLLM Release 26.06 is made up of two container images available on NGC: vLLM.

### Contents of the vLLM container
This container image contains the complete source of the version of vLLM in /opt/vllm. It is pre-built and installed in the default system Python environment (/usr/local/lib/python3.12/dist-packages/vllm) in the container image. Visit vLLM Docs to learn more about vLLM.

The NVIDIA vLLM Container is optimized for use with NVIDIA GPUs, and contains the following software for GPU acceleration
- Please see to the CUDA section for the list of libraries inherited from the CUDA container.
- vLLM: 0.22.1
- flashinfer 0.6.12
- transformers 5.6.0
- flash-attention 2.7.4.post1
- xgrammar 0.2.0
- Torch 2.13

### Driver Requirements
Release 26.06 is based on CUDA 13.3.0. For comprehensive and up-to-date driver compatibility information, please refer to the following documentation:
- NVIDIA CUDA Compatibility Guide - Compatibility information between CUDA versions and driver releases
- CUDA Toolkit Release Notes - Driver version requirements and compatibility matrices
- NVIDIA Drivers Download - Latest NVIDIA drivers

### Key Features and Enhancements
This vLLM release includes the following key features and enhancements.
- Support Nemotron Super V3
- Support Nemotron 3 Nano Omni
- Support DeepSeek V4

### Announcements
- None.

### Known Issues
- `vLLM serve` uses aggressive GPU memory allocation by default (effectively `--gpu-memory-utilization#1.0`). On systems with shared/unified GPU memory (e.g. DGX Spark or Jetson platforms), this can lead out-of-memory errors. If you encounter OOM, start vllm serve with a lower utilization value, for example: `vllm serve <model> --gpu-memory-utilization 0.7`.
- When running Nemotron Nano V3 or Nemotron Super V3 NVFP4 models on Spark it is required to limit the number of sequences to 4:
  - `vllm serve <model> --max-num-seqs 4&`
- Serving gpt-oss-120b on DGX Spark or Jetson platforms will result in an `Out of Memory` error, please use the 26.05 container.

---
**참고:** 전체 24페이지 중 1~8페이지(개요, 컨테이너 실행법, Release 26.06 전체)만 추출함. Chapter 5~13(Release 26.05~25.09)는 이번 작업에서 미포함.
