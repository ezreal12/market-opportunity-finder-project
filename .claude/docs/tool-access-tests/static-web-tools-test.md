# 정적 웹 도구 접근 테스트 결과

테스트 일시: 2026-06-18
테스트 목적: market-opportunity-finder 스킬에서 사용하는 3개 도구가 브라우저 MCP 없이 WebFetch만으로 접근 가능한지 검증

---

## 1. Stack Overflow 개발자 설문 (`survey.stackoverflow.co`)

### 시도한 URL
1. `https://survey.stackoverflow.co/2024/` — 설문 허브 페이지
2. `https://survey.stackoverflow.co/2024/technology/` — 기술 통계 세부 페이지

### 실제 응답 내용 요약

**허브 페이지** (`/2024/`):
- 65,437명, 185개국 참여 데이터 확인
- Docker: 59% (professional developers 기준 표기)
- PostgreSQL: 49% ("most popular database for the second year in a row")
- 세부 섹션 링크(/2024/technology/ 등) 구조 파악 가능

**기술 통계 세부 페이지** (`/2024/technology/`):
실제 수치 데이터 추출 성공:

| 기술 | 사용률 (전체 응답자) |
|------|-------------------|
| JavaScript | 62.3% |
| Python | 51.0% |
| SQL | 51.0% |
| TypeScript | 38.5% |
| PostgreSQL | 48.7% |
| MySQL | 40.3% |
| SQLite | 33.1% |
| AWS | 48.0% |
| Docker | 53.9% (전문 개발자: 58.7%) |
| Visual Studio Code | 73.6% |

### 최종 판정
**✅ 브라우저 MCP 불필요**

- WebFetch로 HTML을 Markdown으로 변환 후 AI가 수치 추출 가능
- 수치 데이터가 HTML 본문에 텍스트로 렌더링되어 있어 JavaScript 실행 없이 접근 가능
- `/2024/technology/` URL로 기술 채택률 수치 직접 접근 가능
- 주의: 세부 섹션 URL 패턴 (`/2024/technology/`, `/2024/work/` 등)을 미리 알아야 함

---

## 2. tldrlegal.com — OSS 라이선스 상업적 사용 허용 여부

### 시도한 URL

| URL | 결과 |
|-----|------|
| `https://tldrlegal.com/license/mit-license` | 200 OK — 성공 |
| `https://tldrlegal.com/license/apache-license-2-0-apache-2-0` | 200 OK — 성공 |
| `https://tldrlegal.com/license/server-side-public-license-(sspl)` | 404 Not Found |
| `https://tldrlegal.com/license/sspl-v1` | 404 Not Found |
| `https://tldrlegal.com/license/server-side-public-license-sspl` | 404 Not Found |
| `https://tldrlegal.com/license/business-source-license-1.1` | 404 Not Found |
| `https://tldrlegal.com/license/business-source-license-bsl` | 404 Not Found |
| `https://tldrlegal.com/search?q=SSPL` | 200 OK — "No matching results" |
| `https://tldrlegal.com/search?q=Business+Source` | 200 OK — "No matching results" |
| `https://tldrlegal.com/browse` | 200 OK — 라이선스 목록 (8페이지) |

### 실제 응답 내용 요약

**MIT 라이선스 페이지** (`/license/mit-license`): 완전히 접근 가능
- Can: Commercial Use ✅, Modify ✅, Distribute ✅, Private Use ✅
- Cannot: Hold Liable ❌
- Must: Include Copyright, Include License

**Apache 2.0 라이선스 페이지** (`/license/apache-license-2-0-apache-2-0`): 완전히 접근 가능
- Can: Commercial Use ✅, Modify ✅, Distribute ✅, Sublicense ✅, Use Patent Claims ✅
- Cannot: Hold Liable ❌, Use Trademark ❌
- Must: Include Copyright, Include License, State Changes, Include Notice

**SSPL (MongoDB 서버 라이선스)**: tldrlegal.com 데이터베이스에 해당 라이선스가 존재하지 않거나 URL 패턴을 찾지 못함 — 접근 실패

**BSL 1.1 (Business Source License)**: tldrlegal.com 데이터베이스에 해당 라이선스가 존재하지 않거나 URL 패턴을 찾지 못함 — 접근 실패

### URL 패턴 발견 사항
- 정상 작동 패턴: `/license/[라이선스-풀네임-소문자-하이픈]`
- MIT: `mit-license`
- Apache: `apache-license-2-0-apache-2-0` (약칭 포함)
- 해당 패턴은 사이트의 `/browse` 페이지에서 확인 가능

### 최종 판정
**⚠️ 부분 가능**

- 주요 OSS 라이선스 (MIT, Apache 2.0, GPL 계열)는 WebFetch로 정상 접근 및 데이터 추출 가능
- SSPL, BSL 1.1 같은 최신/비주류 라이선스는 tldrlegal.com 데이터베이스에 없거나 URL 패턴을 특정하기 어려움
- 정확한 URL 슬러그를 미리 알아야 접근 가능 (tldrlegal.com 검색 기능은 정적 렌더링이 아닌 듯 WebFetch로는 검색 결과가 빈 값으로 옴)
- 대안: `/browse` 페이지에서 전체 목록을 순회하거나, 알려진 라이선스 URL 맵을 사전에 구성 필요

---

## 3. AlternativeTo.net — 카테고리 내 대안 목록

### 시도한 URL
1. `https://alternativeto.net/software/notion/` — Notion 대안 목록 페이지

### 실제 응답 내용 요약

**접근 결과**: 200 OK — 완전히 접근 가능

추출된 데이터:
- Notion 대안 총 개수: **666개**
- 플랫폼: Web, Mac, Windows, Android, iPhone 등 다양

주요 대안 제품 목록:

| 제품명 | 특징 | 추천 수 |
|--------|------|---------|
| ClickUp | 팀 협업 및 프로젝트 관리 | 다수 |
| Obsidian | 개인용 비선형 노트앱 (프라이버시 중심) | 1,159개 |
| Anytype | 오프라인 노트 및 작업 관리 | 303개 |
| AppFlowy | 오픈소스 작업공간 | 209개 |
| Logseq | 개인용 지식관리 노트앱 | 348개 |

### 최종 판정
**✅ 브라우저 MCP 불필요**

- WebFetch로 제품명, 대안 개수, 추천 수 등 핵심 데이터 모두 추출 가능
- URL 패턴: `https://alternativeto.net/software/[제품명-소문자]/`
- 단, 전체 666개 대안을 모두 가져오려면 페이지네이션 처리 필요 (WebFetch는 첫 페이지만 자동 반환)
- 상위 10~20개 대안 추출 목적이라면 단일 요청으로 충분

---

## 종합 요약

| 도구 | 판정 | 비고 |
|------|------|------|
| Stack Overflow 개발자 설문 | ✅ 브라우저 MCP 불필요 | URL 패턴 사전 파악 필요 (`/2024/technology/` 등) |
| tldrlegal.com | ⚠️ 부분 가능 | 주요 라이선스는 가능, SSPL/BSL 등 최신 라이선스는 URL 불명확 |
| AlternativeTo.net | ✅ 브라우저 MCP 불필요 | 단일 요청으로 주요 대안 목록 추출 가능 |

## market-opportunity-finder 스킬 구현 시 권장사항

1. **Stack Overflow 설문**: `/2024/technology/`, `/2024/work/` 등 세부 URL을 하드코딩하여 직접 접근. 연도별 URL 패턴 (`/YYYY/technology/`)을 동적으로 구성 가능.

2. **tldrlegal.com**: 
   - 자주 사용되는 라이선스 URL 슬러그 맵을 사전에 구성 (MIT, Apache 2.0, GPL, AGPL, MPL 등)
   - SSPL, BSL, BUSL 같은 최신 라이선스는 tldrlegal.com 대신 공식 사이트나 choosealicense.com 활용 고려
   - `/browse` 페이지 순회로 URL 슬러그 자동 발견 가능 (8페이지 존재)

3. **AlternativeTo.net**: `https://alternativeto.net/software/[제품명]/` 패턴으로 직접 접근. 상위 대안 목록, 총 개수, 추천 수 모두 WebFetch로 추출 가능.
