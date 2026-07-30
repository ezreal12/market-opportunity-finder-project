---
번호: 22
URL: https://blog.premai.io/deploying-llms-on-kubernetes-vllm-ray-serve-gpu-scheduling-guide-2026/
도메인: blog.premai.io
조회일: 2026-07-29
인용문서: T1
아카이브상태: 성공
---

**참고: 원본 URL이 301 리다이렉트되어 실제로는 https://www.premai.io/blog/deploying-llms-on-kubernetes-vllm-ray-serve-gpu-scheduling-guide-2026/ 에서 콘텐츠를 가져옴.**

# Deploying LLMs on Kubernetes: vLLM, Ray Serve & GPU Scheduling Guide (2026)

**Published:** 17 Mar 2026 | 14 min read
**Author:** PremAI

## Content Summary

This comprehensive guide addresses production-level LLM deployment on Kubernetes, moving beyond basic `kubectl apply` commands to cover infrastructure complexities.

### Key Topics Covered:

**GPU Scheduling & Infrastructure**
- NVIDIA GPU Operator installation and configuration
- Multi-Instance GPU (MIG) partitioning for resource sharing
- Time-slicing for GPU workload distribution
- Topology-aware scheduling via Kubernetes Topology Manager
- Node affinity rules for hardware-specific model placement

**Serving Engine Comparison**
The guide evaluates three stacks: standalone vLLM (single-node), Ray Serve + vLLM (multi-node/multi-model), and llm-d (disaggregated serving). It concludes: "If your model fits on one node's GPUs, start with standalone vLLM."

**vLLM Deployment**
- Complete Kubernetes manifests with init containers for model downloads
- Persistent volume configuration for model caching
- Critical settings: shared memory volumes, extended termination grace periods, appropriate readiness probe delays
- Helm chart deployment option

**Ray Serve on Kubernetes**
- KubeRay operator installation
- RayService manifests with autoscaling configuration
- Multi-model serving capabilities

**Autoscaling Strategies**
- Why CPU/memory metrics fail for LLM workloads
- Queue depth monitoring via Prometheus Adapter
- KEDA for scale-to-zero deployments
- Karpenter for GPU node autoscaling

**Monitoring & Observability**
- vLLM Prometheus metrics integration
- ServiceMonitor and PodMonitor configurations
- Critical queries: TTFT percentiles, token generation rates, KV cache utilization
- Alert thresholds and rules

**Production Patterns**
- Graceful shutdown configuration for long-running inference
- Canary deployments using Argo Rollouts
- Security hardening with Pod Security Standards
- Secret management via External Secrets Operator
- Network isolation policies

**Common Pitfalls**
- OOMKilled errors and shared memory requirements
- Cold start time optimization
- CUDA version mismatches
- Pod scheduling issues
- Autoscaling misconfiguration

**FAQ Section** addresses memory requirements, multi-model deployment, vLLM vs Ray Serve differences, scale-to-zero implementation, cold start times, MIG vs time-slicing trade-offs, monitoring best practices, and Kubernetes version requirements.

### Technical Specifications Referenced:
- vLLM v0.17.0
- Ray 2.54.0
- KubeRay v1.5.1
- NVIDIA GPU Operator v25.10.1
- Karpenter, KEDA v2.19, Prometheus Adapter v0.12.0
