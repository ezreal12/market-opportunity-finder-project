# SPA 공개 도구 접근 가능성 테스트 결과

**테스트 일자**: 2026-06-18  
**테스트 목적**: market-opportunity-finder 스킬에서 브라우저 MCP 없이 WebFetch만으로 필요한 데이터를 가져올 수 있는지 검증  
**테스트 방법**: WebFetch로 직접 URL 접근 (브라우저 MCP 미사용)

---

## 1. Product Hunt

### 시도한 URL
- `https://www.producthunt.com/search?q=ai+agent` (기본 검색)
- `https://www.producthunt.com/search?q=ai+agent&order=newest` (최신순 검색)
- `https://www.producthunt.com/topics/artificial-intelligence` (토픽 페이지)

### 실제 응답 내용 요약

**검색 페이지** (`/search?q=ai+agent`):
- 정적 HTML에 제품 목록 포함 확인됨
- 추출된 제품 예시:
  - `/ai` — "ChatGPT anywhere you type '/ai'" (리뷰 2개)
  - `Naoma AI Demo Agent` — "The first video agent that runs conversational product demos" (리뷰 5개)
  - `Sider: AI Research Agent & Extension` — "Deep Research Agent & AI Research Browser Extension" (리뷰 23개)
  - `FuseBase` — "Internal and external workspaces powered by AI agents" (리뷰 63개)

**토픽 페이지** (`/topics/artificial-intelligence`):
- 상위 도구 목록(Figma, Vercel, Notion, Cursor 등) 포함
- 상대적 출시 시점 정보 일부 포함 ("7개월 전" 등)

### 데이터 가용성

| 필요 데이터 | 포함 여부 | 비고 |
|------------|----------|------|
| 제품명 | ✅ 있음 | 정적 HTML에 포함 |
| 제품 설명(tagline) | ✅ 있음 | 정적 HTML에 포함 |
| 리뷰 수 | ✅ 있음 | 정적 HTML에 포함 |
| 추천 수(upvotes) | ❌ 없음 | JS 렌더링 필요 |
| 출시일 | ❌ 없음 | 정확한 날짜 없음, 상대 시간만 일부 있음 |

### 최종 판정

**⚠️ 부분 가능**

- 제품명과 설명은 추출 가능
- 추천 수(upvotes)는 정적 HTML에 없음 — Product Hunt의 핵심 지표임에도 동적 로딩
- 출시일은 정확한 날짜가 없고 상대적 표현만 일부 존재
- market-opportunity-finder에서 추천 수 기반 필터링이 필요하다면 브라우저 MCP 필요

---

## 2. IndieHackers

### 시도한 URL
- `https://www.indiehackers.com/search?query=failed+ai+tool` (검색 1)
- `https://www.indiehackers.com/posts?search=failed+ai+agent` (검색 2)
- `https://www.indiehackers.com/search?query=failed+ai` (검색 3)
- `https://www.indiehackers.com/forum/building-product/failed` (포럼 특정 경로)
- `https://www.indiehackers.com/interviews/page/1` (인터뷰 목록)
- `https://www.indiehackers.com/post/i-built-an-ai-tool-and-failed-heres-what-i-learned` (추측 URL)
- `https://www.indiehackers.com/` (홈페이지)

### 실제 응답 내용 요약

**검색 URL 전부** (`/search`, `/posts?search=`):
- 응답이 완전히 비어 있음 (empty HTML body)
- 네비게이션 링크만 존재, 실제 콘텐츠 없음
- SPA(Single Page Application) 구조로 JavaScript로만 콘텐츠 렌더링 확인

**포럼/인터뷰 페이지**:
- 동일하게 빈 응답 — JavaScript 없이 접근 불가

**홈페이지** (`/`):
- 정적 HTML에 최신 게시글 목록 포함 확인
- 추출 가능한 데이터:
  - "I scraped 2,000 Chrome extensions to find abandoned ones..." (1시간 전, 댓글 3개)
  - "I wasted 2 weeks building on the wrong channel..." (3시간 전, 댓글 3개)
  - "I built the right product and aimed it at the wrong customer..." (12시간 전, 댓글 5개)
- 단, **키워드 필터링 불가** — "failed" 키워드로 특정 게시글만 검색하는 것은 불가

**추측 URL (잘못된 경로)**:
- 홈페이지로 리다이렉트 — 홈의 최신 글 목록은 확인 가능

### 데이터 가용성

| 필요 데이터 | 포함 여부 | 비고 |
|------------|----------|------|
| "failed" 키워드 검색 결과 | ❌ 없음 | 검색 자체가 JS 렌더링 필요 |
| 게시글 제목 | ⚠️ 부분 | 홈페이지 최신 글만 접근 가능 |
| 작성 날짜 | ⚠️ 부분 | 상대 시간만 (예: "1h", "3h") |
| 댓글 수 | ⚠️ 부분 | 홈페이지 최신 글만 접근 가능 |
| 실패 후기 특화 검색 | ❌ 없음 | 완전히 불가 |

### 최종 판정

**❌ 브라우저 MCP 필요**

- IndieHackers는 완전한 SPA 구조
- 검색 기능 전체가 JavaScript 의존
- 홈페이지 최신 글만 접근 가능하나, "failed" 키워드 필터링 불가
- market-opportunity-finder의 핵심 사용 사례(실패 후기 검색)를 WebFetch만으로는 수행할 수 없음

---

## 3. AppSumo

### 시도한 URL
- `https://appsumo.com/search/?query=ai+agent`

### 실제 응답 내용 요약

**검색 페이지** (`/search/?query=ai+agent`):
- 정적 HTML에 제품 목록 포함 확인됨 (총 189개 제품)
- 추출된 제품 예시:
  - `AI SmartTalk` — $29/lifetime (정가 $249), 별점 4.25, 리뷰 4개
  - `Notte` — $69/lifetime (정가 $240), 별점 3.47, 리뷰 19개
  - `AssistLoop` — $19/lifetime (정가 $199), 별점 3.5, 리뷰 2개
  - `Kavout` — $69/lifetime (정가 $124), 별점 4.6, 리뷰 47개
  - `DM Champ` — $59/lifetime (정가 $804), 별점 4.86, 리뷰 78개

### 데이터 가용성

| 필요 데이터 | 포함 여부 | 비고 |
|------------|----------|------|
| 제품명 | ✅ 있음 | 정적 HTML에 포함 |
| lifetime deal 가격 | ✅ 있음 | 정적 HTML에 포함 |
| 정가(regular price) | ✅ 있음 | 정적 HTML에 포함 |
| 별점 | ✅ 있음 | 정적 HTML에 포함 |
| 리뷰 수 | ✅ 있음 | 정적 HTML에 포함 |
| 제품 설명 | ✅ 있음 | 정적 HTML에 포함 |

### 최종 판정

**✅ 브라우저 MCP 불필요**

- AppSumo는 검색 결과 전체를 정적 HTML로 제공
- 제품명, 가격, 리뷰 수 — market-opportunity-finder에 필요한 모든 데이터가 WebFetch로 추출 가능
- 189개 제품을 JavaScript 없이 한 번에 접근 가능

---

## 종합 요약

| 도구 | 판정 | 이유 |
|------|------|------|
| **Product Hunt** | ⚠️ 부분 가능 | 제품명/설명은 가능, 추천 수(upvotes)/정확한 출시일 불가 |
| **IndieHackers** | ❌ 브라우저 MCP 필요 | 검색 기능 전체가 SPA JS 렌더링 의존 |
| **AppSumo** | ✅ 브라우저 MCP 불필요 | 가격/리뷰 등 모든 데이터 정적 HTML에 포함 |

---

## market-opportunity-finder 스킬 권장 수정 방향

1. **Product Hunt**: WebFetch로 제품명/설명 수집 가능. 추천 수가 필요하면 Product Hunt API(`https://api.producthunt.com/v2/api/graphql`) 활용 권장
2. **IndieHackers**: WebFetch 단독 사용 불가. 대안으로 Google 검색 (`site:indiehackers.com "failed" "AI"`) 결과를 Tavily MCP로 수집하는 방식 권장
3. **AppSumo**: 현재 WebFetch 방식 그대로 사용 가능. 추가 작업 불필요

---

## [추가] Product Hunt 브라우저 MCP 테스트 결과

**테스트 일자**: 2026-06-18  
**테스트 목적**: WebFetch에서 접근 불가했던 추천 수(upvotes)·출시일이 브라우저 MCP로 접근 가능한지 확인  
**테스트 방법**: 브라우저 MCP (`browser_navigate` + `browser_snapshot`)

### 시도한 URL
1. `https://www.producthunt.com/search?q=ai+agent` (검색 페이지 - 재확인)
2. `https://www.producthunt.com/leaderboard/daily/2026/6/17` (리더보드 페이지)

### 결과

**검색 페이지** (`/search?q=ai+agent`):
- 브라우저 MCP로도 추천 수 없음 — 검색 결과 페이지 자체에는 upvotes가 없음
- 리뷰 수만 표시 (2개, 5개, 23개 등)

**리더보드 페이지** (`/leaderboard/daily/YYYY/M/D`):
- ✅ 추천 수(upvotes) 완전 접근 가능 — accessibility tree에 직접 표시
- ✅ 출시일 접근 가능 — URL 구조에 날짜 내장 (`/2026/6/17`)
- 실측 수치 (2026-06-17 기준):
  - 1위 Framer 3.0: **456 upvotes** (20 comments)
  - 2위 Swytchcode CLI: **372 upvotes** (59 comments)
  - 3위 Daemons by Charlie Labs: **227 upvotes** (34 comments)
  - 4위 Quartz: **219 upvotes** (61 comments)

### 접근 방법 핵심
- **검색 페이지** (`/search?q=`) → 추천 수 없음, 제품명/설명/리뷰 수만
- **리더보드 페이지** (`/leaderboard/daily/YYYY/M/D`) → 추천 수 + 날짜 모두 접근 가능

### 최종 판정 (브라우저 MCP 사용 시)

**✅ 완전 접근 가능 (리더보드 경로 사용 시)**

| 필요 데이터 | 접근 여부 | 접근 방법 |
|------------|---------|---------|
| 제품명 | ✅ | 검색 페이지 또는 리더보드 |
| 제품 설명 | ✅ | 검색 페이지 또는 리더보드 |
| 추천 수(upvotes) | ✅ | 리더보드 페이지 (`/leaderboard/daily/YYYY/M/D`) |
| 출시일 | ✅ | 리더보드 URL에 날짜 포함 |
| 순위 | ✅ | 리더보드 페이지 |
