---
번호: 49
URL: https://docs.nvidia.com/deeplearning/frameworks/pdf/SGLang-Release-Notes.pdf
도메인: docs.nvidia.com
조회일: 2026-07-29
인용문서: T1
아카이브상태: 성공
---

# SGLang Release Notes (NVIDIA)

**문서 유형:** PDF Release Notes
**작성자/발행:** NVIDIA
**문서 버전/생성일:** RN-08516-001_v26.06, July 2026

비고: 원본은 PDF 바이너리 형식으로 WebFetch(소형 모델)로는 본문 추출이 불가하여, Read 도구로 PDF를 직접 열어 페이지 1-9의 텍스트를 아래에 옮겼습니다(전체 22페이지 중 Chapter 1-5 일부).

---

## Table of Contents
- Chapter 1. SGLang Overview .......... 1
- Chapter 2. Pulling A Container .......... 2
- Chapter 3. Running SGLang .......... 3
- Chapter 4. SGLang Release 26.06 .......... 5
- Chapter 5. SGLang Release 26.05 .......... 7
- Chapter 6. SGLang Release 26.04 .......... 10
- Chapter 7. SGLang Release 26.03 .......... 12
- Chapter 8. SGLang Release 26.02 .......... 14
- Chapter 9. SGLang Release 26.01 .......... 16
- Chapter 10. SGLang Release 25.12 .......... 18
- Chapter 11. SGLang Release 25.11 .......... 20
- Chapter 12. SGLang Release 25.10 .......... 22

---

## Chapter 1. SGLang Overview

SGLang is a high-performance runtime engine and structured generation language for Large Language Models (LLMs). It offers a flexible Python interface and integrates smoothly with models from popular ecosystems like Hugging Face. At its core is RadixAttention, a novel GPU kernel that efficiently manages the KV Cache for complex generation programs involving loops and conditionals. This innovation enables massive parallelization of different program branches, eliminates redundant computation, and delivers state-of-the-art performance for structured prompting tasks.

SGLang also features a simple yet powerful language front-end, allowing developers to mix text generation, control flow, and external tools within a single program. These programs are aggressively optimized by the SGLang compiler and executed by a runtime featuring continuous batching and an efficient, fragmentation-free memory pool. This integrated approach simplifies the development of complex LLM applications and unlocks significant speedups, especially for tasks like multi-turn conversation, in-context learning, and agentic workflows.

For more information about SGLang, including documentation and examples, see: SGLang website

## Chapter 2. Pulling A Container

### About this task
Using the SGLang NGC Container requires the host system to have the following installed:
- Docker Engine
- NVIDIA GPU Drivers
- NVIDIA Container Toolkit

For supported versions, see the Framework Containers Support Matrix and the NVIDIA Container Toolkit Documentation.

No other installation, compilation, or dependency management is required. It is not necessary to install the NVIDIA CUDA Toolkit

## Chapter 3. Running SGLang

### Before you begin
Before you can run an NGC deep learning framework container, your Docker environment must support NVIDIA GPUs. To run a container, issue the appropriate command as explained in Running A Container and specify the registry, repository, and tags.

### About this task
To run a container, issue the appropriate command as explained in the Running A Container chapter in the NVIDIA Containers For Deep Learning Frameworks User's Guide and specify the registry, repository, and tags. For more information about using NGC, refer to the NGC Container User Guide.

If you have Docker 19.03 or later, a typical command to launch the container is:
```
docker run --gpus all -it --rm nvcr.io/nvidia/slgang:xx.yy-py3
```

If you have Docker 19.02 or later, a typical command to launch the container is:
```
nvidia-docker run -it --rm -v nvcr.io/nvidia/slang:xx.yy-py3
```

Where: xx.yy is the container version.

SGLang can be deployed in a client–server configuration. Start the HTTP inference server inside the container:
```
python3 -m sglang.launch_server --model-path nvidia/Llama-3.1-8B-Instruct-FP4 --host 0.0.0.0 --port 30000 --trust-remote-code --tp 1 --quantization modelopt_fp4 &
```

From a client, issue a text-generation request by POST-ing to /generate with a JSON body containing the prompt and sampling parameters:
```
curl http://localhost:30000/v1/chat/completions \
     -H "Content-Type: application/json" \
     -d '{ "model": "nvidia/Llama-3.1-8B-Instruct-FP4", "messages": [{"role": "user", "content": "What is NVIDIA famous for?"}], "max_tokens": 1000 }'
```

See `/workspace/README.md` inside the container for information on getting started and customizing your SGang image.

You might want to pull in data and model descriptions from locations outside the container for use by SGLang. To accomplish this, the easiest method is to mount one or more host directories as Docker bind mounts. For example:
```
docker run --gpus all -it --rm -v local_dir:container_dir nvcr.io/nvidia/sglang:xx.xx-py3
```

## Chapter 4. SGLang Release 26.06

This SGLang container release is intended for use on the NVIDIA Hopper Architecture GPU, NVIDIA H100, the NVIDIA Ampere Architecture GPU, NVIDIA A100, and the associated NVIDIA CUDA 12 and NVIDIA cuDNN 9 libraries. The NVIDIA container image for the SGLang release is available on NGC.

### Contents of the SGLang container
This container image contains the complete source of the version of SGLang in `/opt/sglang`. It is pre-built and installed in the Python default environment `/usr/local/lib/python3.12/dist-packages/sglang/` in the container image. Visit SGLang Docs to learn more about SGLang.

The NVIDIA SGLang Container is optimized for use with NVIDIA GPUs, and contains the following software for GPU acceleration.
- Please see the CUDA section for the list of libraries inherited from CUDA container.
- NVIDIA CUDA 13.3.0
- SGLang 0.5.12.post1
- flashinfer 0.6.12
- transformers 5.6.0
- flash-attention 2.7.4.post1
- xgrammar 0.2.0
- Torch 2.13.0a0+8145d630e8

### Driver Requirements
Release 26.06 is based on CUDA 13.3.0. For comprehensive and up-to-date driver compatibility information, please refer to the following documentation:
- NVIDIA CUDA Compatibility Guide - Compatibility information between CUDA versions and driver releases
- CUDA Toolkit Release Notes - Driver version requirements and compatibility matrices
- NVIDIA Drivers Download - Latest NVIDIA drivers.

### Key Features and Enhancements
This SGLang release includes the following key features and enhancements.
- Support for multi-node configurations.
- GB300/B300 support.
- RTX PRO™ 6000 Blackwell Server Edition support.
- DGX Spark support.
- Jetson Thor support.
- Support for 8-bit floating point (FP8) precision on Hopper GPUs and above.
- Support NVIDIA innovative 4-bit floating point NVFP4 format on Blackwell GPUs (including Jetson Thor and DGX Spark), which provides better training and inference performance with lower memory utilization.
- Supported for DeepSeek-R1, Llama-3.1-8B-Instruct.
- Support for openai/gpt-oss-20b and openai/gpt-oss-120b.
- Support for Nemotron-3 Nano Omni
- Qwen3.6-35B-A3B-FP8

### Announcements
- None.

### Known Issues
- MTP is not supported for NVIDIA-Nemotron-3-Super models.
- There is a known issue with Phi 4 Multimodal Instruct FP8.
- The 26.06 SGLang container release includes no known vulnerabilities (CVEs).

## Chapter 5. SGLang Release 26.05 (일부)

This SGLang container release is intended for use on the NVIDIA Hopper Architecture GPU, NVIDIA H100, the NVIDIA Ampere Architecture GPU, NVIDIA A100, and the associated NVIDIA CUDA 12 and NVIDIA cuDNN 9 libraries. The NVIDIA container image for the SGLang release is available on NGC.

### Contents of the SGLang container
- NVIDIA CUDA 13.2.1.009
- SGLang 0.5.11
- flashinfer 0.6.10
- transformers 5.6.0
- flash-attention 2.7.4.post1
- xgrammar 0.1.32
- Torch 2.12.0a0+5aff3928d8

### Driver Requirements
Release 26.05 is based on CUDA 13.2.1. (이하 26.06 챕터와 동일한 문서 링크 목록, 이후 내용은 이번 아카이빙에서 미포함 — 필요 시 원본 PDF 추가 페이지 확인 요망)

---
**참고:** 전체 22페이지 중 1~9페이지(개요, 컨테이너 실행법, Release 26.06 전체, Release 26.05 도입부)만 추출함. Chapter 6~12(Release 26.04~25.10)는 이번 작업에서 미포함.
