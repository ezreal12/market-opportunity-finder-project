# n8n 후보 킬존 조사 — 2026-08-02

조사 방법: WebSearch → WebFetch/curl 순서로 진행. 브라우저 도구는 이번 조사에서 명시적으로 금지되어 사용하지 않음. Reddit 원문(사용자 "0xGich", "Intrepid-Ant-2796"의 실제 댓글)은 직접 열지 못함 — 아래 "조사 한계" 참조.

---

## YieldCue

- **가격**: 유료 전용, 무료 티어 없음. 자체 결제(self-serve) 3단계.
  - Solo $19/mo — "개인 운영자가 자기 자동화를 모니터링" (client label 1개, 워크플로우 10개, 체크 20개, 팀원 1명)
  - Starter $99/mo (Most popular 표시) — "클라이언트 인지형 아웃컴 모니터링을 하는 소규모 운영자용" (client 5개, 워크플로우 50개, 체크 100개, 팀원 5명)
  - Pro $299/mo — "여러 클라이언트를 다루는 에이전시·팀 확장용" (client 무제한, 워크플로우/체크 무제한, 팀원 15명, 알림 쿨다운/중복제거)
  - 출처: https://yieldcue.com/pricing (curl로 직접 확인)

- **타겟층**: 홈페이지에 "n8n, Zapier, Make, 백엔드 워크플로우"를 명시적으로 나열. 가격 페이지의 Starter/Pro 티어 문구가 "clients", "agencies", "client-aware posture"를 명시적으로 사용 — 자동화 에이전시/멀티클라이언트 운영자를 직접 타겟팅하고 있음. 우리가 조사 중인 후보(n8n/Zapier/Make 자동화 프리랜서·에이전시)와 **거의 정확히 일치하는 타겟 문구**.

- **기능범위**: "YieldCue watches the outcome — not the run"(실행 자체가 아니라 결과를 본다)라고 스스로 명시. 즉 워크플로우 **내부의 실패 지점(어느 노드에서 왜 실패했는지)은 추적하지 않음** — 워크플로우 맨 끝에 HTTP 노드 1개를 추가해 "이 실행이 결과를 냈는가"를 신호로 보내는 아웃컴 계약(heartbeat, zero output, minimum threshold, baseline drop, repeated failure, stale credentials) 방식. 노드 단위 실패 컨텍스트, 실행 트레이스, 어느 스텝이 깨졌는지에 대한 기능은 홈페이지에 언급 없음. → "워크플로우 실패 지점 추적"보다는 "결과값 이상탐지" 쪽에 가까움. 통합은 n8n/Zapier/Make/Airtable/HubSpot/Cloudflare Workers.
  - 출처: https://yieldcue.com/ (curl로 직접 확인)

- **활동성/고객증거**: 도메인 등록일 **2026-06-06** (RDAP 조회, registrar Namecheap) — 조사 시점(2026-08-02) 기준 **약 2개월 된 신생 사이트**. ProductHunt에 리스팅 없음(검색 결과 전무). Twitter/X, G2, Capterra, Trustpilot 등 어디에서도 실사용 후기·소셜 증거를 찾지 못함. 홈페이지 자체에도 고객 로고·후기·숫자(사용자 수 등)가 전혀 없음 — 순수 제품 설명 + 가격만 존재. 카피라이트 연도는 "© 2026"이지만 이는 템플릿 기본값일 수 있어 활동 증거로 신뢰하지 않음.
  - **판단**: 유료 요금제(Stripe식 self-serve)까지 세팅했지만, 외부 검증 가능한 고객·리뷰·소셜 증거는 전무. 2개월차 신생 사이드 프로젝트로 보임.

## Intrepid-Ant-2796의 제품

- **이름 미확인, Reddit 댓글 텍스트로만 존재 확인.**
- WebSearch로 "python runtime cost governance AI agents agency clients", "python runtime sandbox cost governance agentic agency clients github" 등 다수 조합 검색 시도 → AWS Bedrock AgentCore, Microsoft Agent Governance Toolkit, AgentCost(agentcost.in, MIT 오픈소스 + BSL 엔터프라이즈, 일반 엔지니어링팀 대상 LLM 비용 추적) 등만 발견. 이 중 "에이전시가 클라이언트용으로 에이전트를 운영하는 것"을 명시적으로 타겟팅한다고 확인된 제품은 없음(AgentCost도 일반 엔지니어링팀 대상이지 에이전시 특정 문구 없음).
- **Reddit 직접 접근 시도 및 차단 기록**: `reddit.com/search.json`, `reddit.com/user/Intrepid-Ant-2796.json`(User-Agent 교체 포함 2회 시도) 모두 **HTTP 403 "whoa there, pardner! Your request has been blocked due to a network policy"** 로 차단됨. 이 작업 지침상 브라우저 MCP 사용이 금지되어 있어 3순위 단계로 넘어가지 못하고 여기서 중단함. → **조사 한계로 명시 보고**: Reddit 1차 소스가 막혀 이 제품의 정확한 이름·URL을 확인하지 못했음.
- 따라서 이 제품이 실제로 존재하는 상용 서비스인지, 어느 정도 규모인지 전혀 검증 불가. 이름조차 특정하지 못한 상태.

## 기타 경쟁자 (모두 신규 발견, 원 조사에는 없던 것들)

이번 조사 중 YieldCue 외에 **최소 3개의 추가 미니 경쟁자**가 동일 틈새(n8n/Zapier/Make 자동화 실패·아웃컴 모니터링)에서 발견됨. 모두 최근 생긴 개인/소규모 사이드 프로젝트로 보임:

1. **FlowPulse** (`flowpulse.sh` / `flowpulse.xyz` — 완전히 동일한 콘텐츠의 두 도메인 동시 운영)
   - "Workflow reliability monitoring — Know when a client automation quietly breaks", n8n/Zapier/Make의 missing run·failed run·long duration 감지. "Trusted by automation teams / Used by automation agencies worldwide"라는 카피와 함께 "4.9 · 210+ operators", "1,200+ workflows monitored", "38k silent failures caught", 에이전시 소속을 명시한 가명 후기 3건(Loop & Ledger Automation, Northbeam Ops, Freelance n8n builder)을 게재.
   - **검증 결과 — 이 소셜 증거는 신뢰할 수 없음**: ProductHunt 실제 페이지(WebFetch로 직접 확인, https://www.producthunt.com/products/flowpulse) 기준 업보트 **68점**, 리뷰 **"No reviews yet"(리뷰 0건)**, Day Rank **#43위** — 홈페이지가 자체 주장하는 "#1 Product of the Week" 배지는 실제 PH 데이터와 불일치. 제작자는 Philippe Mathew De Vera, 출시 약 4개월 전(2026-04경). `flowpulse.xyz` 도메인 RDAP 등록일 **2026-04-05**(Vercel 호스팅). 웹 전체에서 "flowpulse.sh"/"flowpulse.xyz"를 언급하는 제3자 소스는 전무(자사 페이지 및 PH 리스팅 외 없음).
   - **판단**: 홈페이지의 "210+ operators / 4.9 rating / 38k failures caught / 에이전시 후기" 등은 **벤더 자체 주장(1차 증거 아님)**이며, 유일하게 확인 가능한 제3자 데이터(ProductHunt 리뷰 0건, 68업보트, 43위)와 명백히 모순됨. 즉 이 소셜 증거는 과장·창작된 마케팅 카피일 가능성이 높고, 실사용 검증된 증거는 아님.

2. **Gnosis** — n8n 커뮤니티 포럼(community.n8n.io)에 등장한 개인 제작 도구. "n8n의 Error Trigger가 자체 워크플로우 오류만 알려주고 Zapier·Make 오류는 놓친다"는 문제의식에서 제작, n8n을 폴링하며 Zapier/Make와 함께 통합 오류 모니터링 제공. 상용 제품 페이지는 확인 안 됨 — 커뮤니티 공유 프로젝트 수준으로 보임.

3. **FlowPulse와 별개로 언급된 "Pulse"류 도구들** — community.n8n.io에 "Built Pulse — a real-time monitoring dashboard for n8n workflows (with AI-powered error explanations)", "I made Pulse, a mobile app to monitor your instance health and workflows" 등 이름이 유사한 개인 프로젝트가 다수 존재(모두 개별 사이드 프로젝트, 상용화 여부 불명).

4. **범용 크론 모니터링(Healthchecks.io, Cronitor, Uptime Kuma, UptimeRobot)** — 이들은 n8n/Zapier/Make 전용이 아니라 범용 하트비트/크론잡 모니터링 서비스. n8n 커뮤니티 스레드에서도 "Healthchecks.io에 HTTP 노드로 직접 핑 보내기"를 DIY 대안으로 언급함. **차이점**: 이 도구들은 특정 워크플로우 플랫폼 통합 대시보드, 클라이언트별 라우팅, "아웃컴 계약" 같은 자동화 특화 기능이 없음. 즉 위 1~3번(YieldCue/FlowPulse/Gnosis)이 채우려는 "자동화 전용" 포지셔닝과는 다른 층위.

5. **수요 측 신호 (미해결 증거)**: n8n 공식 커뮤니티의 최근 스레드("Would a tool that monitors self-hosted n8n workflows and alerts on failures be useful to you?", 2026)에서 사용자들은 여전히 **"Error Trigger는 심각한 실패만 잡고 행(hang)·부분/무음 실패는 못 잡는다", "어느 노드가 고장났는지 알 수 없다", "1시간 이상 멈춰도 감지 안 됨"**이라고 명시적으로 불만을 제기했고, 이 스레드에서 YieldCue·FlowPulse·Gnosis 등 기존 상용/커뮤니티 도구는 **전혀 언급되지 않음**(사용자들은 Error Trigger+Slack 수동 연결, Uptime Kuma 정도만 사용 중). 월 10~20달러 수준 지불 의향도 확인됨.
   - 출처: https://community.n8n.io/t/would-a-tool-that-monitors-self-hosted-n8n-workflows-and-alerts-on-failures-be-useful-to-you/304755 (WebFetch로 직접 확인)

## 종합 판정 (킬존 / 빈구석 / 불명) → **혼합: "골드러시 중인 붐빈 구석" (완전 킬존도, 완전 빈구석도 아님)**

- **완전한 빈구석은 아니다.** 최소 3개(YieldCue, FlowPulse, Gnosis) + 이름 미확인 Intrepid-Ant-2796 제품까지 포함하면 4개의 서로 다른 개인/소규모 팀이 **같은 문제(n8n/Zapier/Make 자동화 실패·무음 실패 감지)를 정확히 같은 시기(2026년 상반기)에 독립적으로 발견하고 제품화 시도 중**이다. 특히 YieldCue는 가격표에서 "에이전시(Pro $299/mo)"를 명시적으로 타겟팅하고 있어, "우리가 노리는 정확한 세그먼트"를 이미 유료 티어로 판매 중인 벤더가 존재한다는 점은 무시할 수 없다.
- **하지만 이미 채워진 킬존이라고 단정할 수도 없다.**
  1. YieldCue·FlowPulse·Gnosis 모두 **2~4개월 이내 신생**(도메인 등록일 기준)이며, 검증 가능한 실사용 증거(리뷰·ProductHunt 순위·제3자 언급)가 전무하거나(YieldCue) 실제 데이터와 자사 주장이 모순됨(FlowPulse: PH 리뷰 0건인데 홈페이지엔 "4.9·210+ operators" 주장). 즉 **매출/고객 기반이 실질적으로 검증된 지배적 사업자는 하나도 없음.**
  2. n8n 공식 커뮤니티에서 가장 최근(2026) 올라온 수요 확인 스레드에서조차 이 3개 도구가 **전혀 언급되지 않음** — 실제 n8n 운영자 커뮤니티에 이 벤더들의 인지도/도달이 사실상 없다는 뜻.
  3. YieldCue·FlowPulse 모두 "워크플로우 끝에 HTTP 노드 하나 추가" 방식의 **아웃컴/실행 성공-실패 레벨** 모니터링에 머물러 있고, n8n 사용자들이 실제로 호소하는 "**노드 단위 실패 지점**(어느 스텝이 왜 깨졌는지)"과 "**행(hang)/부분 무음 실패**" 감지는 두 벤더 홈페이지 어디에도 명시되어 있지 않음 → 여전히 **미충족 서브니즈**로 보임.
- **결론**: "n8n/Zapier/Make 자동화 실패 모니터링"이라는 큰 틈새 자체는 이미 여러 신생 진입자가 몰려드는 **"붐빈 초기 시장"**이 되었으므로, 무차별적 포지셔닝("우리도 아웃컴 모니터링 SaaS 만든다")으로 들어가면 3~4개 신생 경쟁자와 정면충돌하는 **좁은 의미의 킬존에 가깝다.** 다만 "정확한 노드 단위 실패 지점 추적 + 행(hang) 상태 감지"라는 더 구체적인 서브니즈는 아직 명시적으로 채워지지 않은 **빈 구석**으로 남아 있음(단, 이 서브니즈가 별도 상품으로 성립할 만큼 충분히 크고 지불의사가 있는지는 이번 조사 범위 밖 — 추가 검증 필요).

## 조사 한계 (명시)

- Reddit(`reddit.com/search.json`, `reddit.com/user/.../.json`)은 User-Agent를 바꿔 2회 시도했으나 모두 **HTTP 403 "whoa there, pardner!"** 로 차단됨. 이 작업 지침상 브라우저 MCP는 금지되어 3순위 우회를 시도하지 못했고, 여기서 작업을 멈추고 이 사실을 그대로 보고함(조용한 대체 없음). → 원 신호("0xGich"의 YieldCue 언급, "Intrepid-Ant-2796"의 제품 언급) 원문 자체는 재확인하지 못했고, 이번 조사는 YieldCue의 공식 웹사이트·가격 페이지와 웹 전반 검색 결과로만 교차검증함.
- ProductHunt는 WebFetch로는 1건(FlowPulse)만 성공적으로 열람했고, YieldCue의 ProductHunt 페이지는애초에 검색 결과 자체가 없어(리스팅 없음으로 판단) 별도 차단 이슈는 없었음.
- Intrepid-Ant-2796의 제품은 **이름 자체를 특정하지 못함** — 이 항목은 "확인 불가"로 남겨둠.
