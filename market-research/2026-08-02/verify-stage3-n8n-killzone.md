# n8n Stage3 킬존 — 독립 검증 및 watchflow.io 통합 (2026-08-02)

조사 방법: WebSearch → WebFetch → curl(RDAP/헤더 직접 확인) 순으로 진행. 브라우저 도구(browsermcp)는 이번 세션에서 별도 호출 없이도 WebFetch/curl로 필요한 1차 소스 대부분에 도달했음. 도달 실패 항목(G2/Capterra 개별 페이지 403 등)은 아래 "조사 한계"에 명시.

---

## 경쟁사별 재확인

| 경쟁사 | 가격 | 기능범위 | 활동성/제3자 검증 |
|---|---|---|---|
| **YieldCue** | Solo $19 / Starter $99 / Pro $299/mo (에이전시 명시 타겟) | "watches the outcome, not the run" — 워크플로우 끝단 아웃컴 계약(heartbeat/zero-output/threshold). **노드 단위 추적 없음. "hang" 감지 문구 없음**(재확인: 원문에 "hang"이 있다고 볼 만한 실제 카피 없음 — 이전 grep은 JS 코드의 우연한 substring 매치였을 가능성, 이번 재조회에서 기능 문구 자체를 재확인한 결과 hang 언급 없음) | 도메인 등록 ~2026-06(신생, 2개월). ProductHunt 리스팅 없음. G2/Capterra/Trustpilot 전무. 재확인 결과 원 판정과 동일 |
| **FlowPulse** | Free / Pro $10 / Scale $30/mo | "automation agencies, Zapier/Make consultants, freelancers, n8n builders with client-facing workflows"를 정확히 타겟 명시. 기능: **missing run · failed run · long run duration**(=워크플로우 단위 hang 성격 감지는 실제로 있음 — 원 킬존 파일이 "hang 감지가 전혀 없다"고 한 것은 다소 과장/부정확, 정정 필요). **노드 단위 추적은 여전히 없음** | ProductHunt 재확인(WebFetch, producthunt.com/products/flowpulse): **업보트 68 · 리뷰 0건("No reviews yet") · Day Rank #43** — 동일하게 재확인됨. 홈페이지는 여전히 "4.9·210+ operators, 1,200+ workflows monitored, 38k silent failures caught"를 게시 중 — **자사주장 vs 제3자 데이터 모순 재확인, 변동 없음** |
| **Gnosis** | 무료(5개 자동화까지), 상업화 계획 불명 | n8n/Zapier/Make 오류를 통합해 Slack 채널로 집계, "known flaky" 억제 기능. **제작자(Fuwobiri_Michael)가 커뮤니티 스레드에서 직접 명시: "Gnosis only sees platform-reported run status per automation, not per-node"** — 노드 단위 미지원을 제작자 스스로 확인 | community.n8n.io 게시일 2026-07-21(스레드 URL: community.n8n.io/t/built-a-dashboard-that-watches-n8n-error-workflows-alongside-zapier-and-make-after-my-own-error-workflows-alert-got-lost-in-the-noise/304069). 커뮤니티 반응 긍정적이나 상용 서비스 아님, 개인 사이드 프로젝트 |
| **watchflow.io (신규 통합)** | Free($0,heartbeat 3개) / Starter $19 / Pro $49 / Business $99/mo | "people who build the automation, but answer to a client... for it"(정확히 이 타겟). 기능 3종: ①Silent-failure alerts(하트비트, 정상 스케줄 학습) ②Performance Transparency(처리량 집계, "성공했지만 0건 처리" 감지) ③Instant Incident Alerting("특정 오류 메시지 + 실패한 실행으로의 직접 링크"). **노드 단위 추적 없음**(홈페이지 기능 설명 전체 재확인 결과 node/step 레벨 문구 전무) — ③이 "정확한 실행"으로의 링크를 제공하지만 이는 n8n 자체 실행 로그 페이지로의 링크일 뿐, watchflow가 자체적으로 노드를 파싱·표시하는 것이 아님. **명시적 hang/stuck-mid-execution 감지 문구도 확인 안 됨**(끝나지 않은 실행이 아니라 "예정된 실행이 안 옴"만 감지) | 별도 launch 집계 사이트(whatlaunched.today) 확인: 출시일 **2026-02-25**(~5개월), 업보트 **6개**, 도메인 평가 **10/100("신흥 프로필")**. **ProductHunt 리스팅을 찾지 못함**(검색된 "Watchflow" PH 결과는 전혀 다른 제품 — Warestack의 GitHub 거버넌스 도구, 동명이물이므로 혼동 주의). G2/Capterra/Trustpilot 검색에서도 이 제품 특정 데이터 없음(WebFetch 직접 접근은 403으로 실패, WebSearch로도 발견 못함 → "부재 확인"이 아니라 "미검증"으로 표기) |

### 조사 중 추가로 발견된 동일 틈새 경쟁자 (원 두 파일 모두에 없던 것들)

이번 검증 과정에서 최소 **3개 추가 경쟁자**가 같은 시기(2026년)에 같은 틈새에서 발견됨 — 킬존이 원 조사보다 더 붐벼 있음을 시사:

- **OpsVeritas** (community.n8n.io 게시 2026-05-23): "polls your self-hosted or cloud n8n every 3 minutes, detects failed and **stale** workflows instantly" — uptime%, MTTR, run history, audit log 대시보드. **stale(멈춤 유사) 감지는 있으나 노드 단위 추적 언급 없음**. 커뮤니티에서 6~7월 한 달간 활발한 기술 토론(Rory_Hayes, cadence_flows 등) 확인됨 — 이 4개 도구 중 커뮤니티 내 실질 반응이 가장 활발.
- **FlowMetr** (g2.com/sellers/flowmetr 존재 — WebFetch 403으로 리뷰 수·평점 직접 확인은 실패): n8n/Make/Zapier 통합, "run longer than expected"(장기실행=hang 유사), inactive 감지. **G2 셀러 페이지가 실제 존재한다는 사실 자체가 이 그룹 중 가장 강한 제3자 플랫폼 등록 신호**(단, 리뷰 내용은 미검증).
- **FlowGuard** (peerpush.com/p/flowguard 확인): "connects via API, monitors last execution timestamp"—순수 타임스탬프 기반, 노드/hang 세분화 없음. PeerPush 평점 4.0/5(리뷰 1건), 좋아요 25개, "Trending Now" 배지.

---

## watchflow.io 통합 재평가 (핵심)

**결론: watchflow.io는 killzone 파일이 "여전히 비어있다"고 주장한 서브니즈(정확히 어느 노드가 왜 실패했는지 + 멈춤 상태 감지)를 커버하지 못한다.**

근거:
1. 홈페이지 전체 텍스트(Pricing/How it works/FAQ 제목까지 전부 재확인)에서 "node", "step" 단위로 실패 지점을 특정한다는 문구는 전혀 없음. 세 가지 핵심 기능(silent-failure alert / performance transparency / instant incident alerting) 모두 **워크플로우 전체 단위**의 성공·실패·처리량을 다룸.
2. n8n 공식 워크플로 템플릿(n8n.io/workflows/14988)의 "Instant Incident Alerting" 설명 — "오류 메시지 + 실패한 실행으로의 직접 링크"는 **n8n이 이미 네이티브로 제공하는 실행 로그(Executions 탭)에 대한 링크**일 뿐이며, watchflow가 독자적으로 어느 노드인지 파싱해서 알림 본문에 표시한다는 근거는 없음. 즉 "watchflow가 노드 단위 분석을 한다"는 결론은 근거 부족.
3. 참고로 n8n의 Error Trigger는 이미 네이티브로 `lastNodeExecuted` 필드를 노출한다(n8n 공식 문서·커뮤니티 확인) — 즉 "어느 노드가 실패했는가"라는 **원시 데이터 자체는 n8n 플랫폼에 이미 존재**하며, 문제는 "이걸 크로스플랫폼(n8n+Zapier+Make)으로 파싱해서 코드 한 줄 없이 알림에 자동 표시해주는 상용 제품이 없다"는 패키징의 공백이지, 데이터 자체의 공백이 아니다. 이 구분은 이번 검증에서 새로 명확해진 지점.
4. **활동성도 다른 3개와 동급의 신생 사이드 프로젝트 수준**(출시 5개월, 소규모 launch 집계 사이트에서 업보트 6개, 도메인 평가 10/100, ProductHunt/G2/Capterra 검증 데이터 전무) — "결정적 지불 증거"(stage2 판정)라는 지위는 **가격표가 존재하고 정확한 타겟 문구를 쓴다는 점에서는 유효**하지만, "이미 이 니즈를 완전히 채운 지배적 경쟁자"로 격상할 근거는 없다. stage2의 "지불 증거로 최강"이라는 평가와, "이 니즈가 채워졌다"는 킬존 판정은 별개의 질문이며 후자는 기각됨.

**따라서 watchflow.io 통합 이후에도 killzone 파일의 "빈 구석 있음(노드 단위 실패 지점)" 결론은 뒤집히지 않는다 — 오히려 hang/stall 감지 쪽 결론만 일부 수정이 필요하다** (아래 최종 판정 참고).

---

## 최종 킬존 판정 (빈구석 유지/축소/소멸)

**서브니즈를 둘로 쪼개서 각각 별도 판정한다** — 원 킬존 파일이 이 둘을 뭉뚱그린 것 자체가 부정확했음이 이번 검증에서 드러남.

### (A) "행(hang)/장시간 무응답 감지" → **부분 축소 (완전 빈구석 아님, 축소됨)**
- FlowPulse("long run duration"), OpsVeritas("stale workflow 감지, 3분 폴링"), FlowMetr("run longer than expected") **3개 벤더가 이미 워크플로우 단위 hang 유사 감지를 명시적으로 광고 중**. 원 킬존 파일이 "hang 감지는 두 벤더 어디에도 없다"고 한 서술은 **부정확했음 — 정정.**
- 단, 이들 모두 워크플로우 전체가 예정보다 오래 걸리는지만 보고, "그 워크플로우 안에서 정확히 어느 노드가 멈춰있는지"까지는 특정하지 못함(확인된 자료 범위 내에서는).

### (B) "정확히 어느 노드가, 왜 실패했는지" (노드 단위 실패 지점) → **여전히 빈 구석 (킬존 파일의 결론 유지, watchflow.io 포함 7개 경쟁사 전부 재확인)**
- YieldCue·FlowPulse·Gnosis·watchflow.io·OpsVeritas·FlowMetr·FlowGuard **7개 경쟁사 전부**, 확인 가능한 범위에서 **워크플로우/실행(run) 단위 이상탐지**에 머물러 있고, 노드/스텝 단위로 "N번 노드가 X 이유로 실패"를 자동 파싱·표시하는 제품은 하나도 확인되지 않음.
- Gnosis 제작자가 직접 "not per-node"라고 명시한 것이 가장 강한 증거.
- 단, 이 공백이 "기술적으로 불가능해서"가 아니라 "n8n이 이미 `lastNodeExecuted`를 노출하는데도 아무도 이를 크로스플랫폼으로 패키징하지 않아서"라는 점은 진입 시 유의해야 할 뉘앙스 — 데이터는 있고 패키징만 없는 얕은 공백일 수 있어, 차별화가 "우리만 할 수 있다"가 아니라 "누구나 할 수 있지만 아무도 안 했다"는 schlep 성격에 가깝다.

### 최근 n8n 공식 커뮤니티 언급 재확인
"How do you monitor n8n workflows in production and detect failures early?"(2026, 최근 활발 스레드, 페이지 2까지 존재) 원문 재확인 결과 **YieldCue·FlowPulse·Gnosis·watchflow.io·FlowMetr 5개 브랜드 중 단 하나도 언급/추천되지 않음** — 실제 n8n 운영자들 사이에서 이 7개 벤더의 유기적 인지도·도달은 사실상 0에 가깝다. 이는 킬존 파일의 원 판정("커뮤니티 인지도 없음")과 정확히 일치, 재확인됨.

---

## 조사 한계 (명시)

- G2(g2.com/sellers/flowmetr), PeerPush 내부 상세 리뷰 페이지 일부, Capterra/Trustpilot 개별 페이지는 WebFetch 시도 시 403으로 직접 열람 실패. 브라우저 MCP로 재시도는 이번 검증 범위·시간상 생략 — **FlowMetr의 실제 G2 리뷰 수·평점은 미검증**으로 남김(추측 금지, "G2 셀러 페이지 존재"까지만 확인 사실로 기재).
- watchflow.io의 G2/Capterra/Trustpilot 부재는 "검색으로 못 찾음"이지 "확실히 없음"은 아니므로 "미검증"으로 표기(원 stage2 파일도 이 구분을 명확히 하지 않았던 점을 이번에 보완).

---

## 요약 (1000자 이내)

4개(YieldCue·FlowPulse·Gnosis·watchflow.io) 전부 재확인 완료, FlowPulse의 "자사 4.9·210+ vs PH 리뷰 0건" 모순도 재확인 그대로 유지(업보트68·리뷰0·43위). watchflow.io는 정확히 이 오디언스("클라이언트에게 답해야 하는 자동화 빌더")를 겨냥한 $0~99/월 제품이 맞지만, 홈페이지 전체를 재확인한 결과 노드 단위 실패 지점도, 명시적 hang 감지도 제공하지 않는다 — 다른 3개와 동일하게 워크플로우/실행 단위 아웃컴 모니터링일 뿐이며, "결정적 경쟁자"로 격상할 근거는 없다. 오히려 검증 중 OpsVeritas·FlowMetr·FlowGuard 3개를 추가로 발견해 이 틈새는 원 조사보다 더 붐벼 있다(최소 7개 동시기 진입자). 서브니즈를 쪼개 재판정하면: (A) 행/장시간 감지는 이미 3개 벤더(FlowPulse·OpsVeritas·FlowMetr)가 커버 중이라 원 킬존 파일의 "완전 공백" 서술은 부정확했고 축소됨. (B) "정확히 어느 노드가 왜 실패했는지" 자동 파싱·표시는 7개 전부(Gnosis 제작자 본인이 "not per-node" 명시) 커버 못함 — 이 부분은 여전히 빈 구석. 다만 n8n이 이미 `lastNodeExecuted`를 네이티브로 노출하므로 이는 "데이터가 없는 공백"이 아니라 "아무도 패키징 안 한 schlep성 공백"이다. 최근 n8n 공식 커뮤니티 스레드에서 5개 브랜드 모두 전혀 언급되지 않아 실사용자 인지도는 사실상 0. **결론: 완전 킬존은 아니지만, "아웃컴/heartbeat 모니터링 SaaS"로 무차별 진입하면 최소 7개와 충돌한다. 포지셔닝을 "노드 단위 실패 지점 자동 파싱(크로스플랫폼)"으로 확실히 좁혀야 하며, 이는 기술적 해자가 얕은 schlep 기회이므로 빠른 실행·배포 채널(정확히 이 커뮤니티 스레드들)이 곧 차별화다.**
