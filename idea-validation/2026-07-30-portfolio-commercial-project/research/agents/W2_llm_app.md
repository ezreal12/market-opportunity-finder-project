# W2 — [llm_app] AI/LLM 애플리케이션 카테고리 수집 로그

조회일시: 2026-07-29
검색 키워드: AI 엔지니어, LLM 엔지니어, 생성형AI, Applied AI, GenAI

## 1. 목록 수집 (1단계)

### 원티드 (wanted)
- 엔드포인트: `GET https://www.wanted.co.kr/api/v4/jobs?query=<키워드>&country=kr&job_sort=job.latest_order&limit=20`, `links.next` 페이지네이션으로 추적
- 키워드별 결과:
  - "AI 엔지니어": 3페이지 (20+20+7건)
  - "LLM 엔지니어": 1페이지 (1건, 이후 next=null)
  - "생성형AI": 0건
  - "Applied AI": 1페이지 (8건)
  - "GenAI": 1페이지 (2건)
- id 기준 중복제거 후 후보 58건 확보. 전부 HTTP 200 성공.

### 점핏 (jumpit)
- 엔드포인트: `GET https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=<키워드>&page=1..3`
- **키워드 필터 무효화 확인**: "AI 엔지니어", "LLM 엔지니어", "Applied AI" 3개 키워드는 페이지 1~3 결과가 무키워드(baseline, `?sort=recent&page=N`) 결과와 id 시퀀스가 **완전히 동일** → 폴백(무필터) 판정, 전량 폐기.
- "생성형AI", "GenAI"는 baseline과 다른 결과를 반환했으나, 응답에 RTL 설계/기계공학/보안분석 등 무관 직무가 다수 섞여있음 → 동일 회사의 전체 채용공고를 묶어서 반환하는 것으로 추정(노이즈 확인). 이 2개 키워드의 6페이지(각 3페이지)에서 id 중복제거 후 후보 84건 확보.
- 84건 중 제목 기준 1차 스크리닝 후 23건에 대해 상세 조회 시도(전부 HTTP 200 성공), 상세 본문 확인 후 19건 관련성 인정.

### 잡코리아 (jobkorea)
- 검색 URL: `https://www.jobkorea.co.kr/Search/?stext=<키워드>` — curl(UA 스푸핑) 및 WebFetch 모두 HTTP 200 성공, 목록에서 giNo/제목/링크 정상 추출(예: "LLM 엔지니어" 검색 1페이지에서 giNo 25건 확인, 다수가 LLM/GenAI 관련 진짜 제목).
- **상세 페이지 기술적 제약 발견**: 잡코리아 상세 페이지(`/Recruit/GI_Read/{giNo}`)는 Next.js 클라이언트 사이드 렌더링 구조로, 정적 HTML(curl) 및 WebFetch 모두 `지원자격`(경력/학력/마감일 등 구조화 필드)만 노출되고, 실제 자유서식 "담당업무/자격요건/우대사항" 본문은 별도 iframe(`IframeViewer`, id="parent-frame")으로 클라이언트에서 동적 주입되어 정적 페이지 소스에 포함되지 않음. WebFetch로 동일 URL 테스트 시에도 "담당업무: 공고에서 구체적인 업무 내용은 명시되지 않음", "우대사항: 별도로 명시되지 않음"으로 확인되어 본문 텍스트 확보 불가.
- 이 제약으로 인해 잡코리아 공고는 자격요건 원문 기반 필드(requirements/preferred/careerReqType 등)를 신뢰성 있게 채울 수 없어 **entries에서 전량 제외**하고 트랙B로 이관함 (아래 참조). 원티드+점핏만으로 목표(70건) 초과 달성했으므로 잡코리아 미확보가 전체 결과에 영향 없음.

## 2. 상세 조회 및 관련성 필터링 (2단계)

- 원티드 58건 상세 전건 조회(`/api/chaos/jobs/v1/{id}/details`) 성공. 본문 확인 후 4건 제외:
  - 218263 코드잇 "콘텐츠 프로듀서[AI엔지니어링 교육]" — 교육 콘텐츠 기획/제작 직무, AI 엔지니어링 실무 아님
  - 356973 지투글로벌코리아 "AI엔지니어(Junior)" — 실제 본문은 PM/오�너레이터형 역할("코드 작성은 대부분 AI가 함"), AI/ML 엔지니어링 직무 아님
  - 357548 아마존 "Principal GTM Specialist, GenAI/ML" — 영업/사업개발(Go-To-Market) 직무, 엔지니어링/개발 직무 아님
  - 370294 코드잇 "커리큘럼 기획 매니저[AI엔지니어링 교육]" — 교육과정 기획 직무, AI 엔지니어링 실무 아님
  - → 원티드 관련 채택 54건
- 점핏 23건 상세 조회(`/api/position/{id}`) 성공. 본문 확인 후 4건 제외:
  - 54552482 크레셈 "SMART AI(C#,WPF) 개발엔지니어" — 공정관리 프로그램 개발(제조 SW), AI/ML 요소 없음
  - 54556373 플래티어 "[AI CX사업부문]데브옵스엔지니어" — 인프라/데브옵스 직무, AI/ML 모델링 요소 없음
  - 54569528 비바이노베이션 "Backend Developer" — 일반 의료서비스 백엔드, AI 언급 없음
  - 54588130 퍼플아카데미 "데이터 분석가" — 일반 데이터 분석/BI, ML 요소 없음
  - → 점핏 관련 채택 19건

## 3. 최종 결과

- 관련 채택: 원티드 54건 + 점핏 19건 = **73건** (목표 70건 초과 달성)
- 제외(무관 확인): 원티드 4건 + 점핏 4건 = 8건 (excludedIrrelevantCount)
- 잡코리아: 목록수집은 성공했으나 상세 본문 미확보로 entries 미포함 (트랙B 이관)

## 트랙B 이관 목록 (로그인/캡차/동적렌더링 등으로 자동 수집 불가)

- **잡코리아 상세페이지 전체**: `https://www.jobkorea.co.kr/Recruit/GI_Read/{giNo}` — 로그인/캡차 문제는 아니며(HTTP 200 정상 응답), Next.js 클라이언트 렌더링으로 인해 자유서식 자격요건 본문이 정적 HTML/WebFetch에 노출되지 않음. 헤드리스 브라우저(JS 실행) 기반 수집이 필요함. 확인된 giNo 후보 예시(잡코리아 "LLM 엔지니어" 검색 1페이지 기준, 제목상 관련성 높아 보이는 것들):
  49668156(Graph RAG 플랫폼 구축), 49579356(AI Agent·LLM 기반 SDV 플랫폼), 49615105(백엔드/LLM 엔지니어), 49636093(AI/LLM 엔지니어), 49432929(AI 인프라&LLM 엔지니어), 49454779(Multimodal LLM Research Engineer), 49585325/49585294(GSF솔루션 AI/ML·LLM 엔지니어), 49452135(ML/LLM 엔지니어 선임연구원), 49474841(LLM Research Engineer Pre-training), 49340060(LLM&RAG 엔지니어), 49647026/49393516/49491013(AI Agent Engineer LLM), 49501900(생성형AI(LLM) 엔지니어), 49663604(AI에이전트/로보틱스 ML엔지니어), 49413584(모베이스전자 연구기획/AI엔지니어) 등.

## 참고: 점핏 키워드 폴백 증거 (원본 데이터로 확인)
- baseline(무키워드) page1 id시퀀스와 "AI 엔지니어"/"LLM 엔지니어"/"Applied AI" 키워드 page1 id시퀀스가 완전 동일했음을 jq로 직접 비교 확인(연구 스크래치패드에 원본 JSON 보관: /home/siusiu/test2/research/tmp/jumpit_baseline*.json, jumpit_AI_엔지니어_p*.json 등).
