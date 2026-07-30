---
번호: 68
URL: https://github.com/open-telemetry/semantic-conventions/releases
도메인: github.com
조회일: 2026-07-29
인용문서: T4
아카이브상태: 성공
---

# OpenTelemetry Semantic Conventions Releases

## Latest Release: v1.43.0
**Released:** July 3, 2024
**Author:** @lmolkova

### Deprecations
- Generic signal requirement level document added; metric-specific version deprecated

### Enhancements
- Azure: Added `azure.resource_group.name` attribute
- CI/CD conventions promoted to release_candidate status
- Database: Clarified `db.operation.batch.size` semantics
- Oracle Database connection attributes promoted to RC
- Disk/network/system attributes promoted to RC
- Process metrics and entity promoted to release_candidate
- RPC: Clarified server address/port population for Dubbo consumers
- Schema: Added registry manifest
- Telemetry: Added `kotlin` as SDK language value
- VCS conventions promoted to release_candidate

### Bug Fixes
- Oracle Database: Aligned `db.query.text` guidance with SQL conventions

---

## Previous Releases Overview

**v1.42.0** (June 12, 2024) featured major Gen AI migration to dedicated repository, Kubernetes/container attribute graduation to stable, and process attribute promotions.

**v1.41.0** (April 28, 2024) included RPC span/metric changes, process entity restructuring, and extensive GenAI enhancements.

**v1.40.0** (February 19, 2024) contained database context propagation updates and RPC core convention stability marking.

Releases continue documenting breaking changes, deprecations, enhancements, and bug fixes across multiple semantic convention domains including HTTP, database, Kubernetes, messaging, and cloud platforms.

*(참고: 페이지가 릴리즈 목록 페이지이며 날짜 표기(예: v1.43.0의 "2024" 표기)는 WebFetch가 반환한 원문 그대로 보존한 것으로, 실제 최신 릴리즈 연도와 불일치할 수 있음.)*
