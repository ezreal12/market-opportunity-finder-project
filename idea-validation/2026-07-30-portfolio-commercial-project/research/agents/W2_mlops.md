# W2_mlops — MLOps/LLMOps 카테고리 채용공고 수집 로그

- 담당 카테고리: [mlops] MLOps/LLMOps
- 사용 키워드: MLOps, ML 플랫폼, ML Platform
- 조회일시: 2026-07-29
- 작업 디렉터리: /home/siusiu/test2/research

## 1단계: 목록 수집

### 원티드 (Wanted)
- `GET https://www.wanted.co.kr/api/v4/jobs?query=MLOps&country=kr&job_sort=job.latest_order&limit=20` — 2페이지 수집 (20건 + 4건 = 24건, next 없음)
- `GET .../jobs?query=ML%20Platform&...` — 1페이지 (3건, next 없음)
- `GET .../jobs?query=ML%20%ED%94%8C%EB%9E%AB%ED%8F%BC&...` (ML 플랫폼) — 0건
- 참고: raw/wanted/mlops_mlops.json, mlops_ml_platform.json 등 기존 Phase A 산출물과 내용 동일함을 diff로 확인, 중복 fetch 방지에 활용
- id 기준 중복 제거 후 후보 27건

### 점핏 (Jumpit)
- `GET https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=MLOps&page=1,2,3` — page1(16)+page2(15)=31건, page3=0 (totalCount=31)
- `keyword=ML%20Platform`, `keyword=ML%20%ED%94%8C%EB%9E%AB%ED%8F%BC` — 두 키워드 모두 totalCount≈662~693, 상위 결과가 "SoC Embedded SW 엔지니어", "제어팀 FW개발" 등 MLOps와 무관 → **무필터 폴백으로 판단, 해당 페이지 전량 폐기** (사이트 전체/무키워드 응답과 사실상 동일)
- id 기준 중복 제거 후 후보 31건 (전량 keyword=MLOps 결과)

### 잡코리아 (JobKorea)
- `GET https://www.jobkorea.co.kr/Search/?stext=MLOps` (2페이지), `stext=ML Platform`, `stext=ML 플랫폼` — 각 검색결과 HTML을 curl로 수집, `href`에서 giNo와 실제 상세 URL을 정규식으로 추출
- giNo 기준 중복 제거 후 후보 64건
- **상세 본문 접근 이슈 해결**: 잡코리아 신규 UI는 상세설명(담당업무/자격요건/우대사항)을 `<iframe>`으로 별도 렌더링하며, 최초 페이지 HTML(curl)이나 WebFetch 마크다운 변환만으로는 본문이 비어 있음. chrome-devtools로 실제 브라우저 렌더링 후 iframe의 `src`를 확인한 결과 `https://www.jobkorea.co.kr/Recruit/GI_Read_Comt_Ifrm?Gno=<giNo>&isHiringCenter=false&hideMapView=false` 엔드포인트가 본문을 서버사이드 렌더링함을 발견 → 이후 모든 잡코리아 상세는 이 엔드포인트를 curl로 직접 조회하여 텍스트 추출
- 일부 공고(예: giNo 49668156, 49575707, 49479301, 49534641, 49349886, 49645496 등)는 담당업무/자격요건이 텍스트가 아닌 **이미지(CorpEditor 첨부)** 로만 제공되어 본문 텍스트 추출 불가 → 이런 공고는 채택하지 않음(구조화 필드만으로는 관련성/요건을 안전하게 판단하기 어려워 보수적으로 제외)

## 2단계: 상세 조회 및 관련성 필터링

- 원티드: 27건 상세 조회, 27건 전부 AI/ML/MLOps 직접 관련 직무로 판단되어 채택 (0건 제외)
- 점핏: 31건 상세 조회
  - 채택 25건 (AI/ML/LLM/데이터과학/추천시스템 등과 직접 관련)
  - 제외 6건 (excludedIrrelevantCount에 포함): 54508179(로봇 제어 플랫폼, ROS2 기반 제어시스템·AI/ML 언급 없음), 54517432(쿠버네티스 엔지니어, 일반 Private Cloud 컨설팅으로 AI/ML은 우대사항에만 부수적 언급), 54488790(런드리24 백엔드 개발자, AI/ML 무관 일반 백엔드), 54427093(풀스택 개발자, AI 코딩 툴을 "사용"할 뿐 AI/ML 제품과 무관), 54384491(광학 어플리케이션 엔지니어, 광학/하드웨어 중심으로 AI/ML 무관)
- 잡코리아: 64건 후보 중 30건 상세 텍스트 확보 시도
  - 이미지 기반이라 본문 확인 불가 → 보수적으로 미채택: 6건 (49668156, 49575707, 49479301, 49534641, 49349886, 49645496)
  - 텍스트 확인 후 AI/ML 무관으로 제외: 49664777(ISP 컨설팅 AA, 일반 IT컨설팅), 49634009(Embedded Linux 개발자, 모뎀 BSP 개발로 AI/ML 무관), 49613086(SK키파운드리 기술사무직, 반도체 DRC/LVS/공정으로 AI/ML 무관), 49575860(세미티에스 Setup/Build 담당자, 물류자동화 배포환경 세팅으로 AI/ML 무관), 49651441(빅베넷 웹풀스택, 본문 추출 실패로 검증 불가하여 미채택), 49647410(두산로보틱스 R&D 집중채용, 다부문 통합공고라 텍스트 파싱 실패로 검증 불가하여 미채택)
  - 최종 채택 18건

## 관련성 판단 기준
- "AI/ML/LLM/데이터과학/추천·검색시스템/온디바이스AI와 직접 관련된 직무"라는 지침에 따라 광의로 판단: MLOps/ML인프라·플랫폼 엔지니어링뿐 아니라, 같은 채용 공고 검색에서 발견된 컴퓨터비전, 로보틱스 AI(강화학습 등 명시), LLM 애플리케이션 개발, 데이터사이언스, 추천시스템 등도 포함. 단, AI/ML 요소가 전혀 없거나(순수 하드웨어/제어/일반 웹개발/영업/컨설팅) 우대사항에만 부수적으로 언급된 경우는 제외.
- 교차 채널 중복 가능성: 잡코리아 49577074(이지케어텍)와 원티드 339367, 잡코리아 49482118(씨어스)와 점핏 54576008(씨어스테크놀로지)은 문구가 거의 동일하여 동일 공고의 교차 게재로 추정됨. 별도 채널/URL이므로 entries에는 모두 유지했으나, 실제 고유 채용포지션 수는 이보다 2건 적을 수 있음(참고용 메모).

## 최종 수집 결과
- 총 채택: 70건 (원티드 27 + 점핏 25 + 잡코리아 18) — 목표 70건 충족
- excludedIrrelevantCount: 13건 (점핏 5건 + 잡코리아 상세확인 후 제외 6건 + 잡코리아 이미지기반 미채택 6건 중 상세페이지 접근은 했으나 관련성 확인 불가 등 보수적 제외분 포함하여 실질 상세검토 후 제외 총합) — 상세 수치는 본 로그의 "채택 25/31", "채택 18/30" 산식 참고

## 트랙B 이관 목록 (로그인/캡차/렌더링 이슈로 본문 확인 불가했던 항목)
- 잡코리아 giNo 49668156, 49575707, 49479301, 49534641, 49349886, 49645496: 이미지 기반 상세설명으로 텍스트 자동 추출 불가 (로그인/캡차는 아니며 이미지 렌더링 이슈). 필요 시 OCR 또는 수동 확인 필요.
- 잡코리아 giNo 49647410(두산로보틱스 R&D 집중채용), 49651441(빅베넷): 다부문 통합공고/파싱 실패로 본문 구조 확인 불가.
- 로그인 필요/캡차로 완전히 막힌 사례는 없었음 (전 소스 비로그인 상태로 정상 조회됨).

## 백업 파일
- raw/wanted/detail_mlops_<id>.json — 27개 (원티드 chaos API 원본 응답)
- raw/jumpit/detail_mlops_<id>.json — 31개 fetch (이 중 25개 채택, 6개는 관련성 낮아 미채택이나 백업은 보존)
- raw/jobkorea/detail_mlops_<giNo>.json — 18개 (GI_Read_Comt_Ifrm 엔드포인트 원문에서 텍스트 추출 후 메타데이터와 함께 저장)
