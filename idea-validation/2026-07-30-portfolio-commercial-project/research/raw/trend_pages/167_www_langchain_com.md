---
번호: 167
URL: https://www.langchain.com/resources/langchain-vs-autogen
도메인: www.langchain.com
조회일: 2026-07-29
인용문서: T2
아카이브상태: 성공
---

# LangChain vs. AutoGen in 2026: What the Maintenance Announcement Changed

**Published:** June 23, 2026

---

## Key Content Summary

### The Shifted Landscape

The comparison between LangChain and AutoGen has become outdated. AutoGen entered maintenance mode in October 2025, while Microsoft Agent Framework achieved 1.0 GA in April 2026. The relevant comparison now focuses on LangGraph versus Microsoft Agent Framework.

### AutoGen's Status Change

Microsoft's AutoGen framework is "now in maintenance mode. It will not receive new features or enhancements and is community managed going forward." The GitHub README directs new users toward Microsoft Agent Framework and provides migration guidance for existing AutoGen users.

### LangGraph's Capabilities

LangGraph functions as a durable runtime using explicit directed graphs with typed state. The framework implements checkpointing at every step, enabling execution that survives crashes or deployments when configured with a durable persistence backend like PostgreSQL. This foundation supports human-in-the-loop workflows and time-travel debugging through state replay.

### Microsoft Agent Framework Overview

Microsoft Agent Framework combines AutoGen's multi-agent concepts with Semantic Kernel's enterprise features, offering typed graph-based workflows supporting sequential, concurrent, handoff, and group-collaboration patterns. It provides first-party support for multiple providers including Anthropic, OpenAI, and Ollama, plus full .NET and Python parity.

### Selection Criteria

**Choose LangGraph for:** Python-first teams needing broad third-party integrations, explicit auditable graph control flows, and durable execution requirements.

**Choose Microsoft Agent Framework for:** Teams already on Azure, needing .NET/Python parity, or migrating from AutoGen or Semantic Kernel.

### Separate Decisions

Orchestration framework selection and observability/deployment infrastructure are distinct choices. LangSmith operates as a framework-agnostic platform compatible with either option.
