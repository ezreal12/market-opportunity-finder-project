# W1 — Wanted 채용공고 수집 로그

- 조사 대상: 30세 개발자(총 7년차: 안드로이드 1.5년, Python/PHP 풀스택 3.5년, LLM 에이전트/RAG/파인튜닝 2년) 이직처 조사용 AI/LLM 채용 수요
- 데이터 소스: wanted.co.kr API v4 (`https://www.wanted.co.kr/api/v4/jobs`), 로그인 없이 접근
- 조회일시: 2026-07-29 (KST)
- 조회 방식: `query=<encodeURIComponent(키워드)>&country=kr&job_sort=job.latest_order&limit=20`, 필요 시 `offset=20/40`으로 페이지네이션(최대 3페이지=60건까지 실측)
- 원본 저장 위치: `/home/siusiu/test2/research/raw/wanted/<category>_<slug>.json` (각 키워드 첫 페이지 원본 JSON 그대로 저장)

## 결과 요약

전체 6개 카테고리 × 21개 키워드 전부 호출 성공 (실패 0건). 로그인/캡챠로 막힌 URL 없음 → **트랙B 이관 없음**.

| category | keyword | 호출결과 | 수집 건수(정확) | 비고 |
|---|---|---|---|---|
| llm_app | AI 엔지니어 | 성공 | 47 | 3페이지 수집 후 links.next=null → 정확한 총건수 |
| llm_app | LLM 엔지니어 | 성공 | 1 | 1페이지로 종료 |
| llm_app | 생성형AI | 성공 | 0 | 검색결과 없음 |
| llm_app | Applied AI | 성공 | 8 | 1페이지로 종료 |
| llm_app | GenAI | 성공 | 2 | 1페이지로 종료 |
| mlops | MLOps | 성공 | 24 | 2페이지 수집 후 종료 |
| mlops | ML 플랫폼 | 성공 | 0 | 검색결과 없음 |
| mlops | AI 인프라 | 성공 | 1 | 1페이지로 종료 |
| mlops | ML Platform | 성공 | 3 | 1페이지로 종료 |
| ai_backend | AI 서빙 | 성공 | 0 | 검색결과 없음 |
| ai_backend | 추론 최적화 | 성공 | 1 | 1페이지로 종료 |
| ai_backend | Inference | 성공 | 4 | 1페이지로 종료 |
| ai_backend | vLLM | 성공 | 1 | 1페이지로 종료 |
| ml_eng | 머신러닝 엔지니어 | 성공 | 14 | 1페이지로 종료 |
| ml_eng | ML Engineer | 성공 | 28 | 2페이지 수집 후 종료 |
| search_rec | 검색 엔지니어 | 성공 | 1 | 1페이지로 종료 |
| search_rec | 추천 시스템 | 성공 | 2 | 1페이지로 종료 |
| search_rec | RecSys | 성공 | 0 | 검색결과 없음 |
| ondevice | 온디바이스 AI | 성공 | 0 | 검색결과 없음 |
| ondevice | 엣지 AI | 성공 | 0 | 검색결과 없음 |
| ondevice | On-device | 성공 | 0 | 검색결과 없음 |

- "수집 건수"는 모두 API 응답의 `links.next`가 `null`이 될 때까지(최대 3페이지=60건) 실측 페이지네이션한 결과이며, wanted API 응답에는 별도의 `total`/`count` 필드가 없어 페이지 수집으로 정확한 건수를 확인함(모두 60건 이내에서 next=null 도달, 따라서 "최소 N건"이 아닌 정확한 총건수임).
- 성공 21건 / 실패 0건.

## 실제 호출한 URL 전체 목록

### llm_app
- https://www.wanted.co.kr/api/v4/jobs?query=AI%20%EC%97%94%EC%A7%80%EB%8B%88%EC%96%B4&country=kr&job_sort=job.latest_order&limit=20
- https://www.wanted.co.kr/api/v4/jobs?country=kr&locations=all&years=-1&limit=20&offset=20&job_sort=job.latest_order&query=AI+%EC%97%94%EC%A7%80%EB%8B%88%EC%96%B4
- https://www.wanted.co.kr/api/v4/jobs?country=kr&locations=all&years=-1&limit=20&offset=40&job_sort=job.latest_order&query=AI+%EC%97%94%EC%A7%80%EB%8B%88%EC%96%B4
- https://www.wanted.co.kr/api/v4/jobs?query=LLM%20%EC%97%94%EC%A7%80%EB%8B%88%EC%96%B4&country=kr&job_sort=job.latest_order&limit=20
- https://www.wanted.co.kr/api/v4/jobs?query=%EC%83%9D%EC%84%B1%ED%98%95AI&country=kr&job_sort=job.latest_order&limit=20
- https://www.wanted.co.kr/api/v4/jobs?query=Applied%20AI&country=kr&job_sort=job.latest_order&limit=20
- https://www.wanted.co.kr/api/v4/jobs?query=GenAI&country=kr&job_sort=job.latest_order&limit=20

### mlops
- https://www.wanted.co.kr/api/v4/jobs?query=MLOps&country=kr&job_sort=job.latest_order&limit=20
- https://www.wanted.co.kr/api/v4/jobs?country=kr&locations=all&years=-1&limit=20&offset=20&job_sort=job.latest_order&query=MLOps
- https://www.wanted.co.kr/api/v4/jobs?query=ML%20%ED%94%8C%EB%9E%AB%ED%8F%BC&country=kr&job_sort=job.latest_order&limit=20
- https://www.wanted.co.kr/api/v4/jobs?query=AI%20%EC%9D%B8%ED%94%84%EB%9D%BC&country=kr&job_sort=job.latest_order&limit=20
- https://www.wanted.co.kr/api/v4/jobs?query=ML%20Platform&country=kr&job_sort=job.latest_order&limit=20

### ai_backend
- https://www.wanted.co.kr/api/v4/jobs?query=AI%20%EC%84%9C%EB%B9%99&country=kr&job_sort=job.latest_order&limit=20
- https://www.wanted.co.kr/api/v4/jobs?query=%EC%B6%94%EB%A1%A0%20%EC%B5%9C%EC%A0%81%ED%99%94&country=kr&job_sort=job.latest_order&limit=20
- https://www.wanted.co.kr/api/v4/jobs?query=Inference&country=kr&job_sort=job.latest_order&limit=20
- https://www.wanted.co.kr/api/v4/jobs?query=vLLM&country=kr&job_sort=job.latest_order&limit=20

### ml_eng
- https://www.wanted.co.kr/api/v4/jobs?query=%EB%A8%B8%EC%8B%A0%EB%9F%AC%EB%8B%9D%20%EC%97%94%EC%A7%80%EB%8B%88%EC%96%B4&country=kr&job_sort=job.latest_order&limit=20
- https://www.wanted.co.kr/api/v4/jobs?query=ML%20Engineer&country=kr&job_sort=job.latest_order&limit=20
- https://www.wanted.co.kr/api/v4/jobs?country=kr&locations=all&years=-1&limit=20&offset=20&job_sort=job.latest_order&query=ML+Engineer

### search_rec
- https://www.wanted.co.kr/api/v4/jobs?query=%EA%B2%80%EC%83%89%20%EC%97%94%EC%A7%80%EB%8B%88%EC%96%B4&country=kr&job_sort=job.latest_order&limit=20
- https://www.wanted.co.kr/api/v4/jobs?query=%EC%B6%94%EC%B2%9C%20%EC%8B%9C%EC%8A%A4%ED%85%9C&country=kr&job_sort=job.latest_order&limit=20
- https://www.wanted.co.kr/api/v4/jobs?query=RecSys&country=kr&job_sort=job.latest_order&limit=20

### ondevice
- https://www.wanted.co.kr/api/v4/jobs?query=%EC%98%A8%EB%94%94%EB%B0%94%EC%9D%B4%EC%8A%A4%20AI&country=kr&job_sort=job.latest_order&limit=20
- https://www.wanted.co.kr/api/v4/jobs?query=%EC%97%A3%EC%A7%80%20AI&country=kr&job_sort=job.latest_order&limit=20
- https://www.wanted.co.kr/api/v4/jobs?query=On-device&country=kr&job_sort=job.latest_order&limit=20

## 트랙B 이관 목록 (로그인/캡챠로 막힌 URL)

없음. 모든 URL이 로그인 없이 HTTP 200으로 정상 응답함.

## 데이터 해석 시 주의사항 (원 지시사항 준수)

- `reward` 필드(예: `formatted_total: "100만원"`)는 **합격보상금**이며 연봉이 아님. entries에 포함하지 않았고 keywordCounts/entries 어디에도 연봉으로 기재하지 않음.
- entries의 `annualFrom`/`annualTo`는 wanted API의 `annual_from`/`annual_to` 필드를 그대로 매핑한 것으로, 이는 **채용공고의 요구 경력연차 범위**(예: 5~10년)이며 연봉 수치가 아님. (wanted 목록 API 응답에는 연봉 필드 자체가 없음.)
- `viewCount`는 wanted 목록 API 응답에 해당 필드가 존재하지 않아 전 항목 null 처리함. `likeCount`는 `like_count` 필드를 그대로 사용.
- `closedAt`은 `due_time`(상시채용인 경우 null). `alwaysOpen`은 `due_time`이 null인 경우 true로 유도한 값(공고 자체에 명시적 "상시채용" 플래그는 없어 근사치).
- `company.application_response_stats`의 `avg_rate`(기업 응답률), `avg_day`(응답 소요일)가 존재하는 항목에 한해 keywordCounts의 note에 평균값을 요약함. 값이 전부 null인 키워드는 별도 요약을 추가하지 않음.
- keywordCounts의 `totalCount`는 wanted API에 `total` 필드가 없어, 최대 3페이지(60건)까지 실제 페이지네이션하여 집계한 값. 모든 키워드가 60건 이내에서 `links.next=null`에 도달했으므로 "최소 N건"이 아닌 **정확한 총 건수**로 기록함.
- 지어낸 수치 없음. 확인되지 않은 값은 모두 null로 처리함.
