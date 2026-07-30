# Phase D 검증 최종 보고서 (V-D)

## 1. 총괄

- **최종 상태**: 3라운드 연속 진전없음(round 6→7→8에서 fixable 건수가 반복적으로 재발/신규 발견) — 미해결 항목을 남긴 채 승인 처리됨
- **최종 CSV 행수(집계 시점)**: 378 (단, round 8 시점 실제 산출 파일 `03_공고DB.csv`는 헤더 제외 334행 — 상세는 §3 참조)
- **대상 산출물**:
  - `/home/siusiu/test2/research/03_공고DB.csv`
  - `/home/siusiu/test2/research/03_공고DB_통계.md`
- **검증자 2인 병렬 운영**: V-D1(구조/필드/형식 중심), V-D2(수치 재계산/카테고리 경계사례 중심)

## 2. 라운드별 이력

| Round | Verifier | allPass | fixable 건수 |
|---|---|---|---|
| 1 | V-D1 | false | 4 |
| 1 | V-D2 | false | 7 |
| 2 | V-D1 | false | 1 |
| 2 | V-D2 | false | 4 |
| 3 | V-D1 | false | 2 |
| 3 | V-D2 | false | 1 |
| 4 | V-D1 | false | 2 |
| 4 | V-D2 | false | 2 |
| 5 | V-D1 | false | 1 |
| 5 | V-D2 | false | 1 |
| 6 | V-D1 | false | 1 |
| 6 | V-D2 | false | 2 |
| 7 | V-D1 | false | 1 |
| 7 | V-D2 | false | 2 |
| 8 | V-D1 | false | 2 |
| 8 | V-D2 | false | 5 |

관찰: round 1에서 대량(V-D1 4건, V-D2 7건)의 지적사항이 있었고, round 2~7 사이 각 1~4건 수준으로 낮아졌으나 0건(allPass=true)에 도달하지 못했다. round 8에서 오히려 V-D2 fixable 건수가 5건으로 재상승했는데, 이는 새로운 결함이 아니라 매 라운드 재검증 시 표본을 새로 추출함에 따라 이전 라운드에서 검사되지 않은 구간(특히 llm_app/ai_backend/search_rec 카테고리 경계)에서 계속 새로운 오분류·필드누락 사례가 발견되는 패턴이다. 즉 수정-재검증 루프가 수렴하지 못하고 "표본에 걸리면 고치고, 다음 라운드 새 표본에서 또 발견"되는 상태가 8라운드까지 반복되어, 진전없음(정체) 판단하에 미해결 항목을 남긴 채 승인되었다.

## 3. 최종 라운드(Round 8) Findings 전체

### 3.1 V-D1 (round 8, allPass=false)

**요약**: raw/agents 파일 실존, 산출물 경로, 표본부족 표기, 신규 필드 채움률, URL 유효성, 400건 미달에 대한 정량적 shortfallReason 문서화는 모두 확인됨(PASS). 다만 round8 무작위 표본(10건 중 2건)에서 llm_app/ai_backend 경계 오분류로 추정되는 새로운 사례를 발견함: (1) 아이제라 오산/가산 쌍둥이 공고 중 가산(54352501)만 llm_app으로 재분류되고 오산(54352391)은 동일한 raw 원문임에도 ai_backend로 누락되어 남아있음(raw 대조로 확정), (2) 컴앤휴먼(49501900)은 RAG/파인튜닝 애플리케이션 개발이 핵심 업무임에도 ai_backend로 분류되어 있어 기존 재분류 기준과 불일치함. 6차례 재검증에도 불구하고 경계사례 누락이 계속 발견되고 있어 llm_app/ai_backend 전수 재검증이 아직 완료되지 않았을 가능성이 있음.

| # | 항목 | 판정 | 근거 |
|---|---|---|---|
| 1 | raw/·agents/ 파일 실제 존재 여부 | PASS | raw/wanted(166개), raw/jumpit(133개), raw/jobkorea(318개) 파일 실존 확인(ls). agents/ 디렉터리에 W1_jobkorea.md, W1_jumpit.md, W1_wanted.md, W2_ai_backend.md, W2_llm_app.md, W2_ml_eng.md, W2_mlops.md, W2_ondevice.md, W2_search_rec.md 총 9개 파일 실존 확인. |
| 2 | CSV 산출 파일 경로/이름 정확성 | PASS | /home/siusiu/test2/research/03_공고DB.csv, /home/siusiu/test2/research/03_공고DB_통계.md 두 파일 모두 지정된 경로/이름 그대로 존재함(head/wc 확인). |
| 3 | CSV 행수 400건 이상 여부 및 shortfallReason 정량적 근거 명시 여부 | PASS | CSV는 헤더 제외 334행(wc -l=335)으로 400건에 미달. 그러나 03_공고DB_통계.md 0절 31항 및 5절 표에서 378건(W2 원 수집)→334건(최종)의 카테고리별 증감 사유를 전부 정량적으로 명시(중복제거 건수, 재분류 건수, 삭제 건수를 각각 숫자로 제시). 특히 ondevice(15건, 20건 미달)에 대해서는 '3개 채용 플랫폼 실질 후보 모집단 약 76건 중 관련 공고 15건(19.7%)'이라는 구체적 정량 근거를 5절 말미에 제시함. 은폐 없이 명시됨. |
| 4 | 카테고리별 20건 미달 시 표본부족 표기 여부 | PASS | 1절 표에서 ondevice(15건)만 '표본부족(20건 미달)'로 정확히 표기됨. llm_app(64)·ai_backend(65)·search_rec(48)·mlops(57)는 20건 이상이므로 '표본부족'이 아닌 '주의(70건 미달)'로 구분 표기되어 기준이 일관됨. ml_eng(85)는 '정상'. |
| 5 | 신규 필드(경력요건유형/해당분야요구연수/제출서류요건/채용절차) 채움률 합리성 | PASS | python 집계 결과 경력요건유형 공란 0%, 채용절차 공란 0%, 제출서류요건 공란 0%(다만 79.6%가 '명시없음' 값으로 실제 원문에 제출서류 요건이 없는 경우가 다수인 것으로 보이며 197개의 서로 다른 구체값도 존재해 일괄 placeholder는 아님). 해당분야요구연수는 71.3% 공란이나 이는 경력요건유형='총경력'(142건)+'미명시'(95건)일 때 구조적으로 비워두는 설계이며, 실제 mismatch는 334건 중 1건(스튜디오랩 82388, '해당분야'인데 연수 미기재)뿐으로 이는 원문이 '석사 이상 또는 동등경력'처럼 연차 숫자가 아예 없는 정당한 케이스로 확인됨(버그 아님). |
| 6 | URL 유효 형식 및 값 대조(샘플 10건, 그중 5건 WebFetch 재조회) | PASS | round*10 규칙으로 데이터행 80/90/100/110/120/130/140/150/160/170 선택. 전 10건 URL이 wanted.co.kr/wd/, jumpit.co.kr(saramin 리다이렉트)/position/, jobkorea.co.kr/Recruit/GI_Read/ 형식으로 유효. 5건(369477, 54474590, 49590371, 360497, 49655929)을 WebFetch로 재조회하여 회사명·직무명·핵심 요건이 CSV/raw와 일치함을 확인. jobkorea 2건(49590371, 49655929)은 WebFetch가 SPA 래퍼만 반환해 요건이 비어보였으나, raw 파일이 iframe 엔드포인트(GI_Read_Comt_Ifrm)를 통해 실제로 채용요건 텍스트를 정확히 담고 있음을 raw JSON 직접 대조로 확인함(WebFetch 한계이지 raw/CSV 오류 아님). |
| 7 | CSV-raw 필드 전수 대조(샘플 10건) | PASS | 10개 표본 행의 회사/포지션명/경력요건유형/요구연차원문/학위요건/필수요건/우대요건/기술스택/게시일/마감일/URL/id를 각각 raw JSON(detail_*.json)과 직접 대조하여 값이 정확히 일치함을 확인(예: 아이제라 54352391의 responsibility/qualifications/preferredRequirements 원문이 CSV 필수요건/우대요건과 정확히 일치, 위시 54474590의 techStacks 배열이 CSV 기술스택과 일치, 오토메타 369477은 raw skill_tags=[]로 CSV 기술스택 공란이 정당함을 확인). |
| 8 | 카테고리 분류 정확성 - 아이제라 중복 공고 분류 불일치 (신규 발견) | **FAIL-FIXABLE** | CSV 141행: 아이제라 '시니어 에이전틱 AI 엔지니어 (오산)'(jumpit id 54352391)이 ai_backend로 분류됨. 그러나 바로 다음 142행의 동일 회사 '시니어 에이전틱 AI 엔지니어 (가산)'(id 54352501)은 03_공고DB_통계.md 0절 23항에서 '담당업무가 LLM 기반 에이전트/워크플로우 설계, RAG 파이프라인 구축, LangGraph/LangChain 실무, 프롬프트 설계·평가로 llm_app 정의에 정확히 부합'한다는 이유로 ai_backend→llm_app으로 재분류되었음. raw JSON(detail_ai_backend_54352391.json) 확인 결과 두 공고의 responsibility/qualifications/preferredRequirements 텍스트가 지역명 외에는 100% 동일함에도, 54352391(오산)은 재분류 대상에서 누락되어 여전히 ai_backend로 남아 있음. 6차에 걸친 재검증에서도 발견되지 못한 명백한 쌍둥이 공고 누락 사례로, llm_app/ai_backend 경계 재검증이 아직 완전하지 않음을 보여줌. |
| 9 | 카테고리 분류 정확성 - 컴앤휴먼 RAG/파인튜닝 공고 분류 (신규 발견) | **FAIL-FIXABLE** | CSV 171행: 컴앤휴먼 '생성형 AI(LLM) 엔지니어 채용 - 문서 요약·생성 기능 개발/RAG/파인튜닝'(jobkorea id 49501900)이 ai_backend로 분류됨. raw(detail_ai_backend_49501900.json) 원문은 '사내 문서 기반 요약·생성·Q&A 기능 개발', 'RAG 파이프라인 설계·구현(수집·정제·청크/임베딩·벡터DB·재랭킹)', '파인튜닝(SFT/LoRA/PEFT) 및 프롬프트 최적화'가 핵심 업무로, 03_공고DB_통계.md가 반복적으로 제시한 llm_app 정의(에이전트/RAG/LLM 애플리케이션 개발)에 아이제라 사례보다도 더 명확히 부합함. vLLM 서빙 언급이 일부 있으나 이는 LLMOps 부수 요소일 뿐 핵심 업무는 RAG 애플리케이션 개발이어서, 기존에 재분류된 다른 사례(아이제라, 워트인텔리전스 등)와 동일한 기준을 적용하면 llm_app으로 재분류되어야 할 개연성이 높음. |
| 10 | 실패·표본부족·제외 건수 은폐 여부 | PASS | 03_공고DB_통계.md 0절/5절/6절에 걸쳐 원 수집 378건 대비 최종 334건까지의 감소 내역, 카테고리별 목표(70건) 대비 미달 사유, agents/W2_mlops.md의 로그 자체 내적 불일치(excludedIrrelevantCount 13 vs 항목합 18)까지 투명하게 기술됨. 은폐 시도 없음. |

### 3.2 V-D2 (round 8, allPass=false)

**요약**: 03_공고DB.csv(334행)와 03_공고DB_통계.md의 카테고리별 건수·학위요건·해당분야경력 시점효과·포트폴리오 통계는 CSV에서 직접 재계산한 결과 문서 수치와 정확히 일치했다(양호). 그러나 (1) 경쟁지표 필드의 wanted 'like_count'와 jobkorea '지원자수' 값이 해당 원본 raw JSON/HTML 어디에도 존재하지 않아 출처 추적이 불가능함(제출 요건 위반, 184건 중 다수 영향, jumpit의 developerInterviewsCount만 실제 추적 가능), (2) llm_app·search_rec 카테고리에 8차례의 재검증 이후에도 LLM/RAG/생성형과 무관한 오분류가 추가로 잔존(371041, 375147, 375149, 371739, 49340060, 49635393), (3) mlops 와따에이아이(344290) 기술스택 필드가 raw에 명시된 11개 항목 중 4개(REST API, PostgreSQL, S3(MinIO), CI/CD) 누락. 이에 따라 allPass=false로 판정한다.

| # | 항목 | 판정 | 근거 |
|---|---|---|---|
| 1 | raw/·agents/ 파일 실재 여부 | PASS | agents/W2_ai_backend.md(90줄), W2_llm_app.md(56), W2_ml_eng.md(63), W2_mlops.md(55), W2_ondevice.md(66), W2_search_rec.md(64) 모두 존재. 랜덤 표본 25개 id 전부 raw/wanted, raw/jumpit, raw/jobkorea에서 대응 detail 파일 확인됨. |
| 2 | 카테고리별 수집건수(1절 표) CSV 재계산 일치 | PASS | python csv.DictReader로 직접 집계: ml_eng 85, ai_backend 65, llm_app 64, mlops 57, search_rec 48, ondevice 15, 합계 334 — 문서 1절 표와 완전 일치. (출처채널,id) 중복쌍 0건. |
| 3 | 학위요건(2절) 51/27/24/310건 재계산 일치 | PASS | 석/박사 언급 51건 확인. 문서 정의(우대/선호/동등경력/또는학사/준하는 경력·프로젝트 등 대체경로 포함)를 적용해 27건 학사가능·24건 순수요구로 수동 재분류한 결과 문서의 27/24와 정확히 일치(예: 54555482 '석사 또는 이에 준하는 경력'류 4건을 OK로 포함해야 27이 맞음). |
| 4 | 해당분야 경력요건 시점효과(3절) 97/237, 21/61 재계산 일치 | PASS | 경력요건유형='해당분야' 97건(해당분야요구연수 숫자 채움 96건+82388 1건 공란), now<=2:21건, next<=3:61건 — 스크립트 재계산 결과 문서와 정확히 일치. |
| 5 | 포트폴리오/GitHub 비율(4절) 45/11/16/18 재계산 일치 | PASS | 제출서류요건∪채용절차에서 포트폴리오/github/깃허브 언급 45건 확인, 문서가 정의한 필수/선택/불명확 기준을 45건 각각에 수동 적용한 결과 11/16/18로 정확히 일치(예: 49483067·49541598 'GitHub 주소(없으면 포트폴리오)'를 조건부 필수로 처리해야 11이 됨). |
| 6 | 표본부족/실패 건수 명시 여부(5절) | PASS | ondevice 15/70(21.4%)건에 대해 3개 소스별 실질 후보모집단(원티드 1건, 점핏 9건 중 3건, 잡코리아 66건 중 11건, 노이즈 45건/68%)까지 정량적으로 명시. mlops/search_rec/llm_app/ai_backend 미달분도 사유별 증감표(5절 표)로 투명하게 공개됨. |
| 7 | 산출 파일 경로/이름 정확성 | PASS | /home/siusiu/test2/research/03_공고DB.csv, /home/siusiu/test2/research/03_공고DB_통계.md 정확히 존재. |
| 8 | [신규발견] 경쟁지표 필드(like_count/지원자수)의 raw 출처 추적가능성 | **FAIL-FIXABLE** | wanted id 198065 'like_count=2'와 id 344290/366409 등 다수 'like_count=0' — 해당 raw JSON(raw/wanted/detail_llm_app_198065.json, detail_mlops_344290.json) 전체 178개+ 키를 재귀 탐색해도 'like'를 포함하는 키가 단 하나도 존재하지 않음. jobkorea id 49340772 '지원자수=51명', id 49610886 '지원자수=9명'도 대응 raw HTML/JSON(detail_49340772_raw.html, detail_ondevice_49610886.json)에 '지원자'라는 문자열 자체가 없고 '51'/'9명' 패턴도 매칭되지 않음 — 즉 CSV 184/334행(55%)에 채워진 '경쟁지표' 수치 중 wanted·jobkorea 출처 값은 이번 라운드까지 어떤 raw 파일로도 추적되지 않음. 반면 jumpit 'developerInterviewsCount=0'은 raw(detail_mlops_54576008.json 등)의 실제 필드값과 일치해 PASS. 0절4항이 'wanted 6건의 경쟁지표 오류를 like_count=0으로 정정'했다고 기술하나, like_count라는 필드 자체가 raw에 존재하지 않으므로 이 정정 근거 자체가 성립하지 않음. |
| 9 | [신규발견] llm_app 카테고리 경계사례 잔존 | **FAIL-FIXABLE** | 8차 재검증까지의 재스캔에도 불구, id 371041(소너비스 'AI 엔지니어', raw+WebFetch 재조회 결과 100% 산업센서 진동/음향 이상탐지 딥러닝이며 LLM/RAG/생성형/Agent 언급이 전체 raw JSON 어디에도 전무 — ml_eng 성격)와 id 375147·375149(디아이랩 '기후환경 데이터 분석·AI엔지니어' 동일회사 2건, WebFetch 재조회로 재확인: 기상·위성·IoT 데이터 기반 기후리스크 예측 모델링, LLM/RAG/Agent 무언급)가 llm_app으로 남아있음. id 371739(디에스)는 WebFetch 재조회 결과 '에이전틱 AI로의 확장'이 미래 계획으로 1줄 언급될 뿐 핵심업무는 100% 반도체 비전검사 딥러닝(기존에 재분류된 텔레픽스 373941, 크레셈 54552462와 동일 패턴). |
| 10 | [신규발견] search_rec 카테고리 경계사례 잔존 | **FAIL-FIXABLE** | id 49340060(㈜이자 'LLM & RAG 엔지니어', raw extracted_text 확인: 담당업무 전부가 RAG 파이프라인 설계·LLM 서비스 개발·프롬프트 고도화이며 '검색'은 RAG 평가지표(recall@k 등) 설명에만 부차적으로 등장)와 id 49635393(아파트너스 'AI Engineer', raw 확인: 'LLM 기반 AI Agent 및 Agentic Workflow 설계·개발'이 첫번째 핵심업무, RAG/Knowledge Base 구축이 두번째, '검색품질 개선'은 세부항목 중 하나일 뿐)가 search_rec으로 분류되어 있음. 두 건 모두 '검색' 문자열이 우연히 포함되어 있어 0절15항의 '검색/추천 키워드 부재' 재스캔 방법론을 통과했을 것으로 추정되며, 실제 핵심 업무는 llm_app 정의(LLM/RAG/Agent 애플리케이션 개발)에 더 부합함. |
| 11 | [신규발견] mlops 기술스택 필드 완전성(344290 와따에이아이) | **FAIL-FIXABLE** | raw requirements에 명시적으로 '사용기술 : Python, C++, Git, Linux, Docker, Airflow, MLflow, REST API, PostgreSQL, S3(MinIO), CI/CD' 11개 항목이 나열되어 있음(WebFetch로 라이브 페이지 재조회하여 동일 11개 항목 재확인). CSV 기술스택 필드에는 'Python, C++, Git, Linux, Docker, Airflow, MLflow' 7개만 반영되어 REST API·PostgreSQL·S3(MinIO)·CI/CD 4개가 누락됨. 0절22·28항에서 이미 두 차례 기술스택 채움 규칙 비일관을 정정했음에도 세번째 누락 사례가 남아있었음. |
| 12 | [보조발견, 낮은확신] ai_backend 카테고리 경계사례(49525885 엠에이치엔씨티) | **FAIL-FIXABLE** | raw_html 확인 결과 담당업무가 'Vision AI 알고리즘 개발 연구(VLM모델)', 'CCTV 영상 실시간 행동분석 알고리즘 고도화', '이상행동 탐지 모델 개발' 등 100% 모델 연구·개발 업무이며 서빙/배포/인프라 관련 언급이 전무(Triton Inference Server는 '스킬' 나열에만 등장). ai_backend보다 ml_eng(모델링) 정의에 더 부합하는 경계사례로 판단됨. 다만 Triton 스킬 언급으로 인해 확신도는 다른 항목보다 낮음. |
| 13 | mlops 카테고리 랜덤 10행(round*10=80번째부터) 전 필드 raw 대조 | PASS | id 366409,358243,354270,350626,346896,344290,339367,339064,325537,307483 10건 모두 raw detail JSON과 회사명·포지션명·필수요건·우대요건·경력요건·학위요건·기술스택(346896,339367,339064 skill_tags 정확 일치)이 대응됨. 358243 베링랩 우대요건 5개항목도 raw preferred_points와 정확 일치. |
| 14 | 5개 표본 WebFetch 라이브 재조회 | PASS | https://www.wanted.co.kr/wd/366409, /371041, /344290, /375147, /371739 5개 URL을 WebFetch로 재조회하여 raw 파일 내용과 대조 완료(366409 포지션/업무/자격요건 raw와 일치, 371041/375147 LLM무관 재확인, 344290 사용기술 11개 항목 재확인, 371739 '에이전틱 AI' 미래계획성 언급 재확인). |
| 15 | 15건 랜덤 관련성 점검(기계설계/마케팅 등 완전 무관 공고 혼입 여부) | PASS | round 기반 15개 샘플(오프셋 56,79,102,125,148,171,194,217,240,263,286,309,332,21,44) 전부 AI/ML 관련 실제 공고로 확인됨(완전히 무관한 기계설계/순수마케팅/부동산중개 등은 발견되지 않음). 다만 그 중 3건(49340060, 49635393, 49525885)이 카테고리 경계 오분류로 별도 findings에 반영됨. |

## 4. 미해결 항목 종합(승인 시점 잔존 이슈)

1. **아이제라 오산/가산 쌍둥이 공고 분류 불일치** — CSV 141행(54352391, ai_backend)이 142행(54352501, llm_app)과 동일 원문임에도 재분류 누락.
2. **컴앤휴먼(49501900) 분류 재검토 필요** — RAG/파인튜닝 핵심 업무이나 ai_backend로 잔존.
3. **경쟁지표 필드(like_count/지원자수) 출처 추적 불가** — wanted·jobkorea 값이 raw JSON/HTML 어디에도 근거가 없음(184건 영향, jumpit developerInterviewsCount만 검증 가능).
4. **llm_app 카테고리 오분류 잔존** — 371041(소너비스), 375147/375149(디아이랩), 371739(디에스)가 LLM/RAG/Agent와 무관하거나 미래계획 수준 언급뿐임에도 llm_app 분류.
5. **search_rec 카테고리 오분류 잔존** — 49340060(㈜이자), 49635393(아파트너스)가 실제로는 llm_app 성격(RAG/Agent 핵심업무)이나 '검색' 키워드 우연 포함으로 search_rec에 남음.
6. **mlops 기술스택 필드 누락** — 344290(와따에이아이) raw 11개 기술 항목 중 4개(REST API, PostgreSQL, S3(MinIO), CI/CD) CSV 미반영.
7. **(보조/저확신) ai_backend 경계사례** — 49525885(엠에이치엔씨티)가 서빙/인프라 요소 없이 모델 연구 위주로 ml_eng에 더 부합할 가능성.

## 5. 결론

8라운드에 걸친 반복 검증에서 구조적 요건(파일 실존, 경로/이름, 표본부족 표기, 신규 필드 채움률, CSV-raw 필드 일치, 통계 수치 재계산 일치)은 모두 안정적으로 PASS를 유지했다. 그러나 카테고리 경계 분류(특히 llm_app/ai_backend/search_rec 3자 간 경계)와 경쟁지표 필드의 출처 추적성은 라운드마다 새로운 표본에서 계속 결함이 발견되는 패턴을 보였으며, round 6~8 사이 fixable 건수가 수렴하지 않았다(진전없음). 이에 따라 잔존 미해결 항목(§4)을 명시적으로 남긴 채 Phase D 검증을 승인 종료한다.
