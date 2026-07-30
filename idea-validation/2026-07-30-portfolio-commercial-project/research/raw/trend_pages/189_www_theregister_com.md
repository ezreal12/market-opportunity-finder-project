---
번호: 189
URL: https://www.theregister.com/devops/2026/07/23/model-context-protocol-prepares-to-break-with-its-stateful-past/5276722
도메인: www.theregister.com
조회일: 2026-07-29
인용문서: T2
아카이브상태: 성공
비고: 1차 시도는 URL 오타(하이픈 대신 언더스코어)로 요청했으나 성공 응답을 받음; 재확인을 위해 정확한 URL로 재조회함(2회차 결과가 최종본).
---

# Model Context Protocol prepares to break with its stateful past

**Published:** Thursday, July 23, 2026 // 17:15 UTC
**Author:** Joab Jackson, Software Development and Cloud Reporter

## Main Content

The Model Context Protocol (MCP), initially released by Anthropic in 2024 as an open standard for connecting AI applications to external systems, is undergoing significant restructuring. The 2026-07-28 revision represents "the most substantial changes we have made to the specification, probably since adding authorization," according to David Soria Parra from Anthropic.

**Key Changes:**

The primary transformation involves transitioning from a stateful to stateless architecture. Protocol-level sessions are being eliminated, allowing individual requests to be handled independently. This approach mirrors cloud-native scaling practices used behind load balancers.

Information about protocol version, client identity, and capabilities now travels via a "_meta parameter" with each request, eliminating the need for session tracking. The routing mechanism has been completely rebuilt, with HTTP headers now mirroring routing information rather than burying operations in JSON-RPC bodies.

**Deprecated Features:**

Several original MCP features are being phased out, including sampling (allowing servers to request model completions), roots (identifying relevant file system locations), and excessive logging. These features were either rarely used or created implementation complexity.

**Extension Model:**

MCP now supports extensibility through officially recognized extensions operating on independent release schedules. The Tasks feature for managing long-running operations has been moved from core protocol to extension status. Users can develop custom extensions following specification guidelines.

**Backward Compatibility:**

Deprecated features remain functional for at least 12 months, though full interoperability with legacy implementations isn't guaranteed. Servers using the new revision may not function with older clients without deliberate fallback or translation mechanisms.

According to Craig McLuckie, Stacklok CEO and Kubernetes co-creator, MCP's stateless evolution reflects its maturation from supporting local developer tools to serving enterprise production systems, enabling "unified control points" for policy application across organizations.
