# W2 — ML Engineer(모델링) [ml_eng] 수집 로그

조회일시: 2026-07-29
검색 키워드: "머신러닝 엔지니어", "ML Engineer"

## 1. 목록 수집

### 원티드 (Wanted API)
- `GET https://www.wanted.co.kr/api/v4/jobs?query=머신러닝+엔지니어&country=kr&job_sort=job.latest_order&limit=20` → 1페이지, 14건 (links.next 없음, 종료)
- `GET https://www.wanted.co.kr/api/v4/jobs?query=ML+Engineer&country=kr&job_sort=job.latest_order&limit=20` → 2페이지 (20건+8건=28건), 3페이지째 links.next 없어 종료
- 합산 후 id 기준 중복 제거 → 고유 후보 42건 (두 키워드 결과 간 중복 없음)
- 상태: 전부 성공(HTTP 200, JSON 정상 파싱)

### 점핏 (Jumpit API) — 트랙B 이관 없음, 전량 폐기
- 무키워드 baseline 호출: `GET .../api/positions?sort=recent&page=1` → totalCount=693
- 키워드 호출 6건(`머신러닝 엔지니어` p1-3, `ML Engineer` p1-3): 모두 totalCount=693으로 baseline과 동일, 페이지별 id 목록도 baseline과 100% 일치(오버랩 16/16, 0/16, 0/16 패턴 반복) → **keyword 파라미터가 무필터 폴백으로 확인되어 지시사항에 따라 전량 폐기**. 점핏에서 채택된 후보 0건.

### 잡코리아 (검색 HTML)
- `https://www.jobkorea.co.kr/Search/?stext=머신러닝+엔지니어` p1, p2
- `https://www.jobkorea.co.kr/Search/?stext=ML+Engineer` p1, p2 (Page_No=2 파라미터로 2페이지째 수집)
- HTML 내 Next.js 스트리밍 데이터(`self.__next_f.push`)에서 giNo 및 title 파싱 성공
- 4페이지 합산 후 giNo 기준 중복 제거 → 고유 후보 55건

## 2. 상세 조회 및 필터링

### 원티드 상세 (42건 전부 성공)
- `GET https://www.wanted.co.kr/api/chaos/jobs/v1/{id}/details` × 42회, 전부 200 OK
- 42건 모두 본문(main_tasks/requirements/preferred_points) 확인 결과 AI/ML/LLM 모델링과 직접 관련 → 전부 채택 (제외 0건)

### 잡코리아 상세 (41건 상세 페이지 curl 조회, 그중 55건 후보에서 최종 31건 채택)
- 실제 검색결과 링크(`https://www.jobkorea.co.kr/Recruit/GI_Read/{giNo}?Oem_Code=C1&logpath=1`)로 조회
- **기술적 제약**: 잡코리아 상세페이지는 Next.js 클라이언트 렌더링 구조로, "상세요강"(담당업무/자격요건 자유서술 본문)이 React Suspense로 지연 로딩되어 정적 HTML/WebFetch로는 추출 불가 확인(WebFetch로도 동일 결과 확인). 대신 구조화된 "지원자격" 블록(경력/학력/스킬/우대조건)과 메타 description(경력/학력/급여/마감일)은 안정적으로 추출 가능하여 이를 기반으로 requirements/preferred/degreeReq/careerYearsText를 구성함. 담당업무 원문 및 전형절차는 대부분 "명시없음"으로 처리.
- 55건 후보 중 사전 필터링 및 상세 확인을 거쳐:
  - **중복 제외(9건, 원티드와 동일 공고로 판단하여 카운트 미포함)**: 49331872(모다플, wanted 352814와 동일), 49364991·49614380(슈퍼센트 AD-Tech, wanted 356730·356689와 동일), 49510462·49587678(미리캔버스, wanted 372703과 동일 직무), 49655929(원스토어, wanted 377133과 동일), 49483033(에너자이, wanted 290432와 동일), 49542166(스몰티켓 Video ML Engineer, wanted 364755와 동일), 49664843(로민, 49667163과 사실상 동일 공고 중복게재로 판단해 1건만 채택)
  - **AI/ML 무관 또는 모델링과 무관하여 제외(15건, excludedIrrelevantCount)**:
    - 49487053, 49511941, 49533575, 49572243 — AI 취업캠프/부트캠프/양성과정 등 교육(연수생) 프로그램으로 실제 채용공고 아님
    - 49502596 — AI 오프라인 튜터 모집(교육 서비스, 엔지니어 채용 아님)
    - 49664777 — ISP 컨설팅 인력 모집(AI/ML 무관)
    - 49634009 — Embedded Linux 개발자(임베디드 SW, ML 모델링과 무관)
    - 49551290 — 티빙 "각 부문 경력채용"(특정 직무 아닌 포괄 공고)
    - 49485442 — MLOps 플랫폼 "ML 데이터 엔지니어"(데이터 엔지니어링 성격, 모델링 아님)
    - 49494438 — LG CNS 자회사 AI엔지니어(PM/PL)(프로젝트 관리 역할, 모델링 실무 아님)
    - 49535743 — PM·AI/ML엔지니어·신사업기획·AI서비스개발(여러 직무 혼재된 포괄 공고)
    - 49586141 — AI 학습 플랫폼 "데이터 엔지니어"(데이터 엔지니어링, 모델링 아님)
    - 49645235 — 이노션 AI엔지니어 상시채용 인재풀(구체 포지션 아닌 인재풀 등록)
    - 49336367 — 온톨로지/지식그래프 "백엔드 엔지니어"(백엔드 개발 역할로 판단, 모델링 아님)
    - 49426094 — [루모스] 청년취업사관학교 인턴-정규직전환형(공고 주체가 정부 취업연수기관으로 실제 고용주 채용공고 성격이 불명확해 보수적으로 제외)
  - **최종 채택**: 31건

## 3. 결과 요약
- 원티드 채택: 42건 (제외 0건)
- 점핏 채택: 0건 (키워드 필터 폴백으로 전량 폐기)
- 잡코리아 채택: 31건 (후보 55건 중 중복 9건 제거, 무관 15건 제외)
- **합계 고유 관련 공고: 73건** (목표 70건 충족)
- excludedIrrelevantCount(무관 판단으로 제외): 15건

## 4. 트랙B 이관 목록
- 로그인/캡차로 막혀 조회 실패한 항목 없음
- 잡코리아 "상세요강" 자유서술 본문(담당업무/자격요건 전문, 전형절차)은 구조상 curl/WebFetch로 추출 불가하여 구조화 데이터(지원자격 블록, 메타 description)로 대체 수집함 — 필요 시 브라우저 자동화(JS 렌더링) 도구로 재조회하면 본문 전문 확보 가능

## 5. 백업 파일
- 원티드 상세 원본 42건: `research/raw/wanted/detail_ml_eng_{id}.json`
- 잡코리아 상세 HTML 원본 31건: `research/raw/jobkorea/detail_ml_eng_{giNo}.html`
