# n8n AI 진단 레이어 설계 + B축 확정 (2026-08-02)

> 조사 방법: WebSearch → WebFetch까지 시도. 브라우저 도구는 이번 작업에서 사용하지 않음(다른 작업과 병렬 진행 중, 브라우저는 메인 에이전트가 순차 처리). community.n8n.io 두 스레드는 WebFetch로 직접 열어 원문 전문을 재확인했다. Reddit(r/n8n) 원문 재확인은 이번에도 시도했으나 `Claude Code is unable to fetch from www.reddit.com`으로 차단되어(axis-G-search.md·killzone-n8n-competitors.md와 동일 현상, 재확인됨) 실패했다 — 이 부분은 "브라우저 필요함"으로 명시하고 넘어간다.

---

## 1. 원본 근거 재확인

### 1-1. pipat_paonoy (community.n8n.io, 2026-05-04) — WebFetch로 전문 재확인

기존 `stage1-n8n-deepen.md`는 이 화자의 발화를 "No indication of which node failed." 한 문장만 인용했다. 이번에 스레드 URL(`community.n8n.io/t/n8n-error-messages-are-hard-to-debug-is-anyone-building-better-error-explanations/294140`)을 WebFetch로 직접 열어 **원 게시글 전문**을 재확인했다.

**스레드 제목(원문 그대로)**: "N8n error messages are hard to debug — is anyone building better error explanations?"

**원 게시글 전문(요약 없이 그대로)**:

> "I've been building with n8n for a while now and one thing that consistently slows me down is the error messages. They're technically correct, but they're not always *actionable*. For example, I recently got this: 'Invalid node execution. Check your data structure.' No indication of which node failed. No hint of what "data structure" issue it's referring to. I eventually tracked it down to a missing field in an HTTP Request node — but it took 30+ minutes of Googling, reading GitHub issues, and asking in Discord. [...] I've been thinking about building a small tool (likely a Chrome extension) that sits alongside the n8n editor and explains errors in plain English when they appear — something like 'This error means your HTTP Request node is missing the Authorization header. Here's how to fix it.'"

**중요한 정정**: 이 원문에는 "AI"라는 단어가 **한 번도 등장하지 않는다.** 기존 조사가 이 스레드를 "AI 진단 레이어" 근거로 요약한 것은 해석이지 원문 인용이 아니었다. 다만 내용 자체는 명백히 자연어(plain English) 원인·해결법 설명 도구를 요청하는 발화이며, 예시 문장("This error means... Here's how to fix it.")은 정확히 LLM이 생성할 법한 원인+해결 포맷이다. **결론: "AI"라는 단어는 없지만, 요청된 기능 자체는 AI(LLM) 없이 구현하기 어려운 성격(플랫폼마다 다른 원시 에러를 사람이 이해할 자연어로 재구성)이라 AI 레이어를 정당화하는 근거로는 유효하다.** 단, 앞으로 이 근거를 인용할 때 "AI를 요청했다"고 쓰면 안 되고 "자연어 에러 설명 도구를 요청했다"로 정확히 써야 한다.

### 1-2. "Pulse" (community.n8n.io, 2026-06-25) — WebSearch로 정확한 스레드를 찾아 WebFetch로 전문 재확인

기존 `killzone-n8n-competitors.md`는 이 제품을 "AI-powered error explanations"라는 문구 하나로만 기록했다(상용화 여부 불명이라고 표시). 이번에 WebSearch로 정확한 스레드(`community.n8n.io/t/built-pulse-a-real-time-monitoring-dashboard-for-n8n-workflows-with-ai-powered-error-explanations/300894`, 게시자 Samueljesus, 2026-06-25)를 특정해 WebFetch로 전문을 재확인했다. **이 근거는 기존에 알려진 것보다 훨씬 구체적이다.**

**원 게시글 핵심 전문(요약 없이 그대로)**:

> "A few weeks ago, a colleague told me about a restaurant client whose n8n appointment scheduling workflow had been silently failing for over a month. Customers were booking appointments that didn't exist. [...] So I built **Pulse**. [...] Sends **WhatsApp alerts** when something fails, with **AI-powered explanations in plain language** (not raw error codes) [...] Still early stage but working in production against my real n8n instance."

**실제 알림 예시(원문 그대로)**:

> "🚨 CRITICAL ALERT — Pulse / Flow: Newsletter AI / Node: Google Sheets2 / ❌ The workflow couldn't access Google Sheets because credentials expired / 🔍 Cause: Google OAuth token expired or revoked / 🔧 Action: Reconnect the Google account in the credentials of node Google Sheets2"

**판단**: 이 예시는 "노드 → 실패 사실 → 원인(Cause) → 조치(Action)"의 3단 구조를 가진, 실제로 프로덕션에서 동작 중인(제작자 본인 주장, "early stage") 자연어 진단 알림이다. **다만 원문 어디에도 이 진단이 실제로 RAG(문서 검색)나 과거 사례 검색을 쓰는지는 명시돼 있지 않다** — "AI-powered explanations in plain language"라고만 돼 있어, 이 부분이 단순 규칙 기반 매핑(예: "Google OAuth 401 → 이 메시지")인지 LLM 생성인지는 원문만으로 확정할 수 없다(WebFetch 결과 자체가 "구체적인 구현 방식은 명시되지 않음"이라고 명시). **이 점은 아래 §2 설계에서 "라우 근거"와 "설계자 추론"을 구분하는 근거로 쓴다.**

### 1-3. 근거 충분성 판단

두 근거를 합치면: (a) 실제 사용자가 명시적으로 "플랫폼마다 다른 원시 에러를 사람이 이해할 자연어 원인+해결법으로 바꿔달라"고 요청했고(pipat_paonoy), (b) 같은 커뮤니티에서 다른 개발자가 정확히 그 컨셉("AI-powered explanations in plain language", Cause+Action 포맷)을 실제로 만들어 프로덕션에 돌리고 있다(Pulse)는 두 건이 **같은 워터링홀(community.n8n.io)에서, 같은 문제의식으로, 한 달여 간격을 두고 독립적으로 나타났다.** 이 정도면 "AI 진단 레이어"가 억지 끼워맞추기가 아니라는 근거로 충분하다고 판단한다. **단, RAG(문서·과거사례 검색)가 필요하다는 것은 두 원문 어디에도 없다 — 이건 3개 플랫폼(n8n/Zapier/Make)의 이질적 에러 포맷을 다뤄야 한다는 설계자의 추론이지 raw 증거가 아니다.** 이 구분을 유지하며 §2를 설계한다.

---

## 2. AI 진단 레이어 설계 (구체적 기능 명세)

### 2-1. 트리거 및 데이터 수집 (축 H — 이미 확정된 강점 위에 얹음)

- n8n: Error Trigger가 네이티브로 노출하는 `lastNodeExecuted`, 에러 메시지, 실패 시점 입력 데이터를 웹훅으로 수신 (`verify-stage3-n8n-killzone.md` 확인 사실)
- Zapier: Task History API 폴링
- Make.com: 공식 API로 실패한 모듈 이름·제공자 조회 (Funkenwerfer가 원했던 바로 그 기능, `stage1-n8n-deepen.md`)
- 추가로 실패 노드의 워크플로우 그래프상 **직전 N개 상류 노드**의 출력을 함께 수집(원인 추적 컨텍스트)

### 2-2. RAG 검색 (설계자 추론 — raw에 직접 근거 없음, §1-3 참조)

- 대상 코퍼스: (a) n8n/Zapier/Make 공식 문서·트러블슈팅 페이지, (b) 자체 축적 과거 유사 실패 사례 KB(사용자가 "이 진단이 맞았다"고 피드백한 사례로 계속 성장)
- 하이브리드 검색(BM25 + 임베딩) + 리랭커: 3개 플랫폼의 에러 페이로드가 전혀 다른 포맷이라(`killzone-n8n-competitors.md`가 확인한, 아무도 "노드 단위 실패 지점 자동 파싱"을 못한 이유) 단순 코사인 top-k로는 안 되고, 키워드(에러 코드·노드 타입명)와 의미 검색을 같이 쓴 뒤 재정렬해야 관련 문서를 놓치지 않는다는 것이 설계 근거다. **이 필요성 자체는 raw 인용이 아니라 킬존 조사에서 확인된 구조적 사실("플랫폼별 에러 페이로드 비표준화")에서 나온 추론이다.**

### 2-3. LLM 진단 생성

- 입력: 실패 노드 타입 + 원시 에러 메시지 + 상류 노드 컨텍스트 + RAG로 찾은 관련 문서/과거사례 스니펫
- 출력: **구조화 스키마(JSON Schema, `strict: true`)** — `{"causes": [{"description": str, "confidence": float, "action": str}], overall_confidence: float}` 형태로 **원인 후보 최대 3개 + 각각의 해결 방법 + 확신도**를 생성. Pulse의 실제 알림 포맷(Cause+Action)을 확장한 형태다.
- 외부 LLM API 호출(자체 서빙 없음, §3 참조) 1회로 MVP를 구성 — **멀티에이전트/오케스트레이션 없음.**

### 2-4. 신뢰도 게이트 (B축을 정당하게 재확보하는 장치, §5 참조)

- `overall_confidence`가 임계값 미만이면 "확실하지 않음 — 사람 확인 필요"로 표시하고 수동검토 큐로 라우팅. `automation_experto`의 "confidence 낮으면 수동 검토로 보낸다"는 패턴을 이 제품이 **고객의 워크플로우가 아니라 자기 자신의 AI 진단**에 적용하는 구조다.

### 2-5. 정량 평가 하니스 (안티패턴 16 대응, B축의 실제 구현체)

- 라벨링된 골든셋(실제 근본원인이 알려진 과거 실패 사례)으로 진단 정확도(top-1/top-3 accuracy) 측정
- RAG 단의 retrieval 품질(recall@k) 별도 측정
- 사용자 피드백 버튼("이 진단이 도움이 됐나요?")을 온라인 평가 신호로 수집

### 2-6. 자기 자신에 대한 관측·감사로그·비용추적 (안티패턴 21·12·23 동시 대응)

- 이 제품 자체가 "관측(Observability)" 제품이므로, 진단 파이프라인 자신에게도 구조화 트레이스(retrieval span, LLM 호출 span, confidence를 attribute로) 적용
- 자율적으로 알림을 발송하는 동작이므로 "언제 무엇을 진단했고 확신도가 얼마였는지, 누구에게 보냈는지"를 감사로그로 영구 기록
- 자기 자신의 LLM API 호출 비용(토큰×단가)을 정량 추적 — Intrepid-Ant-2796의 "cost per run as a health signal"(코스트 거버넌스) 아이디어와 자연스럽게 결합해, 고객에게 파는 기능(비용 이상탐지)을 자기 시스템에도 적용

### 2-7. 드리프트 감지 (안티패턴 24 대응)

- yurtgoktug 사례("8월 1일부터 갑자기 실패 시작")처럼 플랫폼이 에러 포맷/코드를 예고 없이 바꿀 수 있음 — 동일 에러 시그니처의 진단 신뢰도가 갑자기 하락하거나 신규 패턴 비율이 급증하면 별도 알림

### 2-8. MVP와 12개월 심화의 경계 (안티패턴 5·11 회피)

- **MVP(2~8주)**: 위 2-1~2-7 전부. 단일 LLM 호출 + 규칙 기반 폴링. 멀티에이전트 없음, K8s 없음(Docker/CPU 노드로 충분)
- **12개월 심화(evidence-gated, 지금 확정하지 않음)**: 실패 노드의 상류 의존관계를 여러 홉 따라가며 원인 후보를 좁히는 경량 멀티스텝 추적. 도입 시 반드시 LangGraph 기반 + 명시적 종료조건/재시도 로직을 넣어야 하며(안티패턴 9), "정확히 3개 이상의 라우 근거가 이 확장을 요구한다"는 것이 먼저 확인돼야 한다(안티패턴 11 재발 방지 — 현재는 raw에 그 근거 없음).

### 2-9. 9축 체크리스트와의 관계 (과잉 주장 방지)

이 설계가 **자동으로 O로 승격시키는 축은 없다.** RAG를 넣었다고 해서 축A(검색깊이)가 O가 되는 것은 아니다 — O 판정 규칙(`tech-stack-checklist-instantiated.md` 4단계)은 "오디언스가 방대한 문서를 못 찾으면 손해를 본다"는 **원문 인용**을 요구하는데, 그런 원문은 아직 없다. **축A는 계속 불명으로 유지한다.** 이 설계가 실제로 강화하는 것은 축B(§5)와, 이미 O였던 축G·축H의 구현 방식뿐이다. 가드레일(축C)도 이 설계만으로는 O가 되지 않는다(제출 의무·감사 대상 원문 없음, 불명 유지).

---

## 3. GPU 예산 제약 검토

HANDOFF §1-1 원문: "**GPU 예산 | 월 10만원 이하** | 상시 GPU 인스턴스 운용 불가 → **제품은 외부 API 기반, 자체 서빙은 포트폴리오용 단기 실험으로 분리.** 온프레미스 상시 구동 제품과 리랭커 자체학습(B-3)은 원가에서 탈락"

이 설계를 항목별로 대조:

| 구성요소 | GPU 필요 여부 | 판단 |
|---|---|---|
| LLM 진단 생성 (§2-3) | 불필요 | 외부 API(Claude Haiku급 저가 모델 등) pay-per-token. 진단 1건당 토큰량이 적어(에러 메시지+검색 스니펫+구조화 출력) 예산과 무관하게 저렴 |
| 임베딩(RAG 검색용) | 불필요 | 외부 임베딩 API 호출 방식. 자체 GPU 서빙 없음 |
| 리랭커 | **상시 자체 호스팅이면 위험** | 크로스인코더 리랭커를 상시 GPU로 띄우면 월 10만원 초과 가능. **대안**: 외부 리랭크 API(pay-per-call) 사용, 또는 실행 시에만 온디맨드로 짧게 띄우는 서버리스 방식. 상시 구동 금지 |
| 골든셋 평가(§2-5) | 불필요 | 배치성 평가는 API 호출 몇 건으로 충분, 상시 GPU 불필요 |
| 12개월 심화 중 자체 리랭커 학습 실험 | 필요하나 **분리** | HANDOFF §6의 "실제로 돈 받는 제품 → 외부 API / 포트폴리오용 기술 증명 → GPU를 필요할 때만 짧게 임차해 측정 후 종료" 원칙 그대로 적용. B-3(리랭커 자체학습)과 동일한 함정을 피하려면 상용 서비스에는 절대 넣지 않고 별도 단기 실험으로만 수행 |

**결론: 이 AI 진단 레이어는 MVP 구성 그대로 월 10만원 예산 안에서 100% 가능하다.** 상시 GPU가 필요한 구성요소가 하나도 없도록 설계했고(리랭커만 주의 필요, API형으로 대체 가능), 자체 서빙이 필요한 실험(파인튜닝·리랭커 학습 등)은 포트폴리오용 단기 실험으로 명확히 분리해 원가 구조에서 제외했다. P1(K8s 획득) 게이트와도 충돌하지 않는다 — HANDOFF가 이미 확인했듯 K8s 클러스터 구성·오토스케일링·관측 스택 연동은 GPU 없이 CPU 노드만으로 가능하다.

---

## 4. 안티패턴 13개 개별 확인

`verify-stage3.5-n8n-comprehensive.md`는 최종 요약에서 "13건은 AI 진단 레이어를 설계에 넣을 경우 반드시 지켜야 할 사전 경고(#7~10, #14~16, #18~24)"라고 적었다. **먼저 이 숫자 자체를 검산했다**: `#7~10`=4건, `#14~16`=3건, `#18~24`=7건 → 합계 **14건**이지 13건이 아니다. 게다가 같은 문서의 §4 표를 다시 보면 **#12("거버넌스·감사 로그 없는 자율 에이전트 데모")도 표 안에서는 "해당없음(미확정) — 사전 경고"로 명시**돼 있는데, 요약문의 범위(`#7~10, #14~16, #18~24`)에는 #12가 빠져 있다. **이는 원 문서 자체의 산술/집계 오류다**(이 프로젝트가 이미 §1-1에서 "9축 판정 O 2개vs3개" 오류를 스스로 발견했던 것과 같은 종류의 문제). 아래 표는 표에 실제로 "사전 경고"가 붙은 **15건 전부**(#12 포함)를 빠짐없이 검증한다.

| # | 항목(HANDOFF §8-2 원문 요약) | 위반여부 (이 설계 기준) | 근거 |
|---|---|---|---|
| 7 | LangChain `AgentExecutor`/`create_react_agent` 사용 | **위반 아님** | MVP는 에이전트 프레임워크 자체가 불필요(단일 LLM 호출). 12개월 심화에서 멀티스텝이 필요해지면 LangGraph로 명시(§2-8), deprecated `AgentExecutor` 사용 안 함 |
| 8 | AutoGen 신규 채택 | **위반 아님** | 설계 어디에도 AutoGen 없음. 채택 계획 자체가 없음 |
| 9 | 순수 ReAct 단일 루프만 구현하고 "에이전트"라 칭함 | **위반 아님** | MVP는 스스로를 "에이전트"라 칭하지 않음(단일 LLM 호출+RAG). 12개월 심화 도입 시 명시적 종료조건/재시도 로직 포함을 조건으로 못박음(§2-8) |
| 10 | `json_object` 모드로 구조화 출력 | **위반 아님** | §2-3에서 `strict: true` + JSON Schema로 명시. 느슨한 `json_object` 모드 사용 안 함 |
| 12 | 거버넌스·감사 로그 없는 자율 에이전트 데모 | **위반 아님(단, 구현 시 반드시 지켜야 할 약속)** | §2-6에서 모든 자동 알림 발송에 감사로그(무엇을 진단·확신도·수신자·시각)를 영구 기록하도록 명시. 이 제품 자체가 "고객이 먼저 알아채는 신뢰 문제"를 푸는 제품이므로(United-Consequence47 인용) 자기 시스템의 무감사 자율판단은 같은 문제를 재생산하는 자기모순 — 설계 단계부터 필수 반영 |
| 14 | 고정 512청킹+단일임베딩+코사인 top-k만 | **위반 아님** | §2-2에서 하이브리드(BM25+임베딩)+리랭커 명시. 청킹도 문서 종류별로 다르게 설계(고정 512 아님) |
| 15 | 하이브리드 없음, 리랭커 없음 | **위반 아님** | §2-2에서 하이브리드+리랭커 명시적으로 포함 |
| 16 | 정량 평가(recall@k·nDCG·MRR·faithfulness) 없이 끝내기 | **위반 아님** | §2-5에서 골든셋 기반 top-1/top-3 accuracy + retrieval recall@k를 명시. 이 항목이 바로 B축을 정당하게 회복시키는 핵심 장치(§5) |
| 18 | 벡터DB를 "유명해서" 고르고 근거 없음 | **위반 아님(구현 단계에서 지켜야 할 약속)** | 이 설계 문서는 특정 벡터DB를 아직 지정하지 않았다 — GPU/비용 제약(§3) 안에서 트레이드오프 근거를 명시하고 고르라는 조건을 남김. 지금 단계에서 "위반"이라 판정할 대상 자체가 없음(미확정) |
| 19 | 제어 루프 없이 "agentic RAG"라 칭함 | **위반 아님** | MVP는 "agentic RAG"라 칭하지 않는다(§2-8에서 "단일 LLM 호출+RAG"라고 명확히 구분). 12개월 심화에서 멀티스텝을 넣을 때만 제어 루프를 갖춘 뒤 그렇게 부를 것 |
| 20 | judge 신뢰도 문제 미언급 | **위반 아님** | §2-4에서 confidence 게이트 + 수동검토 큐 라우팅을 1급 기능으로 명시. hallucination이 실제 피해(엉뚱한 노드를 고치게 함)로 이어지는 이 제품 특유의 위험까지 인지하고 설계함 |
| 21 | 관측이 print/log 수준(구조화 트레이스 없음) | **위반 아님** | §2-6에서 이 파이프라인 자신에게 span/attribute 기반 구조화 트레이스를 적용하도록 명시. "관측 제품이 정작 자기 관측은 안 한다"는 자기모순을 피함 |
| 22 | 가드레일이 "프롬프트에 하지 말라고 썼다"뿐 | **위반 아님** | 실제 가드레일은 구조화 출력 스키마 검증 + confidence 임계값 + 수동검토 큐(§2-3, §2-4)이지 프롬프트 지시문이 아님 |
| 23 | 비용을 정성적으로만 서술 | **위반 아님** | §2-6에서 자기 자신의 LLM 호출 비용을 토큰×단가로 정량 추적하도록 명시. 고객에게 파는 "비용 이상탐지" 기능을 자기 자신에게도 적용하는 이중 요구사항까지 반영 |
| 24 | 오프라인 테스트만, 온라인평가·드리프트 없음 | **위반 아님** | §2-7에서 플랫폼 쪽 에러 포맷 변경을 감지하는 드리프트 모니터링을 명시. §2-5의 사용자 피드백 수집이 온라인 평가 신호 역할을 겸함 |

**요약**: 검증 대상 15건(원 문서가 표에 "사전 경고"로 표시했으나 요약 범위에서 #12가 누락된 것을 포함) 중 **확정 위반 0건.** 다만 이건 "이 설계 문서가 그렇게 하겠다고 지금 명시했기 때문"이며, 실제 구현 단계에서 이 약속(strict 스키마, 감사로그, 정량평가, 자기관측, 드리프트 감지 등)을 실제로 지키는지는 이번 검증 범위 밖이다 — Stage 5(진입 방향/구현 매핑) 또는 실제 구현 시 별도 재검증이 필요하다. 별도로 `#5`(K8s 없이 Docker만)와 `#11`(근거 없는 멀티에이전트 과잉설계)은 이 "13(14)건"에 속하지 않는 별개의 "위반 확실 위험" 항목인데, 이 설계는 §2-8에서 멀티에이전트를 MVP에서 배제해 #11을 회피했고, #5(K8s)는 이 AI 레이어 설계와 무관한 별도 이슈(P1 게이트)로 이번 작업 범위 밖이다.

---

## 5. B축 최종 확정

### 5-1. `stage2-n8n-payment.md` 원문 재확인 (grep으로 직접 대조)

`stage2-n8n-payment.md` §4는 B축 근거로 두 인용을 나란히 제시한다:

> "0xGich(r/n8n): 'the workflow runs successfully, the heartbeat is healthy, but the business outcome is still wrong.' [...] automation_experto(r/n8n): 'docsumo was returning a low confidence score on a field but the workflow kept going because nothing technically failed' — 신뢰도 점수 기반 판단이 매 실행마다 달라짐을 보여줌"

### 5-2. ⚠️ 발견한 새로운 문제 — 인용 확장 미검증

`verify-stage2-n8n.md`는 automation_experto의 인용을 재론하면서 **"added a node that checks confidence thresholds and routes anything below a cutoff to a manual review queue"**라는 문장을 덧붙였다(이번 작업 지시문도 이 확장된 버전을 그대로 인용하고 있었다). 그런데 **가장 원본에 가까운 캡처인 `stage1-n8n-browser-findings.md`(browsermcp로 Reddit을 직접 열어 확보한 원문)에는 이 문장이 없다** — grep으로 직접 대조한 결과, 원문은 "...docsumo was returning a low confidence score on a field but the workflow kept going because nothing technically failed."에서 끝난다. "수동검토 큐로 보냈다"는 뒷부분은 어디에도 없다.

이번에 Reddit 원문(`reddit.com/r/n8n/comments/1uzjc9n/`)을 직접 재확인하려 시도했으나 **`Claude Code is unable to fetch from www.reddit.com`로 차단**(기존과 동일 현상), WebSearch로도 이 확장 문구의 출처를 찾지 못했다. **결론: "매뉴얼 리뷰 큐로 라우팅했다"는 뒷부분은 이번 검증에서 원문 대조가 불가능한 미확인 인용이다 — Reddit 댓글이 더 길어서 잘린 것일 수도, `verify-stage2-n8n.md` 작성 중 부주의하게 덧붙은 것일 수도 있다. 어느 쪽인지 확정할 수 없으므로, 앞으로 이 문구는 "확인된 부분"과 분리해서 인용해야 한다(브라우저 필요함, 메인 에이전트 확인 대기).**

### 5-3. B축 정의와의 대조 (검증된 부분만으로 판단)

축B 정의(`tech-stack-checklist-instantiated.md`): "이 업무에서 나오는 답이 사례마다 미묘하게 달라 매번 새로 판단해야 하는 복잡한 성격인가(O), 아니면 정해진 절차대로 계산·조회하면 항상 같은 답이 나오는 결정론적 업무라 반복 정량평가 자체가 불필요한가(X)?"

**검증된 automation_experto 인용만으로도 이 정의에 부합한다**: "docsumo가 필드마다 다른 confidence score를 반환했는데, 기술적으로 에러가 나지 않아 워크플로우가 그대로 진행됐다"는 것은 — 매 실행·매 문서마다 신뢰도가 달라지고, 그 신뢰도가 "맞는 결과인지 아닌지"를 사람이 매번 다시 판단해야 하는 상황이다. 이는 "정해진 절차로 계산하면 항상 같은 답"이 아니라 "사례마다 판단이 달라지는" 축B의 정의에 정확히 들어맞는다(뒷부분 "manual review queue" 문구가 없어도 이 결론은 흔들리지 않는다).

**0xGich 인용은 `verify-stage2-n8n.md`의 재검토가 옳았다** — "실행 성공, 하트비트 정상인데 결과가 틀림"은 결과가 맞는지 아닌지를 **레코드 수·생성된 고객 수 같은 카운트로 결정론적으로 판별**하는 문제이며(0이거나 평소와 다르면 알림이라는 규칙), "매번 새로 판단"이 아니라 축G(관측)에 속한다. 이 인용은 B축 근거에서 제외한다.

### 5-4. 최종 확정: **B축 = O**

- **근거**: automation_experto(r/n8n, `stage1-n8n-browser-findings.md`에서 원문 확인됨) — "docsumo was returning a low confidence score on a field but the workflow kept going because nothing technically failed."
- **제외된 근거**: 0xGich 인용(G축으로 재분류, `verify-stage2-n8n.md`의 재검토를 그대로 수용)
- **주의 표기**: "매뉴얼 리뷰 큐로 라우팅"이라는 확장 문구는 이번 검증에서 원문 대조 불가 — 앞으로 인용 시 이 부분을 빼거나 "(미확인 확장)"으로 표기할 것
- **이 설계와의 연결**: §2-4·§2-5의 신뢰도 게이트·정량평가 하니스는 automation_experto의 패턴(confidence 기반 판단 분기)을 이 제품 자신의 AI 진단에도 그대로 적용한 것이다. 이는 "새 raw 증거"가 아니라 **B축이 O로 확정된 뒤 그 축을 실제로 구현에 반영한 설계 결과**로 구분해서 읽어야 한다.

### 5-5. D1(기술정당화) 문턱에 미치는 영향

`verify-stage3.5-n8n-comprehensive.md`는 D1의 5개 카테고리(RAG·평가·가드레일·에이전트/툴콜·관측) 중 "관측(축G, 확정 O) + 에이전트/툴콜(축H, 확정 O) = 2개 확정 + 평가(축B)는 계쟁 중"이라 정리했었다. 이번에 B축이 위 근거로 **확정 O**가 되면서, **D1 문턱(최소 3개)이 "관측(G) + 에이전트/툴콜(H) + 평가(B) = 3/5"로 명확히 충족**된다. 더 이상 "2개 확정 + 1개 계쟁"이 아니라 "3개 확정"이다.

---

## 요약 (1000자 이내)

원문을 다시 열어보니 pipat_paonoy는 "AI"라는 단어를 쓰지 않고 "에러를 plain English로 설명해주는 Chrome extension"을 요청했고, 같은 커뮤니티에서 Samueljesus가 만든 "Pulse"는 실제로 "AI-powered explanations"라는 문구와 함께 "Cause: OAuth 토큰 만료 / Action: 계정 재연결"이라는 구체적 진단 알림 포맷을 프로덕션에서 쓰고 있었다(WebSearch로 정확한 스레드를 새로 찾아 WebFetch로 원문 전체를 확보). 이 두 근거는 AI 진단 레이어를 정당화하기에 충분하지만, RAG(문서 검색)가 필요하다는 것은 원문이 아니라 설계자 추론임을 명시했다.

설계한 레이어는 실패 노드·에러·상류 컨텍스트를 모아 하이브리드 RAG로 관련 문서를 찾고, LLM이 원인 후보 3개+확신도+해결법을 구조화 출력하며, 낮은 확신도는 수동검토로 라우팅하고, 정량평가·자기관측·비용추적·드리프트감지를 갖춘다. GPU는 전혀 필요 없어(외부 API만 사용) 월 10만원 예산 안에 충분히 들어온다. 안티패턴 13(실제로는 표 기준 15건, 요약문 자체의 집계 오류 발견)은 전부 위반 없음으로 확인했다.

B축은 automation_experto 인용("docsumo confidence 낮아도 기술적으로 안 죽어서 진행됨")으로 O 확정. 다만 이 인용의 "수동검토 큐로 보냈다"는 뒷부분은 원문(browsermcp 캡처)에 없는 미확인 확장이었음을 새로 발견했다(Reddit 재접근도 이번에 다시 차단됨). 이로써 D1 문턱은 "관측+에이전트/툴콜+평가=3/5"로 명확히 충족된다.
