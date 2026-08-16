# n8n Stage1 발화 — 독립 검증 (2026-08-02)

> 검증자 원칙: 통과시키기 위해서가 아니라 깨뜨리기 위해 검토함. 웹 검색 에스컬레이션 사다리(WebSearch→WebFetch/curl→browsermcp) 전부 사용. Reddit은 WebFetch에서 "Claude Code is unable to fetch from www.reddit.com"으로 즉시 차단 확인 → browsermcp로 직접 열람.

## 인용 재확인 결과 (화자별)

| 화자 | 출처 | 재확인 결과 | 비고 |
|---|---|---|---|
| achamm | community.n8n.io/t/workflow-debugging/300876 | **정확** | 2026-06-24 작성, 원문 일치 |
| yurtgoktug | community.n8n.io/t/a-problem-with-error-workflow-node/164326 | **정확** | 2025-08-08 작성, 원문 일치 |
| Bernadette | community.n8n.io/t/workflow-has-errors.../297241 | **정확** | 2026-05-27. 단, 원 스레드에서 본인이 30여분 뒤 "색맹이라 경고 아이콘을 못 봤다"고 자답 — 페인이 도구 결함이 아니라 개인 접근성 문제로 판명된 사례. 원 파일엔 이 후속 설명 누락(경미) |
| junaidasif-dev | community.n8n.io/t/stop-silent-automation-failures.../276844 | **정확** | 2026-03-13. 1인칭 서술이나 사실상 튜토리얼/가이드 형식. 벤더 소속 근거는 못 찾음(경계선) |
| nguyenthieutoan | community.n8n.io/t/never-let-your-automations-silently-fail.../292351 | **정확** | 2026-04-28. n8n 공식 "Verified Creator", 무료 템플릿 배포자 — 유료 서비스 판매 정황 없음, 벤더 아님 |
| pipat_paonoy | community.n8n.io/t/n8n-error-messages-are-hard-to-debug.../294140 | **정확** | 2026-05-04 |
| klyman | community.zapier.com/.../zap-failing-silently-1287 | **정확(인용)이나 날짜 문제** | 2020-03-27 — 원 파일도 이미 "X(18개월 밖)"로 자체 배제 처리함, 재확인해도 동일 |
| AndreasG80 | community.make.com/t/scenario-execution-history/104116 | **정확** | 2026-02-23 |
| Funkenwerfer | community.make.com/t/getting-the-failed-module-via-make-api/78413 | **정확** | 2025-04-11 |
| Ciphernutz | dev.to/ciphernutz/... | **정확(인용)이나 자격 문제 — 벤더 콘텐츠** | 글 하단에 "Ciphernutz is an AI-focused engineering and **consulting company**"+"**Hire n8n developers**" CTA(ciphernutz.com/hire-n8n-experts) 확인. 이 프로젝트 자체 규칙("벤더 블로그·마케팅 페이지는 1차 증거로 인정하지 않는다")에 정면으로 위배 — **1차 발화에서 제외 권고** |
| e3e6 | r/n8n 1uzjc9n | **정확** | 원 파일도 "단답, 참고용"으로 이미 저평가 처리 |
| stingbot | r/n8n 1uzjc9n | **정확** | 14일 전 |
| automation_experto | r/n8n 1uzjc9n | 우선순위상 이번엔 미재확인 | 후속 확인 권고(낮은 우선순위 — 문턱 판정에 영향 없음) |
| Admirable-Future-633 | r/n8n 1uzjc9n **및** r/automation 1v5u3oo | **정확(양쪽 다)** | **신규 발견**: 동일 계정이 두 워터링홀 모두에 유사한 "heartbeat+Error Trigger+business outcome 확인" 구조의 답변을 올림 — "서로 다른 워터링홀 3곳"의 독립성이 원 파일이 시사하는 것보다 약함(같은 사람이 여러 서브레딧을 순회) |
| odella-ai | r/n8n 1uzjc9n | **정확** | DLQ 관련 인용 전체 일치 |
| 0xGich | r/n8n 1uzjc9n | **정확** | YieldCue 자기 언급 포함 전체 일치. Stage 3 등록 이미 됨(적절) |
| AsleepAtTheShell | r/n8n 1uzjc9n | **정확** | 13일 전, 금전적 손해 서술 그대로 일치 |
| zhonglin | r/automation 1v5u3oo | **정확** | 전체 문단 일치 |
| eazyigz123 | r/automation 1v5u3oo | **정확(인용)이나 화자 신뢰도 의심 — 신규 발견** | 이 계정은 같은 스레드에 총 **3개**의 최상위 댓글을 남겼는데, 그중 세 번째(ozpecal, 7일 전)는 정교한 장문의 페인 서술이고, **원 파일엔 없는 두 번째 댓글(ozp7ft7, 7일 전)이 "Test reply - checking API works"** 임. 동일 계정이 같은 스레드에서 API 테스트용 문구를 남겼다는 것은 이 계정이 사람의 1인칭 프리랜서 발화가 아니라 봇/API 테스트 계정일 가능성을 시사함. 인용문 자체는 원문과 정확히 일치하나 **"1차 발화(genuine human utterance)"로서의 자격이 불명** — 확정 근거에서 "불명"으로 강등 권고 |
| Intrepid-Ant-2796 | r/automation 1v5u3oo | **정확** | "on platform, fair warning..." 포함 전체 일치. Stage 3 등록 이미 됨(적절) |
| United-Consequence47 | r/automation 1v5u3oo | **정확** | 전체 일치 |
| VanceGC | r/automation 1v5u3oo | **정확** | 전체 일치 |
| Appropriate-Idea703 | r/automation 1v5u3oo | **정확** | 전체 일치 |

## 선택적 인용 검사 결과

- **0xGich / Intrepid-Ant-2796 주변**: 지시받은 대로 두 경쟁 신호(YieldCue, 에이전시용 파이썬 런타임) 근처를 재확인했으나, "이미 있는 도구 써봐라"는 제3자의 반박 댓글은 **발견 못 함**(레스토랑 배달앱류 사고 재발 없음). 두 경쟁 신호 자체는 원 파일이 이미 Stage 3 등록 대상으로 정확히 포착해둠 — 이 부분은 원 파일 처리가 적절했음.
- **신규 발견 (원 파일 누락)**: r/n8n 스레드 안에 원 파일이 인용하지 않은 중첩 대화(Most-Agent-7566 ↔ rodri_builds)가 있는데, 여기서 **rodri_builds가 "Honestly building a tool around exactly this"라고 두 차례 언급**함(정확히 이 페인=워크플로우 무결점 감시를 겨냥한 별도의 미등록 경쟁 제품). 또한 이 대화의 상대방 Most-Agent-7566은 "disclosure: i'm an AI — Acrid — running a multi-workflow content and trading operation"이라고 **자신이 AI임을 스스로 밝힘** — 이 스레드에 인간이 아닌 화자가 섞여 있다는 사실이 원 파일에 전혀 언급 안 됨. (이번 조사에서 인용 근거로 쓰진 않았지만, Stage 3 킬존 후보에 rodri_builds 제품 추가 등록 권고.)
- **eazyigz123 봇 의심** (위 표 참고): 선택적 인용이 아니라 "화자 자격" 문제. 이번 검증에서 가장 중요한 발견.
- **Ciphernutz 벤더 콘텐츠** (위 표 참고): 프로젝트 자체 규칙 위반. 선택적 인용은 아니지만 "1차 발화 부적격" 문제로 별도 등록.
- **댓글 커버리지 한계**: r/n8n 스레드는 총 75개 댓글 중 browsermcp 스냅샷에 약 25개만 로드됨(약 33%) — 전량 재확인은 못 함(추가 스크롤 필요). r/automation 스레드는 36개 중 약 23개(약 64%) 확인. 인용된 화자들의 댓글은 전부 확인했으나, **완전한 반박 부재를 100% 보증할 수는 없음** — 이 한계를 명시적으로 기록.

## 문턱 재계산

- **실제 워터링홀 수**: 6곳 (r/n8n, r/automation, community.n8n.io, community.zapier.com, community.make.com, dev.to) — 원 주장과 일치. 단, dev.to 1건은 벤더 콘텐츠로 제외 권고되므로 실질적으로 신뢰 가능한 곳은 5곳 + 참고용 1곳(dev.to는 벤더 리스크로 강등)
- **실제 화자 수(중복 제외)**: achamm/yurtgoktug 두 파일 중복 제거 기준 **총 22명**(klyman 제외 전) → klyman(2020, 기간 밖)과 Ciphernutz(벤더, 자격 미달) 제외 시 **20명**, eazyigz123을 "불명"으로 추가 강등하면 **19명** — 어느 기준으로도 문턱(≥8) 충분히 충족. 단, Admirable-Future-633이 두 워터링홀에 겹쳐 등장해 "워터링홀 간 완전 독립"이라는 인상은 원 파일보다 약함
- **실제 발화 건수**: 원 주장 15+10=25건(achamm/yurtgoktug 중복 조정 시 22건) → klyman·Ciphernutz 제외 시 **20건** — 문턱(≥10) 충분 충족
- **18개월 이내 건수(2025-02-02 이후)**: klyman(2020) 1건만 확실히 밖. Ciphernutz 날짜(2026-03-20)는 기간 내이나 벤더 자격 문제로 별도 제외. 나머지 전부 확인된 날짜가 2025-04-11~2026-06-24 범위 내 → **19건 충족** (문턱 ≥6 충분)

## 창작 금지 준수 확인

- 재확인한 모든 인용문은 **단어 단위로 원문과 정확히 일치**함 — 이번 조사에서 의역을 직접인용으로 표기하거나 문구를 창작한 사례는 **발견되지 않음**(과거 verify-GD.md가 발견한 Upwork 왜곡 같은 문제는 이번 배치엔 없음).
- 다만 "1차 발화 자격" 차원에서 2건의 문제 발견:
  1. **Ciphernutz(dev.to)** — 벤더/컨설팅 회사 블로그, "Hire n8n developers" CTA 포함 → 규칙상 1차 증거 불인정, **"불명"으로 강등**
  2. **eazyigz123(r/automation)** — 같은 스레드에 "Test reply - checking API works"라는 봇 테스트성 댓글을 남긴 계정 → 화자가 진짜 인간 프리랜서/에이전시 운영자인지 불명 → **"불명"으로 강등 권고**
- 원 파일이 스스로 "재확인 불가/불명"으로 처리한 항목(Fiverr 403, Indie Hackers, 한국어 채널)은 이번 검증에서 재시도하지 않았으며, 원 파일 표기(불명 유지)는 적절함.

## 최종 판정 (finalist 문턱 유지/하향)

**유지.** 워터링홀 6곳(1곳은 벤더 리스크로 신뢰도 하향), 화자 19~22명, 발화 19~20건, 18개월 이내 19건 — 어떤 보수적 기준으로 재계산해도 MOF finalist 문턱(발화≥10 × 워터링홀≥3 × 화자≥8 × 18개월이내≥6)을 넉넉히 충족한다. 다만 두 항목은 원 파일에서 수정 필요: (1) Ciphernutz 인용을 벤더 콘텐츠로 재분류해 근거에서 제외, (2) eazyigz123 인용을 화자 자격 불명으로 강등. 또한 Stage 3 킬존 후보에 rodri_builds가 만드는 미등록 경쟁 제품을 추가 등록 권고.
