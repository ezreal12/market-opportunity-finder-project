---
번호: 78
URL: https://john-hodge.com/blog/opentelemetry-genai-semantic-conventions/
도메인: john-hodge.com
조회일: 2026-07-29
인용문서: T4
아카이브상태: 성공
---

# The State of the OpenTelemetry GenAI Semantic Conventions (July 2026)

**Author:** John Hodge
**Date:** July 17, 2026

## Key Points

The GenAI semantic conventions have undergone significant structural and nomenclature changes. The conventions "moved to a dedicated repository in 2026" and all GenAI-specific surfaces remain in Development status rather than being marked Stable.

**Repository Migration:** The specifications now reside in the open-telemetry/semantic-conventions-genai repository. The core semantic-conventions repository deprecated this content in v1.42.0 (June 2026) and removed it entirely in v1.43.0 (July 2026).

**Major Naming Changes:**
- `gen_ai.usage.prompt_tokens` and `completion_tokens` became `input_tokens` and `output_tokens` (v1.27.0)
- `gen_ai.system` was replaced by `gen_ai.provider.name` (v1.37.0)
- Per-message events were replaced by structured attributes

**Framework Variations:** Different frameworks emit different convention generations simultaneously. Strands Agents defaults to v1.36-era behavior, Pydantic AI uses current formats, and Vercel AI SDK 7 moved OpenTelemetry support to a dedicated package.

**Practical Guidance:** The author recommends pinning versions across all components, documenting tested configurations with dates, querying both old and new attribute names, maintaining internal data representations independent of external schemas, and avoiding custom attributes in reserved namespaces.
