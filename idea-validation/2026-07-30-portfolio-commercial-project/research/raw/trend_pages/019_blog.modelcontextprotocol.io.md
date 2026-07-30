---
번호: 19
URL: https://blog.modelcontextprotocol.io/posts/2026-07-28-release-candidate/
도메인: blog.modelcontextprotocol.io
조회일: 2026-07-29
인용문서: T2
아카이브상태: 성공
---

# The 2026-07-28 MCP Specification Release Candidate

**Published:** May 21, 2026
**Authors:** David Soria Parra (Lead Maintainer), Den Delimarsky (Lead Maintainer)

## Summary

The Model Context Protocol's release candidate introduces transformative changes centered on making MCP stateless at the protocol layer. Key innovations include removing the session-based handshake mechanism, enabling deployment behind simple load balancers without sticky routing or shared session stores.

## Major Features

**Stateless Protocol Architecture**
The specification eliminates the `initialize`/`initialized` handshake and `Mcp-Session-Id` header. Protocol metadata now travels in `_meta` fields on individual requests, allowing any server instance to handle traffic. "A remote MCP server that previously needed sticky sessions, a shared session store, and deep packet inspection at the gateway can now run behind a plain round-robin load balancer."

**Extensions Framework**
Extensions receive formal governance with reverse-DNS identification, independent versioning, and their own repositories. Two official extensions debut: MCP Apps (server-rendered HTML interfaces in sandboxed iframes) and Tasks (redesigned for stateless operation with explicit handle-based lifecycle).

**Authorization Updates**
Six proposals align authorization with OAuth 2.0 and OpenID Connect standards, including issuer validation per RFC 9207 and application type declaration during dynamic client registration.

**Deprecations**
Roots, Sampling, and Logging transition to deprecated status with twelve-month removal windows under a new feature lifecycle policy.

**Enhanced JSON Schema Support**
Tool schemas now support full JSON Schema 2020-12 with composition operators and conditional logic.

## Release Timeline

The release candidate locks May 21, 2026, with final specification publication scheduled for July 28, 2026.
