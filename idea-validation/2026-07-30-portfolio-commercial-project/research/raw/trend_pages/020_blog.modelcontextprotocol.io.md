---
번호: 20
URL: https://blog.modelcontextprotocol.io/posts/2026-07-28/
도메인: blog.modelcontextprotocol.io
조회일: 2026-07-29
인용문서: T2
아카이브상태: 성공
---

# The 2026-07-28 Specification

**Published:** July 28, 2026
**Authors:** David Soria Parra (Lead Maintainer), Den Delimarsky (Lead Maintainer)

## Overview

The Model Context Protocol released version 2026-07-28, introducing a stateless protocol architecture. The specification represents a significant evolution, with TypeScript and Python SDKs having surpassed 1 billion downloads each.

## Major Changes

**Stateless Protocol Core:** The specification eliminates the `initialize`/`initialized` exchange and session identifiers. Each request now contains its own protocol version, client identity, and capabilities metadata, enabling deployment behind standard round-robin load balancers without shared storage requirements.

**Multi Round-Trip Requests (MRTR):** This feature replaces server-initiated requests that previously required open bidirectional streams. Servers can return `resultType: "input_required"` with needed responses, allowing clients to retry original calls with answers attached.

**Header-Based Routing:** Requests now include `Mcp-Method` and `Mcp-Name` HTTP headers, enabling gateways and rate limiters to route based on headers rather than JSON body parsing.

**Cacheable List Results:** Responses from list and read operations now include `ttlMs` and `cacheScope` parameters, allowing clients to implement effective caching strategies.

**Authorization Enhancements:** The specification implements RFC 9207 issuer validation, shifts from Dynamic Client Registration to Client ID Metadata Documents, and binds credentials to their issuing authorization server.

**Tasks Extension:** Tasks transition from experimental core to the formal `io.modelcontextprotocol/tasks` extension with poll-based operations.

**Deprecations:** Roots, Sampling, and Logging are deprecated with a twelve-month minimum support window. The legacy HTTP+SSE transport is also officially deprecated.

## SDK Support

All Tier 1 SDKs support the new specification:
- TypeScript
- Python
- Go
- C#

The Rust SDK supports the specification in beta.

## Industry Support

Testimonials from major organizations including Amazon Web Services, Anthropic, Cloudflare, Google Cloud, Microsoft, and Netlify affirm the specification's enterprise readiness and scalability improvements.

## Resources

- Full Specification: modelcontextprotocol.io/specification/2026-07-28
- Documentation: modelcontextprotocol.io/docs/2026-07-28/getting-started/intro
- Changelog: modelcontextprotocol.io/specification/2026-07-28/changelog
