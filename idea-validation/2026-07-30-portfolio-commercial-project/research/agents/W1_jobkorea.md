# W1 — 잡코리아(jobkorea.co.kr) AI/LLM 채용공고 수요 수집 로그

- 조회일시: 2026-07-29
- 담당: W1 (jobkorea 수집 워커)
- 방법: WebFetch로 `https://www.jobkorea.co.kr/Search/?stext=<encodeURIComponent(키워드)>` 직접 조회. 로그인/캡챠 없이 정상 접근됨(사전 확인 결과와 일치).
- **중요 한계**: 잡코리아는 공개 JSON API가 아니라 서버 렌더링 HTML 검색결과 페이지이므로, WebFetch(HTML→마크다운 변환 후 소형 모델이 텍스트 추출)를 통해 얻은 결과를 그대로 raw JSON 파일에 옮겨 적었습니다. "API 원본"이 아니라 "WebFetch가 페이지에서 추출한 텍스트"이며, 이 점을 각 raw 파일의 `note` 필드에도 명시했습니다. 페이지네이션(2·3페이지) 추가 수집은 이번 회차에서는 수행하지 않았고 1페이지(상위 20건) 노출 결과만 수집했습니다 — 각 키워드의 totalCount는 검색결과 페이지 상단에 표시된 값을 그대로 기록했으며, 지어낸 수치는 없습니다.

## 실제 호출한 URL 전체 목록 (21건, 전부 성공)

### [llm_app] AI/LLM 애플리케이션
1. AI 엔지니어 — https://www.jobkorea.co.kr/Search/?stext=AI%20%EC%97%94%EC%A7%80%EB%8B%88%EC%96%B4 — 성공 (총 2,157건)
2. LLM 엔지니어 — https://www.jobkorea.co.kr/Search/?stext=LLM%20%EC%97%94%EC%A7%80%EB%8B%88%EC%96%B4 — 성공 (총 332건)
3. 생성형AI — https://www.jobkorea.co.kr/Search/?stext=%EC%83%9D%EC%84%B1%ED%98%95AI — 성공 (총 1,502건, WebFetch가 20개 중 13개까지만 명확히 구분 추출)
4. Applied AI — https://www.jobkorea.co.kr/Search/?stext=Applied%20AI — 성공 (총 9건)
5. GenAI — https://www.jobkorea.co.kr/Search/?stext=GenAI — 성공 (총 39건)

### [mlops] MLOps/LLMOps
6. MLOps — https://www.jobkorea.co.kr/Search/?stext=MLOps — 성공 (총 308건)
7. ML 플랫폼 — https://www.jobkorea.co.kr/Search/?stext=ML%20%ED%94%8C%EB%9E%AB%ED%8F%BC — 성공 (총 1,789건)
8. AI 인프라 — https://www.jobkorea.co.kr/Search/?stext=AI%20%EC%9D%B8%ED%94%84%EB%9D%BC — 성공 (총 1,180건)
9. ML Platform — https://www.jobkorea.co.kr/Search/?stext=ML%20Platform — 성공 (총 1,789건, "ML 플랫폼"과 totalCount·상위목록 동일하게 노출됨)

### [ai_backend] AI 백엔드/서빙
10. AI 서빙 — https://www.jobkorea.co.kr/Search/?stext=AI%20%EC%84%9C%EB%B9%99 — 성공 (총 185건)
11. 추론 최적화 — https://www.jobkorea.co.kr/Search/?stext=%EC%B6%94%EB%A1%A0%20%EC%B5%9C%EC%A0%81%ED%99%94 — 성공 (총 150건)
12. Inference — https://www.jobkorea.co.kr/Search/?stext=Inference — 성공 (총 48건)
13. vLLM — https://www.jobkorea.co.kr/Search/?stext=vLLM — 성공 (총 59건)

### [ml_eng] ML Engineer(모델링)
14. 머신러닝 엔지니어 — https://www.jobkorea.co.kr/Search/?stext=%EB%A8%B8%EC%8B%A0%EB%9F%AC%EB%8B%9D%20%EC%97%94%EC%A7%80%EB%8B%88%EC%96%B4 — 성공 (총 967건)
15. ML Engineer — https://www.jobkorea.co.kr/Search/?stext=ML%20Engineer — 성공 (총 2,101건)

### [search_rec] 검색/추천
16. 검색 엔지니어 — https://www.jobkorea.co.kr/Search/?stext=%EA%B2%80%EC%83%89%20%EC%97%94%EC%A7%80%EB%8B%88%EC%96%B4 — 성공 (총 152건)
17. 추천 시스템 — https://www.jobkorea.co.kr/Search/?stext=%EC%B6%94%EC%B2%9C%20%EC%8B%9C%EC%8A%A4%ED%85%9C — 성공 (총 1,191건)
18. RecSys — https://www.jobkorea.co.kr/Search/?stext=RecSys — 성공 (총 2건, 결과가 극히 적고 키워드 관련성도 낮음)

### [ondevice] 온디바이스 AI
19. 온디바이스 AI — https://www.jobkorea.co.kr/Search/?stext=%EC%98%A8%EB%94%94%EB%B0%94%EC%9D%B4%EC%8A%A4%20AI — 성공 (총 51건)
20. 엣지 AI — https://www.jobkorea.co.kr/Search/?stext=%EC%97%A3%EC%A7%80%20AI — 성공 (총 96건)
21. On-device — https://www.jobkorea.co.kr/Search/?stext=On-device — 성공 (총 74건)

## 성공/실패 집계

- 시도: 21건 (6개 카테고리 전부, 카테고리별 지정 키워드 전부)
- 성공: 21건 / 21건 (100%)
- 실패: 0건
- 실패 사유: 해당 없음

## 트랙B 이관 목록 (로그인·캡챠로 막힌 URL)

- 없음. 이번 회차의 21개 잡코리아 검색 URL 전부 WebFetch만으로 로그인/캡챠 없이 정상 조회되었습니다.

## 데이터 품질 관련 유의사항 (검증 단계 참고용)

1. **검색 정확도 이슈**: 잡코리아 검색엔진이 형태소/부분일치 기반으로 동작하는 것으로 보여, "AI 엔지니어", "AI 인프라", "엣지 AI", "On-device", "Applied AI" 등 다수 키워드에서 기계설계·마케팅·의료기기 영업 등 직무와 무관한 공고가 상위 결과에 다수 섞여 노출되었습니다. totalCount는 이런 노이즈를 포함한 수치이므로, 실제 "AI/LLM 직무 수요"로 집계할 때는 entries의 개별 공고 제목을 보고 재필터링이 필요합니다.
2. **"ML 플랫폼"과 "ML Platform"**: 두 키워드 모두 totalCount 1,789건과 상위 20개 목록이 사실상 동일하게 나타났습니다. 잡코리아가 영문/국문 혼용 토큰을 유사하게 처리하는 것으로 추정되며, 실제로는 중복 신호일 가능성이 있습니다(집계 시 유의).
3. **"생성형AI"**: WebFetch 처리 모델이 20개 중 13개까지만 명확히 회사명/포지션을 구분해 반환했고, 나머지는 "구분이 어렵다"고 응답하여 13건만 entries에 반영했습니다(허위로 7건을 채우지 않음).
4. **"RecSys"**: 총 2건만 검색되어 표본이 매우 작고, 두 건 모두 "Data Scientist" 공고로 RecSys 직무와의 연관성이 간접적입니다.
5. **페이지네이션 미실시**: 지시문의 "최대 3페이지까지 수집" 조건은 totalCount 텍스트를 모든 키워드에서 확인할 수 있었기 때문에 적용하지 않았습니다(모든 키워드에서 "총 N건" 표기를 실제로 확인함 — 추정치 없음).
6. **원본 데이터 성격**: 모든 raw JSON은 WebFetch(HTML→텍스트 추출)의 결과이며 잡코리아의 공식 JSON API 응답이 아닙니다. 이는 잡코리아가 별도 공개 API를 제공하지 않고 서버사이드 렌더링 HTML만 제공하기 때문입니다.

## 산출 파일 목록

- raw JSON: /home/siusiu/test2/research/raw/jobkorea/ 이하 21개 파일 (카테고리_키워드.json 명명)
- 본 로그: /home/siusiu/test2/research/agents/W1_jobkorea.md
