---
번호: 44
URL: https://devblogs.microsoft.com/agent-framework/migrate-your-semantic-kernel-and-autogen-projects-to-microsoft-agent-framework-release-candidate/
도메인: devblogs.microsoft.com
조회일: 2026-07-29
인용문서: T2
아카이브상태: 성공
---

# Microsoft Agent Framework Release Candidate Announcement

**Published:** February 19th, 2026

**Authors:** Dmytro Struk (Senior Software Engineer) and Shawn Henry (Principal Group Product Manager)

## Summary

Microsoft announced that Agent Framework has reached Release Candidate status for both .NET and Python. The framework serves as the successor to Semantic Kernel and AutoGen, offering a unified programming model for building AI agents.

## Key Features

The framework provides:
- Simple agent creation requiring minimal code
- Function tools with type-safe definitions
- Graph-based workflows supporting sequential, concurrent, handoff, and group chat patterns
- Multi-provider support (Azure OpenAI, OpenAI, Anthropic Claude, AWS Bedrock, and others)
- Interoperability with A2A, AG-UI, and Model Context Protocol standards

## Migration Support

Microsoft published detailed migration guides for developers transitioning from Semantic Kernel and AutoGen, along with code examples demonstrating single-agent creation and multi-agent workflows in both Python and .NET.

## Installation

Python: `pip install agent-framework --pre`
.NET: NuGet package `Microsoft.Agents.AI.OpenAI --prerelease`

The post encourages developers to test the Release Candidate and provide feedback before General Availability.

---
*비고: WebFetch 도구(소형 모델 처리)를 통해 추출된 내용으로, 원문 그대로의 전체 텍스트가 아닌 상세 요약에 가까울 수 있음.*
