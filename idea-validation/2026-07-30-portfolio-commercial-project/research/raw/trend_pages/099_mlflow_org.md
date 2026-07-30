---
번호: 99
URL: https://mlflow.org/docs/latest/genai/tracing/opentelemetry/genai-semconv/
도메인: mlflow.org
조회일: 2026-07-29
인용문서: T4
아카이브상태: 성공
---

# OpenTelemetry GenAI Semantic Conventions

**Source:** MLflow AI Platform Documentation

## Key Content Summary

The page explains how MLflow supports OpenTelemetry's GenAI Semantic Conventions, a CNCF-backed standard for AI telemetry adopted by major cloud providers and observability platforms.

### Main Sections:

**Exporting Traces:**
Enable GenAI format export by setting `MLFLOW_ENABLE_OTEL_GENAI_SEMCONV=true` and configuring an OTLP endpoint. "MLflow translates span attributes at export time" to ensure compatibility.

**Attribute Mapping:**
The documentation provides translation tables between MLflow's `mlflow.*` format and `gen_ai.*` attributes—for example, `mlflow.llm.model` maps to `gen_ai.request.model`.

**Ingesting Traces:**
MLflow Server exposes an OTLP endpoint at `/v1/traces` that automatically recognizes GenAI Semantic Convention traces and displays them natively.

**Supported Frameworks:**
Includes OpenAI, Anthropic, Google Gemini, and Amazon Bedrock for export; ingestion works with any compliant tool.

**Dual Export:**
Users can send traces simultaneously to MLflow and other OpenTelemetry backends using `MLFLOW_TRACE_ENABLE_OTLP_DUAL_EXPORT=true`.

**Availability:** MLflow 3.11 and above.
