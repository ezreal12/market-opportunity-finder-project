---
번호: 93
URL: https://medium.com/@nonickedgr/kserve-production-ml-serving-on-kubernetes-from-sklearn-to-llms-6a0bbc923fd5
도메인: medium.com
조회일: 2026-07-29
인용문서: T1
아카이브상태: 성공
---

# KServe: Production ML Serving on Kubernetes, from sklearn to LLMs

**Author:** Nick Nikolakakis
**Published:** May 4, 2026

## Summary

This article provides a comprehensive guide to KServe v0.18, a Kubernetes Custom Resource Definition for serving machine learning models. The piece documents KServe's November 2025 acceptance as a CNCF incubating project and demonstrates its capabilities through a practical two-model demonstration running on a laptop.

## Key Points

**What KServe Solves:**
The platform addresses ML serving challenges including resource efficiency, support for multiple model formats (sklearn, XGBoost, PyTorch, TensorFlow, ONNX, Triton, HuggingFace), autoscaling on appropriate metrics, A/B testing capabilities, observability, and standardized APIs. It provides "the plumbing the platform team should provide once."

**Core Functionality:**
KServe operates through an `InferenceService` Custom Resource that automatically generates underlying Kubernetes infrastructure including Knative Services, Pod configurations, autoscaling rules, and ingress routes. The same CRD handles both traditional predictive models and Large Language Models.

**Demonstrated Workloads:**
The article details two production scenarios: a scikit-learn iris classifier supporting scale-to-zero, and a Qwen 2.5 0.5B LLM served via Ollama with OpenAI-compatible chat endpoints. Both execute within a single Kubernetes cluster managed through Flux GitOps.

**Technical Stack:**
Eight Helm releases deliver the complete system: metrics-server, cert-manager, Istio, Knative Serving, and KServe components, deployed across control plane and data plane layers.

**Notable Limitations:**
- Requires Knative + Istio + cert-manager (heavy stack)
- arm64 LLM runtime gap in built-in HuggingFace server
- Three separate Helm charts requiring sequential installation
- Controller startup ordering dependencies with Knative

**Production Considerations:**
The guide addresses GPU node pools, model caching strategies, appropriate autoscaling metrics, authentication via oauth2-proxy, Prometheus-based observability, and cost optimization through scale-to-zero and right-sized model selection.

**Deployment Timeline:**
Complete setup from cluster bootstrap to live inference takes approximately 15-20 minutes on a laptop, with captured output showing cold-start latency around 12 seconds for predictive models.
