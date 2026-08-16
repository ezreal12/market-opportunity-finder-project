# n8n/Zapier/Make 자동화 운영자 — Stage 1 깊이보강 (2026-08-02)

## 조사 방법
- WebSearch → WebFetch 순서로 진행 (브라우저 도구는 이번 작업에서 사용 안 함 — 메인 에이전트가 별도로 브라우저 작업 수행 중)
- 채널: community.zapier.com, community.make.com, dev.to, indiehackers.com, LinkedIn/Twitter(WebSearch만), 한국어 채널(브런치·티스토리·디스콰이엇·커리어리)
- 기존 확정 근거(community.n8n.io, achamm/yurtgoktug)에 더해 **동일 워터링홀(n8n 공식 포럼) 내 추가 화자 4명**과 **신규 워터링홀 3곳(Zapier 커뮤니티, Make 커뮤니티, dev.to)**에서 발화를 추가 확보함

## 신규 발화 목록

| # | 화자 | 날짜 | 워터링홀 | 원문 인용 | 18개월 이내 |
|---|---|---|---|---|---|
| 1 | achamm (기존 확정) | 2026-06-24 | community.n8n.io | "if youre chasing an actual failure, go to the Executions tab, open the failed run and hit Debug in editor" | O |
| 2 | yurtgoktug (기존 확정) | 2025-08-08 | community.n8n.io | "a specific HTTP Request node in another workflow has been consistently failing since August 1st" / "144 executions both failed and successful" | O |
| 3 | Bernadette | 2026-05-27 | community.n8n.io | "it comes back with two errors, but it doesn't say or show on my workflow what those issues are" (출처: community.n8n.io/t/workflow-has-errors-but-n8n-doesnt-say-what/297241) | O |
| 4 | junaidasif-dev | 2026-03-13 | community.n8n.io | "You've built the 'perfect' automation... Then, you get that message or that client... 'Hey, why hasn't this updated since Tuesday?' You check n8n. 500 failed executions." (출처: community.n8n.io/t/stop-silent-automation-failures-set-up-an-instant-error-alert-system-in-n8n/276844) | O |
| 5 | nguyenthieutoan (Jay Nguyen) | 2026-04-28 | community.n8n.io | "One thing I learned after deploying several production n8n workflows: errors don't always announce themselves. They just disappear silently, and you find out when a client asks why their leads stopped coming in." (출처: community.n8n.io/t/never-let-your-automations-silently-fail-the-error-handling-pattern-i-use-for-every-deployed-workflow/292351) | O |
| 6 | pipat_paonoy | 2026-05-04 | community.n8n.io | "No indication of which node failed." (출처: community.n8n.io/t/n8n-error-messages-are-hard-to-debug-is-anyone-building-better-error-explanations/294140) | O |
| 7 | klyman | 2020-03-27 | community.zapier.com | "appears to be failing to fire in specific occasions with no notes in the history. How can I either ensure that it doesn't fail, or shows that it failed so I can retrigger?" (출처: community.zapier.com/how-do-i-3/zap-failing-silently-1287) | X (2020년, 문턱 밖) |
| 8 | AndreasG80 | 2026-02-23 | community.make.com | "since some time when i have a look in previous runs (even new ones from the same day) i often dont see every modules output" / "Sometimes modules are even invisible - path to or from the module is visible but the module itself is not" (출처: community.make.com/t/scenario-execution-history/104116) | O |
| 9 | Funkenwerfer | 2025-04-11 | community.make.com | "Does anyone know of a possibility to get the name / provider of the Module that exactly failed in an execution?" (출처: community.make.com/t/getting-the-failed-module-via-make-api/78413) | O |
| 10 | Ciphernutz | 2026-03-20 | dev.to | "a workflow silently breaks... you find out about it only three days later when a client complains" (출처: dev.to/ciphernutz/n8n-error-handling-best-practices-stop-letting-silent-failures-break-your-business-1j8h) | O |

**참고**: #1, #2는 이미 이전 조사(axis-G-search.md, verify-GD.md)에서 원문 재확인 완료된 기존 확정 근거. 이번 작업에서 신규로 추가 확보한 것은 #3~#10 (8건).

## 문턱 달성 현황

- **1차 발화 건수**: 10/10 — 충족
- **서로 다른 워터링홀**: 4/3 (community.n8n.io, community.zapier.com, community.make.com, dev.to) — 충족 (초과 달성)
- **서로 다른 화자**: 10/8 (achamm, yurtgoktug, Bernadette, junaidasif-dev, nguyenthieutoan, pipat_paonoy, klyman, AndreasG80, Funkenwerfer, Ciphernutz) — 충족 (초과 달성)
- **18개월 이내 발화(2025-02-02 이후)**: 9/6 (klyman 1건만 2020년으로 제외) — 충족 (초과 달성)

**결론: finalist 문턱(1차 발화 ≥10 × 워터링홀 ≥3 × 화자 ≥8 × 18개월 이내 ≥6) 전부 충족.**

## 시도했으나 실패/불명 처리한 것

- **dev.to jbhflow "Idempotency and Circuit Breakers in n8n"**: WebFetch 2회 모두 HTTP 404 (URL 자체는 WebSearch에 존재하나 페이지 접근 불가). 원문 인용 확보 못 함 → 최종 목록에서 제외 (미포함, 억지로 안 채움)
- **dev.to syednoor760dev "6-Dimension Production-Readiness Checklist"**: 원문에 "Something went wrong. When? What triggered it? What data was involved?"라는 진단 어려움 서술은 있으나, 1인칭 실경험 고백이라기보다 일반 체크리스트 서술로 판단되어 **1차 발화로 계상하지 않음** (판정 보수적으로 처리)
- **Indie Hackers(indiehackers.com)**: n8n 관련 포스트 다수 검색됐으나(워크플로우 베스트 프랙티스, 무료 템플릿 모음 등) "실패 지점을 추적해야 한다"는 1차 발화 원문은 발견 못 함 — **워터링홀로 채택 못 함**
- **한국어 채널(브런치·티스토리·디스콰이엇·커리어리)**: 다양한 검색어로 재시도했으나 실사용자의 1차 발화는 확보 못 하고 SEO 콘텐츠 마케팅 글(Blocktalker, HowtoAI, n8n-docs.infograb.net 등 벤더/에이전시성 글)만 나옴 → **불명 처리, 억지로 O 판정 안 함**

## 브라우저 필요해서 못 본 곳

- **Fiverr gig 페이지**: WebFetch에서 HTTP 403 차단 (기존 verify-GD.md에서도 동일하게 확인됨) — 브라우저 필요함
- **LinkedIn 공개 게시물**: WebSearch로는 개별 게시물 본문에 접근 불가(로그인 요구 다수) — 실무자 개인 발화 원문 확보 못 함, 브라우저 필요함
- **Twitter/X 공개 트윗**: WebSearch로 관련 트윗 원문(스레드 형태 개별 트윗)을 직접 못 찾음 — 검색 결과가 주로 n8n 공식 문서/블로그로 수렴, 브라우저(또는 X 자체 검색)로 재시도 필요함
