# market-opportunity-finder 유사 도구 조사 보고서
작성일: 2026-06-24

---

## 조사 범위

- GitHub 검색 (market-research 토픽, Claude 스킬, MCP 서버)
- MCP 디렉토리: PulseMCP, mcpserverfinder.com, mcpmarket.com, smithery.ai, mcp.so
- 스킬 마켓플레이스: agensi.io, claudemarketplaces.com, ComposioHQ/awesome-claude-skills
- 독립 도구: GapScout, BigIdeasDB, Superframeworks
- 차단/미접속 사이트: 아래 별도 목록 참조

---

## 조사 접근 불가 사이트 (브라우저 MCP 필요)

| 사이트 | 차단 방식 | 조사 목적 |
|--------|----------|----------|
| smithery.ai/servers | 429 | MCP 마켓플레이스 market research 카테고리 전수 |
| bigideasdb.com/mcp-feature | 429 | 21개 도구 전체 목록 상세 |
| mcp.so | 403 | 19,700+ 서버에서 market research 검색 |
| agensi.io/skills | 429 | Revenue Opportunity Scout ($25) 등 상세 |
| mcpmarket.com/tools/skills/market-researcher-agent | 429 | 4-에이전트 Market Researcher 상세 |
| mcpmarket.com/tools/skills/niche-opportunity-finder | 429 | Niche Opportunity Finder 상세 |
| bigideasdb.com/mcp-server-for-market-research | 429 | BigIdeasDB 철학/방법론 |
| bigideasdb.com/mcp-server-reddit-market-research | 429 | Reddit 시장조사 MCP 가이드 |
| pulsemcp.com (직접 검색) | 부분 차단 | market analysis 카테고리 전수 |
| claudemarketplaces.com (스킬 상세) | 미확인 | Amazon Niche Finder 등 상세 |

---

## 발견된 유사 도구 전체 목록

### 🟥 가장 유사도 높음 (Full Pipeline 또는 핵심 단계 커버)

#### 1. BigIdeasDB MCP
- **유형**: MCP 서버 (유료 $149 lifetime)
- **URL**: https://bigideasdb.com | https://github.com 검색 필요
- **핵심 기능**: 
  - 21개 도구, 8개 데이터 소스 (Reddit, Capterra, G2, App Store, Upwork, TrustMRR)
  - 사전 분석된 Pain Point 데이터베이스 (빈도·강도·niche별 필터링)
  - 경쟁사 기능 gap, 가격 불만 자동 추출
  - "I pay for" 발화 수집 기능 포함
  - Claude Code: `claude mcp add bigideasdb-mcp`
- **우리 스킬과 차이점**:
  - **데이터베이스 기반** (사전 수집/분석된 데이터) vs 우리는 **라이브 리서치** (매 조사마다 실시간)
  - "Third Door" 개념 없음 - 틈새 찾기보다 pain point 열람에 집중
  - NAICS 교차검증 없음
  - 적대적 검증 단계 없음
  - Kilzone 판별 없음
  - Audience-first 출발 없음 (주제를 직접 입력)

#### 2. reddit-research-mcp (Dialog)
- **유형**: MCP 서버
- **URL**: https://github.com/king-of-the-grackles/reddit-research-mcp
- **별점**: 127 stars
- **핵심 기능**:
  - 20,000+ 서브레딧 의미론적(semantic) 검색
  - 불만·기능 요청·이탈 경험 구조화
  - Sales Safari 방식: 불만/공백/우회 발화 추출 + 원문 URL 인용
  - Reddit 자격증명 불필요 (자동 인증)
- **우리 스킬 Stage 1과 거의 동일**
- **우리 스킬과 차이점**:
  - Reddit 전용 (우리는 Reddit+G2+Capterra+포럼 다중 소스)
  - 단일 기능 (Stage 1만) vs 우리는 전체 6단계 파이프라인
  - 오디언스 발굴/NAICS/지불증거/경쟁분석/판정 없음

#### 3. coreyhaines31/marketingskills (customer-research 스킬)
- **유형**: Claude Code 스킬
- **URL**: https://github.com/coreyhaines31/marketingskills
- **핵심 기능**:
  - "Sales Safari 방식" 명시: 불만/촉발사건/원하는 결과/대안/언어 추출
  - 디지털 워터링홀: Reddit, G2, LinkedIn, HN, YouTube 코멘트
  - JTBD 프레임워크, 경쟁 인텔리전스, VoC 발화 은행
  - 트리거: "customer research", "Reddit mining", "watering holes" 등
- **우리 스킬 Stage 1과 매우 유사**
- **우리 스킬과 차이점**:
  - 사용자가 조사할 제품/주제를 직접 입력해야 함 (idea-first)
  - 오디언스 발굴 없음, 지불 증거 검증 없음, 경쟁 분석 없음, 판정 없음

#### 4. zamesin/Next-Move-Theory (/nmt-market-research)
- **유형**: Claude Code 스킬
- **URL**: https://github.com/zamesin/Next-Move-Theory-Canon-and-Skills
- **핵심 기능**:
  - AJTBD 기반 시장 세분화 및 기회 평가
  - GO/NARROW/PIVOT 판정 출력
  - Quick 모드(인터넷 없음) + Deep 모드(웹 리서치 + 병렬 에이전트)
  - 시장 규모 산정 + 고객 Job 기반 세그먼트 점수화
- **우리 스킬과 차이점**:
  - 이미 가지고 있는 아이디어/제품을 평가하는 도구 (idea-first)
  - "Third Door" 개념 없음
  - 지불 증거 검증 없음, 킬존 판별 없음, 적대적 검증 없음

#### 5. MaxKmet/idea-validation-agents
- **유형**: Claude Code 에이전트
- **URL**: https://github.com/MaxKmet/idea-validation-agents
- **핵심 기능**:
  - 데스크 리서치 전용 (인터뷰 없음)
  - TikTok 트렌드 + Reddit pain points + X/Twitter + App Store + Google Trends 다중 소스
  - 경쟁사 1/3성 리뷰 마이닝으로 gap 발굴
  - TAM/SAM/SOM 삼각측량 추정
  - "rising-fast/rising/stable/declining" 트렌드 분류
- **우리 스킬과 차이점**:
  - 아이디어 입력 후 검증 (idea-first) vs 우리는 오디언스에서 출발
  - 지불 증거: 과거형/현재형 구분 없음
  - 킬존/적대적 검증/NAICS 없음

---

### 🟧 부분 유사 (1~2 단계 커버)

#### 6. mnemox-ai/idea-reality-mcp
- **유형**: MCP 서버
- **URL**: https://github.com/mnemox-ai/idea-reality-mcp
- **별점**: 290+ stars
- **핵심 기능**:
  - GitHub, HN, npm, PyPI, Product Hunt, Stack Overflow 스캔
  - 0-100 Reality Score + 트렌드 탐지 + 피벗 제안
- **한계**: "이미 존재하는가?" 경쟁 밀도만 체크 → 수요 검증·킬존·지불 증거 없음

#### 7. emotixco/claude-skills-founder
- **유형**: Claude Code 스킬 (12개)
- **URL**: https://github.com/emotixco/claude-skills-founder
- **핵심 기능**: /validate-idea (7차원 점수화), /competitor-matrix (포지셔닝 gap), /persona-gen
- **한계**: 아이디어 입력 필요, 데스크 리서치 데이터 소스 연결 없음

#### 8. iamzifei/show-me-the-money (/money-discover)
- **유형**: Claude Code 스킬 (25개 수트)
- **URL**: https://github.com/iamzifei/show-me-the-money
- **핵심 기능**: /money-discover (6 forcing questions + 5-filter eval + competitive intelligence)
- **한계**: 세부 방법론 미공개, idea-first로 추정

#### 9. ferdinandobons/startup-skill
- **유형**: Claude Code 스킬
- **URL**: https://github.com/ferdinandobons/startup-skill
- **핵심 기능**: 8단계 스타트업 전략 (시장 리서치, 경쟁 분석, 브랜드, 재무)
- **한계**: 아이디어 입력 필요, 30+ 산출물이나 자동 데이터 수집 연결 없음

#### 10. slavingia/skills (Minimalist Entrepreneur 기반)
- **유형**: Claude Code 스킬 (10개)
- **URL**: https://github.com/slavingia/skills
- **핵심 기능**: /find-community, /validate-idea, /processize, /first-customer
- **한계**: 개념 수준, 자동 데이터 수집 없음

#### 11. TAM-MCP-Server
- **유형**: MCP 서버
- **URL**: https://github.com/gvaibhav/TAM-MCP-Server
- **핵심 기능**: 28개 도구, BLS/Census/Fed/IMF/World Bank 등 8개 경제 데이터, TAM/SAM 계산
- **한계**: 시장 규모 계산에 특화 (발굴 단계 없음)

#### 12. neonwatty/reddit-market-research
- **유형**: Python CLI 도구
- **URL**: https://github.com/neonwatty/reddit-market-research
- **핵심 기능**: PRAW로 키워드·서브레딧 검색, 포스트 pain point 추출, JSON/CSV 출력
- **한계**: Claude Code 연동 가능하나 독립형 CLI, 단순 검색 기능

#### 13. GapScout (SaaS)
- **유형**: 독립 SaaS (MCP 아님)
- **URL**: https://gapscout.com
- **핵심 기능**: Amazon/Capterra/G2/Trustpilot/WP 리뷰 AI 분석, 경쟁사 약점 발굴
- **한계**: 리뷰 분석만, 오디언스 발굴·지불증거·킬존 없음

---

### 🟨 좁은 범위 (특정 마켓플레이스 전용)

| 도구 | 유형 | 범위 | URL |
|------|------|------|-----|
| itch-market-mcp | MCP | itch.io 게임 에셋 전용 | github.com/ochowei/itch-market-mcp |
| Webotee MCP | MCP | Amazon 셀러 전용 | webotee.com/amazon-product-research-mcp |
| Astro MCP Server | MCP | 앱스토어 ASO 전용 | github.com/TimBroddin/astro-mcp-server |
| etsy-oracle | GitHub | Etsy 전용 | github topics 검색 |
| Amazon Niche Finder (claudemarketplaces.com) | 스킬 | Amazon 전용 | 접속 미확인 |

---

### 🟦 인프라형 (리서치 도구로 조합 가능하나 단독 사용 불가)

| 도구 | 유형 | 역할 |
|------|------|------|
| Brave/Perplexity/Tavily/Exa MCP | MCP | 웹 검색 엔진 |
| Firecrawl/Playwright MCP | MCP | 페이지 스크래핑 |
| CB Insights MCP | MCP | 투자/펀딩 시장 인텔리전스 |
| Clootrack MCP | MCP | 고객 피드백 테마 분석 |
| VoltAgent market-researcher subagent | 서브에이전트 | 범용 시장 분석 |
| last30days-skill | 스킬 | Reddit/X/YT/HN 30일 트렌드 수집 |
| deep-research 스킬 | 스킬 | 범용 심층 리서치 보고서 생성 |

---

## 핵심 비교 분석: 우리 스킬 vs 유사 도구

### 기능 매트릭스

| 기능 | 우리 스킬 | BigIdeasDB MCP | reddit-research-mcp | customer-research 스킬 | NMT 스킬 | idea-validation-agents |
|------|----------|----------------|---------------------|------------------------|----------|------------------------|
| 오디언스-first 출발 | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| "Third Door" 개념 | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| 워터링홀 Pain 채굴 | ✅ | ✅(DB) | ✅ | ✅ | ❌ | ✅ |
| NAICS 교차검증 | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| 지불 증거 (과거형) | ✅ | ✅(일부) | ❌ | ❌ | ❌ | ❌ |
| 무덤 판별 | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| 킬존 판별 | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| 적대적 검증 | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| 6관문 최종 판정 | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| 진입 방향 구체화 | ✅ | ❌ | ❌ | ❌ | ✅(일부) | ❌ |
| 실시간 MD 로그 | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| 최신성 검증 | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| 공개목록 사용 금지 | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| 데이터 진실성 엄격 | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| 인터뷰 없이 데스크만 | ✅ | ✅ | ✅ | △ | ✅ | ✅ |
| 병렬 서브에이전트 | ✅ | N/A | N/A | ❌ | ✅(Deep) | ❌ |

### 우리 스킬만의 차별점 요약

1. **오디언스-first 출발**: 아이디어를 입력하는 게 아니라 "이미 온라인에 모여 이미 돈 쓰는 집단"에서 출발. 공급 편향을 원천 차단. 이 접근법을 구현한 도구 없음.

2. **"Third Door" 철학**: 빈 시장도 레드오션도 아닌, "붐비는 시장 속 공룡이 비운 구석"을 타겟. 이 개념을 파이프라인으로 구현한 MCP/스킬 없음.

3. **NAICS 6자리 교차검증**: 1,012개 산업 코드를 교차 검증해 편향된 후보 풀을 보정. 이를 구현한 도구 없음.

4. **적대적 검증 (Stage 3.5)**: 만족 글을 일부러 찾아 반증하는 단계가 필수 관문. 다른 도구에 없음.

5. **킬존 구조적/일시적 분류**: 공룡 부재 이유를 "구조적(해자) vs 일시적(킬존)"으로 분류. 다른 도구에 없음.

6. **지불 증거 품질 관리**: "I'd pay" (미래형) 불인정, "I pay for" (과거형)만 인정. 시점 YYYY-MM 기록 의무. 이 수준의 품질 기준을 가진 도구 없음.

7. **완전한 5단계 파이프라인**: 발굴 → 페인 채굴 → 지불 증거 → 경쟁 분석 → 적대적 검증 → 6관문 판정 → 진입 방향. 이 전체를 커버하는 단일 도구 없음.

8. **자기 개선 방지 규칙들**: "합리화 표", "satisficing 금지", "후보 체크박스 박제 (append-only)", "외부 주체 감사" 등 인지 편향을 구조적으로 차단하는 메타 규칙들. 다른 도구에 없음.

---

## 관련 시장 생태계 현황 (2026년 6월 기준)

- MCP 서버 총 수: 22,775개 (Glama 기준), 19,410개 (PulseMCP 기준)
- market research 카테고리: 전용 서버 매우 적음, 대부분 금융/SEC 데이터 분석
- Claude Code 스킬 마켓플레이스: agensi.io, claudemarketplaces.com, mcpmarket.com 등
- 스킬 마켓플레이스 월간 검색량: 21,000 → 400,000 (2년간 19배 성장)
- pain point / niche finding 특화 도구: 아직 초기 단계, 완성도 높은 도구 드뭄

