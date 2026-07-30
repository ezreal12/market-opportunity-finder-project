# W1 — jumpit AI/LLM 채용공고 수집 로그

- 조회일시: 2026-07-29 (KST 기준, 실제 API 호출 시각은 세션 실행 시각)
- 대상 사이트: jumpit (jumpit.saramin.co.kr) / API host: jumpit-api.saramin.co.kr
- source 필드: `jumpit`

## 1. 사용한 엔드포인트 및 파라미터

- 기본 시도: `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=<키워드>&page=1`
- 결과: **`keyword` 파라미터가 정상 작동함** (200 OK, 키워드별로 다른 `result.totalCount` / `result.positions` 반환).
- 확인을 위해 대안 파라미터명(`query`, `q`, `keywords`, `search`, `title`, `jobName`, `positionName`)도 "AI 엔지니어"로 테스트했으나, 전부 무시되고 무필터 기본 목록(totalCount=662, keyword 없이 호출한 것과 동일)을 반환함. 즉 **`keyword`가 유일하게 작동하는 텍스트 검색 파라미터**로 확인됨.
- 요청 헤더: `User-Agent: Mozilla/5.0 ...`, `Accept: application/json`, `Referer: https://jumpit.saramin.co.kr/` (헤더 없이도 200 응답, 차단/로그인/캡차 없음).
- 로그인, 캡차, 403/429 등으로 막힌 요청은 **없음** (트랙B 이관 목록: 해당 없음, 0건).

## 2. 호출한 URL 전체 목록 (21건, 6개 카테고리 x 각 키워드)

### [llm_app] AI/LLM 애플리케이션
1. `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=AI%20%EC%97%94%EC%A7%80%EB%8B%88%EC%96%B4&page=1` (AI 엔지니어) — 200 OK
2. `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=LLM%20%EC%97%94%EC%A7%80%EB%8B%88%EC%96%B4&page=1` (LLM 엔지니어) — 200 OK
3. `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=%EC%83%9D%EC%84%B1%ED%98%95AI&page=1` (생성형AI) — 200 OK
4. `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=Applied%20AI&page=1` (Applied AI) — 200 OK
5. `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=GenAI&page=1` (GenAI) — 200 OK

### [mlops] MLOps/LLMOps
6. `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=MLOps&page=1` (MLOps) — 200 OK
7. `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=ML%20%ED%94%8C%EB%9E%AB%ED%8F%BC&page=1` (ML 플랫폼) — 200 OK
8. `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=AI%20%EC%9D%B8%ED%94%84%EB%9D%BC&page=1` (AI 인프라) — 200 OK
9. `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=ML%20Platform&page=1` (ML Platform) — 200 OK

### [ai_backend] AI 백엔드/서빙
10. `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=AI%20%EC%84%9C%EB%B9%99&page=1` (AI 서빙) — 200 OK
11. `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=%EC%B6%94%EB%A1%A0%20%EC%B5%9C%EC%A0%81%ED%99%94&page=1` (추론 최적화) — 200 OK
12. `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=Inference&page=1` (Inference) — 200 OK
13. `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=vLLM&page=1` (vLLM) — 200 OK

### [ml_eng] ML Engineer(모델링)
14. `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=%EB%A8%B8%EC%8B%A0%EB%9F%AC%EB%8B%9D%20%EC%97%94%EC%A7%80%EB%8B%88%EC%96%B4&page=1` (머신러닝 엔지니어) — 200 OK
15. `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=ML%20Engineer&page=1` (ML Engineer) — 200 OK

### [search_rec] 검색/추천
16. `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=%EA%B2%80%EC%83%89%20%EC%97%94%EC%A7%80%EB%8B%88%EC%96%B4&page=1` (검색 엔지니어) — 200 OK
17. `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=%EC%B6%94%EC%B2%9C%20%EC%8B%9C%EC%8A%A4%ED%85%9C&page=1` (추천 시스템) — 200 OK
18. `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=RecSys&page=1` (RecSys) — 200 OK

### [ondevice] 온디바이스 AI
19. `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=%EC%98%A8%EB%94%94%EB%B0%94%EC%9D%B4%EC%8A%A4%20AI&page=1` (온디바이스 AI) — 200 OK
20. `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=%EC%97%A3%EC%A7%80%20AI&page=1` (엣지 AI) — 200 OK
21. `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=On-device&page=1` (On-device) — 200 OK

## 3. 성공/실패 집계

- 총 요청: 21건
- 성공(HTTP 200): 21건
- 실패: 0건 (로그인 요구, 캡차, 403/429/5xx 없음)
- 트랙B(로그인·캡차 등 브라우저 필요) 이관 목록: **없음 (0건)** — 모든 요청이 공개 API로 정상 처리됨.

## 4. 중요 데이터 품질 이슈 (반드시 참고)

API의 `keyword` 파라미터는 텍스트 전문검색이 아니라 **회사명/기술스택(techStacks)/직무카테고리명 등 특정 필드와의 매칭** 방식으로 동작하는 것으로 관찰됨. 매칭에 실패하면 0건이 아니라 **필터 없는 전체 공고 목록(=키워드 없이 호출했을 때와 동일한 `totalCount`, 조사 시점 662건)을 그대로 반환**하는 폴백(fallback) 동작이 확인됨(2026-07-29, 무키워드 호출 결과와 `positions` id 리스트 완전 일치 대조로 검증).

아래 14개 키워드는 이 폴백에 해당하는 것으로 확인됨 (즉 `totalCount=662`는 **해당 키워드의 실제 수요가 아니라 사이트 전체 미필터 공고 수**이며, entries에 담긴 항목도 키워드와 무관한 "최신순 전체 공고" 상위 목록임):
- [llm_app] AI 엔지니어, LLM 엔지니어, Applied AI
- [mlops] ML 플랫폼, AI 인프라, ML Platform
- [ai_backend] AI 서빙, 추론 최적화
- [ml_eng] 머신러닝 엔지니어, ML Engineer
- [search_rec] 검색 엔지니어, 추천 시스템
- [ondevice] 온디바이스 AI, 엣지 AI

이 14개 키워드에 대해서는 keywordCounts[].note에 경고를 명시했고, totalCount 값은 API가 실제로 반환한 값(662)을 그대로 기록했음(규칙상 수치를 임의로 0이나 null로 바꾸지 않음). **후속 집계 단계에서는 이 14개 키워드의 662라는 수치를 "해당 직무 키워드의 채용 수요"로 해석하지 말 것.**

반대로 아래 7개 키워드는 실제로 다른 totalCount를 반환했고 keywordType도 `stack`/`company`/`category` 등 구체적으로 찍혀 실질 필터링이 이루어진 것으로 판단됨(신뢰 가능):
- 생성형AI: 367건 (keywordType=company)
- GenAI: 105건 (keywordType=company)
- MLOps: 30건 (keywordType=company)
- Inference: 15건 (keywordType=stack)
- vLLM: 10건 (keywordType=company)
- RecSys: 2건 (keywordType=company)
- On-device: 472건 (keywordType=company)

단, 이 7개도 keywordType이 대부분 `company`(회사명 매칭)로 찍히는 점으로 미루어, "직무/기술 키워드"로서의 정밀 필터라기보다 여러 필드에 걸친 광범위 매칭일 가능성이 있어 raw JSON을 직접 대조 확인 권장.

## 5. 페이지네이션

- 모든 키워드에서 `result.totalCount`(또는 동일 의미 필드)가 응답에 존재하여, 지시된 "최대 3페이지 수동 확인" 절차는 불필요했음 (총건수를 API가 직접 제공).
- entries에는 각 키워드 1페이지(page=1) 응답 기준 최대 20건까지만 담음 (일부 키워드는 API가 1페이지에 16건/15건/10건/2건만 반환하여 그보다 적음).

## 6. 원본 파일

- 저장 위치: `/home/siusiu/test2/research/raw/jumpit/<category>_<slug>.json` (총 21개 파일, API 응답 원본 JSON 그대로 저장)
- 각 파일은 `{"message":..., "status":200, "code":"P004", "result": {...}}` 형태의 jumpit API 원본 응답 구조를 그대로 보존함.
