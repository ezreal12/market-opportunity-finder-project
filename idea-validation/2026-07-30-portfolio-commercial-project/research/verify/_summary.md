> ## ⚠️ 읽기 전 주의 2가지 (2026-07-30 인수 담당)
>
> **1. 맨 아래 "Phase G 검증 총괄"의 `G-0 게이트 판정: 병행`은 폐기된 결론이다.**
> 의뢰인이 직접 반박해 뒤집혔다. 최신 결론은 `../_최종브리핑.md` 브리핑 3, 상세는 [`../_ERRATA.md`](../_ERRATA.md) E-7·E-8.
> 검증 로그는 "그 시점에 그렇게 판정됐다"는 기록이므로 값 자체는 보존한다.
>
> **2. Phase D만 유일하게 검증을 통과하지 못했다.**
> 8라운드를 돌았으나 한 번도 ALL PASS를 못 했고 "3라운드 진전없음"으로 자동 승인된 뒤 수동 정정됐다. 다른 Phase(B+C·E·F·G)는 모두 ALL PASS.
> → **334건 공고 DB의 카테고리 분류는 7차례 재분류를 거친 사람 판단이 섞인 값**이다. 분류에 크게 의존하는 결정 전에는 원본 `../03_공고DB.csv`를 다시 볼 것.
> (단 인수 담당의 재계산에서 최종 CSV 수치는 문서 값과 일치함이 확인됐다 — 수동 정정은 제대로 적용됐다.)
>
> **3. 아래 "최종 CSV 행수(집계 시점): 378"은 중복 제거·재분류 이전 값이다.** 최종은 **334행**이다.

---

## Phase B+C 검증 총괄 (B+C)

- 최종 상태: ALL PASS (round 6)
- 라운드별 이력: [{"round":1,"verifier":"V-B","allPass":false,"fixable":3},{"round":1,"verifier":"V-C1","allPass":false,"fixable":2},{"round":1,"verifier":"V-C2 (논리 검증)","allPass":false,"fixable":4},{"round":2,"verifier":"V-B","allPass":false,"fixable":1},{"round":2,"verifier":"V-C1","allPass":false,"fixable":3},{"round":2,"verifier":"V-C2 (논리 검증)","allPass":false,"fixable":1},{"round":3,"verifier":"V-B","allPass":true,"fixable":0},{"round":3,"verifier":"V-C1","allPass":true,"fixable":0},{"round":3,"verifier":"V-C2","allPass":false,"fixable":1},{"round":4,"verifier":"V-B","allPass":false,"fixable":2},{"round":4,"verifier":"V-C1 (정합성 검증)","allPass":true,"fixable":0},{"round":4,"verifier":"V-C2","allPass":false,"fixable":1},{"round":5,"verifier":"V-B","allPass":true,"fixable":0},{"round":5,"verifier":"V-C1","allPass":true,"fixable":0},{"round":5,"verifier":"V-C2","allPass":false,"fixable":1},{"round":6,"verifier":"V-B","allPass":true,"fixable":0},{"round":6,"verifier":"V-C1","allPass":true,"fixable":0},{"round":6,"verifier":"V-C2","allPass":true,"fixable":0}]

## Phase D 검증 총괄

- 최종 상태: 3라운드 진전없음 — 미해결 항목 남긴 채 승인
- 최종 CSV 행수(집계 시점): 378
- 라운드별 이력: [{"round":1,"verifier":"V-D1","allPass":false,"fixable":4},{"round":1,"verifier":"V-D2","allPass":false,"fixable":7},{"round":2,"verifier":"V-D1","allPass":false,"fixable":1},{"round":2,"verifier":"V-D2","allPass":false,"fixable":4},{"round":3,"verifier":"V-D1","allPass":false,"fixable":2},{"round":3,"verifier":"V-D2","allPass":false,"fixable":1},{"round":4,"verifier":"V-D1","allPass":false,"fixable":2},{"round":4,"verifier":"V-D2","allPass":false,"fixable":2},{"round":5,"verifier":"V-D1","allPass":false,"fixable":1},{"round":5,"verifier":"V-D2","allPass":false,"fixable":1},{"round":6,"verifier":"V-D1","allPass":false,"fixable":1},{"round":6,"verifier":"V-D2","allPass":false,"fixable":2},{"round":7,"verifier":"V-D1","allPass":false,"fixable":1},{"round":7,"verifier":"V-D2","allPass":false,"fixable":2},{"round":8,"verifier":"V-D1","allPass":false,"fixable":2},{"round":8,"verifier":"V-D2","allPass":false,"fixable":5}]

## Phase D 사후 수동 정정 (7차, 워크플로우 외부)

- 배경: V-D 검증 루프가 round 8에서 3라운드 연속 진전없음으로 정체 판정되어 미해결 항목을 남긴 채 자동 승인됨(V-D_final.md §4 참조).
- round 8 findings 중 정량적 raw 근거가 명확한 항목을 메인 세션이 직접 CSV/통계 문서에 반영함(Bash/python으로 CSV 직접 수정, LLM 재작성 없이 결정론적 처리):
  - 카테고리 경계사례 9건 재분류 (아이제라 오산/컴앤휴먼→llm_app, 소너비스/디아이랩2건/디에스→ml_eng, 이자/아파트너스→llm_app, 엠에이치엔씨티→ml_eng)
  - mlops 와따에이아이(344290) 기술스택 4개 항목 누락 보완
  - 경쟁지표 필드(wanted like_count, jobkorea 지원자수) 110건 — raw에 근거 없음이 확인되어 "확인불가"로 정정 (jumpit developerInterviewsCount는 유효하여 유지)
- 최종 카테고리별 건수: llm_app 64, ai_backend 62, ml_eng 90, search_rec 46, mlops 57, ondevice 15 (합계 334)
- 미해결로 남은 항목: 없음 (round 8 findings 전부 반영). 03_공고DB_통계.md 0절 32~35항에 상세 기록.

## Phase E 검증 총괄

- 최종 상태: ALL PASS (round 3)
- 트랙A: 잡코리아 30건, DART 30건
- 트랙B(브라우저): 20/20곳 처리
- 라운드별 이력: [{"round":1,"verifier":"V-E1","allPass":false,"fixable":1},{"round":1,"verifier":"V-E2","allPass":true,"fixable":0},{"round":1,"verifier":"V-BR","allPass":true,"fixable":0},{"round":2,"verifier":"V-E1","allPass":false,"fixable":1},{"round":2,"verifier":"V-E2","allPass":false,"fixable":1},{"round":2,"verifier":"V-BR","allPass":true,"fixable":0},{"round":3,"verifier":"V-E1","allPass":true,"fixable":0},{"round":3,"verifier":"V-E2","allPass":true,"fixable":0},{"round":3,"verifier":"V-BR","allPass":true,"fixable":0}]

## Phase F 검증 총괄

- 최종 상태: ALL PASS (round 6)
- 라운드별 이력: [{"round":1,"verifier":"V-F1","allPass":false,"fixable":3},{"round":1,"verifier":"V-F2","allPass":false,"fixable":1},{"round":2,"verifier":"V-F1","allPass":true,"fixable":0},{"round":2,"verifier":"V-F2","allPass":false,"fixable":2},{"round":3,"verifier":"V-F1","allPass":true,"fixable":0},{"round":3,"verifier":"V-F2","allPass":false,"fixable":1},{"round":4,"verifier":"V-F1 (재계산 검증)","allPass":true,"fixable":0},{"round":4,"verifier":"V-F2 (논리)","allPass":false,"fixable":1},{"round":5,"verifier":"V-F1","allPass":false,"fixable":1},{"round":5,"verifier":"V-F2","allPass":true,"fixable":0},{"round":6,"verifier":"V-F1 (재계산 검증)","allPass":true,"fixable":0},{"round":6,"verifier":"V-F2(논리)","allPass":true,"fixable":0}]

## Phase G 검증 총괄

- 최종 상태: ALL PASS (round 2)
- G-0 게이트 판정: 병행
- 라운드별 이력: [{"round":1,"verifier":"V-G1","allPass":false,"fixable":1},{"round":1,"verifier":"V-G2","allPass":true,"fixable":0},{"round":2,"verifier":"V-G1","allPass":true,"fixable":0},{"round":2,"verifier":"V-G2","allPass":true,"fixable":0}]
