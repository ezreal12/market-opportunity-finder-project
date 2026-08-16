# 작업 이력

### 2026-07-21 (이어서): idea-market-validator를 MOF와 재대조해 누락 10건 보강 + 별도 git repo화

- **작업 내용**: 사용자 요청으로 idea-market-validator 스킬을 MOF(market-opportunity-finder)와 항목별로 재대조 → Stage 5(진입방향구체화) 통째 누락, C판정 즉시포기 방지 로직 누락, OSS지배력 판단기준 누락, 독립검증 원칙 누락, gotcha 7건 누락, evals.json 부재 등 10건 확인. MOF는 전혀 건드리지 않고(사용자 명시 지시) idea-market-validator에만 전부 반영.
- **git 작업**: `.claude/skills/idea-market-validator/`를 별도 git repo로 init(MOF·browser-mcp-access와 동일 패턴) → 초기 설계 상태로 1차 커밋(ac05308) → 10건 보강 후 2차 커밋(d6c43f7).
- **사용 스킬**: 없음(기존 대화 컨텍스트 기반 직접 검토·수정)
- **결과**: 성공. skill-creator quick_validate 통과, JSON 유효성 통과, 전 파일 600줄 이하.
- **비고**: 스킬 루트(프로젝트 최상위) git repo에는 아직 idea-market-validator가 커밋되지 않은 상태(untracked) — 필요시 별도 요청 시 반영.

### 2026-07-21: idea-market-validator 스킬 신규 개발

- **작업 내용**: 사용자가 이미 갖고 있는 아이디어(1개 이상)를 "진짜 팔릴까/시장 기회인가"로 검증하는 새 스킬 `idea-market-validator` 설계·개발. brainstorming으로 판정 틀(6관문→솔로핏 제외 5관문)·타겟 파악 방식(선택 입력+추론)·복수 아이디어 처리(독립검증+비교표)·시작 단계(솔로핏 게이트 없음)를 확정. 이후 자체 비판적 검토로 Crunchbase/SpyFu 도구 순서 문제(경쟁사 이름 필요 vs 조회 시점)를 발견해 Step 4를 4-가/4-나로 분리.
- **핵심 사건**: 도구 실현 가능성 검증을 위해 서브 에이전트 8개를 병렬 dispatch(Google Trends·Crunchbase·SpyFu·AlternativeTo·G2·Capterra·Product Hunt·AppSumo) → 전부 chrome-devtools MCP를 써서 "대부분 완전 차단"으로 결론. 사용자 요청으로 메인 에이전트가 browsermcp로 직접 재검증 → 거의 전부 정상 작동함을 확인(LRN-20260721-001). 이 발견을 SKILL.md 절대 규칙 12로 반영.
- **사용 스킬**: brainstorming(설계), dispatching-parallel-agents(8개 도구 병렬 검증), skill-creator(스킬 스캐폴딩·검증)
- **결과**: 성공. `.claude/skills/idea-market-validator/` 신규 생성 — SKILL.md(267줄) + references 9개 파일(전부 600줄 이하), quick_validate.py 통과
- **소요 시간**: 세션 1회(장시간, MOF 도구 확장 논의에서 방향 전환 포함)
- **비고**:
  - G2는 세션당 1회 사람이 캡차를 풀면 이후 자유 접근 가능(실측)
  - Crunchbase는 로그인 없이도 펀딩 라운드 수·경쟁사명·투자자 수는 보이나 정확한 $금액·날짜는 Pro 전용으로 흐림 처리
  - Capterra는 제품 페이지는 열리지만 사이트 내 검색(`/search`)을 자동화로 건드리면 세션 전체가 하드 블록(robots.txt 확인)
  - `market-opportunity-finder`에도 browsermcp 전용 규칙(규칙 12에 해당)을 승격할지는 별도 검토 필요(아직 미반영)


---

### 2026-06-24 (세션 2): market-opportunity-finder Stage 4~5 완료 (독립 자동차 수리점 A판정)

- **작업 내용**: 이전 세션 Stage 4 결과 research-log.md 기록 + Stage 5 병렬 4에이전트 실행(JTBD/타겟/가격/차별화 동시 조사) + 최종 출력 문장 작성
- **사용 스킬**: dispatching-parallel-agents (Stage 5 4개 에이전트 병렬), market-opportunity-finder Stage 4~5
- **결과**: 성공. 독립 자동차 수리점(811111) A판정(견고) 확정, Stage 5 진입 방향 완성
  - 제3의 문: "$100~$178 구간 QB 직접 연동 + 깔끔한 UX + 월별 취소 가능 클라우드 제품 공백"
  - JTBD 7개 패턴 확인, 타겟(군집 B: 베이 1~3개, 직원 2~5명, Owner/Technician), 경쟁사 8개 pricing 실측
  - 차별화 확정: QB 연동 3rd-party 커넥터 의존이 5개사 공통 구조적 실패 (5개사 × 5개+ 소스 교차 검증)
- **소요 시간**: 2세션 연속 (컨텍스트 압축으로 분리)
- **주요 막힘**: Reddit 전면 차단 (이번 세션도 동일), G2 HTTP 403, autoshopowner.com 403 — Capterra/SoftwareAdvice/diag.net/garagejournal.com으로 커버
- **산출물**: market-research/2026-06-24/research-log.md (완성본)

---

### 2026-06-24: market-opportunity-finder 전체 파이프라인 완료 (Stage 0~5)

- **작업 내용**: 힌트 없음(오디언스 출발)으로 /market-opportunity-finder 실행. Stage 0: 53개 후보 발굴(7개 오디언스 소스 + NAICS 1,012개 6자리 코드 강제 분해 + 독립 감사 2회). Stage 1~5: 상위 2개 후보(524291 독립 손해사정사·624410 홈데이케어) 전 과정 검증.
- **사용 스킬/도구**: dispatching-parallel-agents(Stage 0 병렬 서브에이전트 다수, Stage 1~5 두 후보 병렬), WebSearch·WebFetch·Pullpush API(Reddit 우회)·CatAdjuster.org·Capterra 직접 읽기
- **결과**: 524291 A판정(6관문 전부 생존, 구조적 영구 해자), 624410 A*판정(재포지셔닝 조건부). 최종 리포트: market-research/2026-06-24/final-report.md
- **소요 시간**: 2세션 (컨텍스트 압축 1회)
- **주요 막힘**: Reddit 전면 차단, G2 HTTP 403, pebbledesk.app ECONNREFUSED, 브라우저 MCP 미연결 — 전부 대체 소스로 커버

---

### 2026-06-24: 6개 A 판정 결과 적대 감사 + 근본원인 분석 + 규칙 수정

- **작업 내용**: 직전 세션 산출물(6개 A 판정)을 독립 적대 감사 3팀(데이터품질·방법론충실성·결론견고성)으로 검증 → 전부 4/10. 핵심 결함(Reddit 1차정독 0건·벤더 광고 지불증거·무덤 탈락 0개·"A⚠️" 임의등급) 적발. 규칙 2 위반 근본원인을 웹 조사(LLM 실패 양식 7건)로 규명. always-loaded 웹검색 규칙에서 Tavily/Memory MCP 강제 제거 + 차단 대응 강화. SKILL.md·gotchas.md 수정.
- **사용 스킬/도구**: Agent(적대 감사 병렬 3팀), WebSearch/WebFetch(LLM 실패양식 조사)
- **결과**: 부분 완료 — 결함 규명 및 규칙 수정 완료. 6개 결과는 "검증된 사실"→"유망 가설"로 강등. 332710 CNC·C24 트레이더만 증거 견고(ROBUST), 621330은 BROKEN.
- **소요 시간**: 1세션
- **비고**: 6개 A 판정은 브라우저로 1차 증거 재수집 또는 랜딩페이지 검증 전까지 신뢰 보류. 상세: ERR-20260624-001, LRN-20260624-001.

---

### 2026-06-23: market-opportunity-finder 스킬 전체 파이프라인 완료

- **작업 내용**: Stage 0~5 전체 실행 (솔로 개발자 시장 기회 6개 A 판정 발굴)
  - Stage 0: NAICS 1,012개 전수 + 오디언스 발굴 + 솔로핏 게이트 (통과 22개)
  - Stage 1~3: 8개 후보 페인 채굴 + 지불 증거 + 킬존 판별 (병렬 에이전트)
  - Stage 3.5: 적대적 검증 6개 후보 (병렬 6개 에이전트)
  - Stage 4: 6관문 판정 — A 순수 3개, A⚠️ 3개
  - Stage 5: 진입 방향 구체화 6개 (병렬 6개 에이전트)
- **사용 스킬**: market-opportunity-finder, dispatching-parallel-agents
- **결과**: 성공 / A판정 6개 발굴
  - C14 지붕계약자: $49~$249/월 supplement tracking 파이프라인 (구간 0개)
  - 332710 CNC샵: $49~$89/월 견적+잡코스팅 SaaS (구간 0개)
  - C22 뮤직프로듀서: $15~$49/월 비트 라이선스 생애주기 CRM (구간 0개)
  - C24 데이트레이더: $149~$299/년 멀티레그+wash sale 통합 (구간 0개)
  - 621330 정신건강상담사: $49~$75/월 그룹치료 자동화 솔로 친화 (PIMSY 차별화)
  - C8 팟캐스터: $19~$39/월 인터뷰쇼 워크플로우 허브 (PodTask 이탈 즉시 타겟)
- **소요 시간**: 세션 2회 (컨텍스트 초과로 분할)
- **비고**:
  - Stage 3.5에서 신규 경쟁자 발견 (PIMSY EHR — Stage 3 미포착)
  - C22 $2B 수치 과장 → $397M~561M으로 수정
  - 병렬 에이전트 12개 동시 실행 성공 (Stage 3.5 6개, Stage 5 6개)

---

### 2026-06-21: NAICS 벤더링

- **작업**: 검증된 NAICS 2022 6자리 xlsx(1,012코드)를 스킬에 `references/data/naics-2022-6digit.csv`(헤더 + 1,012행)로 벤더링 + `references/data/README.md` 작성. (mof-redesign-plan Task 1)
- **결과**: 성공. wc -l=1013, 섹터 24개 일치, 빈 제목 0, csv 표준 재읽기 1012행, 공식 NAICS 8건 교차검증 OK.
- **비고**: 플랜의 "n번째 코드↔n번째 제목 위치 페어링" 폴백은 **금지** — sharedStrings가 dedup/리치텍스트라 위치 페어링이 1012행 중 948행에서 어긋남. 반드시 행 단위로 B열 공유문자열 인덱스를 따라가야 하고, sharedStrings는 flat `<t>`가 아닌 `<si>` 단위로 파싱(멀티 `<t>` run 연결)해야 인덱스 정렬·빈제목이 안 깨짐.

---

### 2026-06-18: market-opportunity-finder 실제 계정 세팅 (브라우저 MCP 협업) — 전체 완료

- **작업 내용**:
  - SimilarWeb 무료 계정 로그인 확인 (`pro.similarweb.com`, Siusiu_시우시우)
  - Trustpilot 소비자 계정 로그인 확인 (10페이지 제한 해제 실측: amazon.com 11페이지 접근 성공)
  - Reddit Pro 비즈니스 계정으로 재가입 (`u/Lower-Annual-9429`, Frameout, Startups, Trends 탭 즉시 접근 확인)
    - 처음 "개인용" 선택 → 대기자 명단 → "비즈니스" 재선택 → 즉시 접근 성공
  - Reddit Pro URL 오류 발견 및 수정: `reddit.com/business`(404) → `reddit.com/reddit-pro`
  - Google Ads 키워드 플래너 접근 확인: 계정 254-676-6262, "검색량 및 예상 실적 조회하기" 카드 정상 표시
  - SKILL.md, tools-setup-guide.md Reddit Pro 관련 내용 전면 수정
  - ERRORS.md 신규 작성 (ERR-20260618-001: Reddit Pro URL 오류)

- **사용 스킬**: browser-mcp-access

- **결과**: 전체 완료 (SimilarWeb ✅, Trustpilot ✅, Reddit Pro 비즈니스 ✅, Google Ads KP ✅)

- **소요 시간**: ~30분

- **비고**:
  - Reddit Pro 실제 URL: `reddit.com/reddit-pro` (사이드바 "Reddit Pro 베타" 링크로 접근)
  - `reddit.com/business` 404, `pro.reddit.com` → Reddit 홈 리다이렉트 (둘 다 잘못된 URL)
  - 베타 이전까지 대체: `reddit.com/search` 또는 Google `site:reddit.com "[키워드]"` 검색

---

### 2026-06-18: market-opportunity-finder 도구 세팅 가이드 작성

- **작업 내용**:
  - 4개 서브 에이전트를 병렬로 실행해 Google Ads KP, Reddit Pro Trends, SimilarWeb, Trustpilot의 2025~2026 최신 가입 절차를 웹 검색으로 검증
  - 중요 오류 발견: Reddit Pro Trends는 `ads.reddit.com`이 아니라 `reddit.com/business`(Reddit Pro)에 위치. Reddit Ads 계정 불필요, 완전 무료.
  - `tools-setup-guide.md` 신규 작성 (~300줄, 8개 도구 전체 세팅 가이드)
  - `SKILL.md` 수정: Reddit Pro Trends 위치 정보 수정, tldrlegal.com 항목의 choosealicense.com 대체 표기 제거

- **사용 스킬**: dispatching-parallel-agents (4개 검색 에이전트 병렬 실행)

- **결과**: 완료 (커밋 1a937ed)

- **소요 시간**: ~30분

- **비고**:
  - Google Ads KP: "캠페인 없이 계속" 옵션 2026년에도 존재 (Expert Mode 전환 필수)
  - Reddit Pro Trends: 2025년 1월 CES에서 공식 발표, 현재도 정상 운영 중
  - SimilarWeb: 영구 무료 계정 존재, 신용카드 불필요, 1개월/항목당 5개 제한
  - Trustpilot: 소비자 계정으로 10페이지 제한 해제, Google/Apple/Facebook 소셜 로그인 지원

---

### 2026-06-18: market-opportunity-finder 스킬 설계 및 작성

- **작업 내용**:
  - 브레인스토밍 스킬로 10개 이상의 Q&A를 통해 스킬 설계 완료
  - `/home/siusiu/new_skill_test/.claude/skills/market-opportunity-finder/SKILL.md` 신규 작성 (최종 ~420줄)
  - 5단계 파이프라인 확정: Stage 0(필터링) → Stage 1(트렌드 분석) → Stage 2(페인포인트) → Stage 3(공급 조사) → Stage 4(A/B/C 판정) → Stage 5(진입 방향)
  - 브레인스토밍 백업 문서 작성: `.claude/docs/market-opportunity-skill-brainstorm-2026-06-18.md`
  - 브레인스토밍 문서 + browser-mcp-access 참조 자료 교차 검증으로 11개 누락 항목 발굴 및 전부 반영

- **사용 스킬**: brainstorming

- **결과**: 완료

- **소요 시간**: 세션 2회 (컨텍스트 초과로 /compact 1회 발생)

- **주요 설계 결정**:
  - 입력값 전부 선택 사항 (입력 없으면 Google Trends 자동 출발)
  - CPC $0.30 이상만 통과하는 2단계 필터 (카테고리 블라인드)
  - A/B/C 판정 체계 (C는 즉시 중단 아닌 수익화 가능성 탐색)
  - Reddit이 Google Trends보다 4주 선행 지표
  - 18개 무료 도구 목록 확정

- **비고**:
  - GummySearch 2025년 11월 폐쇄 확인 → 제외
  - F5Bot, PainMap 제외 (일회성 리서치에 부적합)
  - Google Ads KP는 브라우저 분업 패턴 필수
  - Google Trends 차트는 screenshot 필수 (snapshot 불가)

### 2026-06-21: market-opportunity-finder evals 갱신 (Task 2, 테스트-퍼스트)
- **작업 내용**: evals/evals.json에 failure_taxonomy FT-10~14(무덤 오판·킬존 정면충돌·공개목록 수렴·오프라인 영세업 통과·미래형 지불 맹신) 5개 + scenario_evals scn-third-door-gate·scn-audience-first-seed·scn-grave-vs-corner 3개 추가. 기존 trigger_evals·FT-1~9·기존 scenario 4개 보존, 추가만 수행.
- **사용 스킬**: using-superpowers(스킬 탐색), verification-before-completion(JSON 유효성·항목 보존 증거 검증)
- **결과**: 성공 (JSON 유효 PASS, FT 14개, scenario 7개, 기존 항목 전부 보존 확인)

### 2026-06-21: MOF 개편 Task 3~8 (references 6종)
- **작업**: audience-sources.md·payment-evidence.md·third-door-judgment.md 신규 + stage4-dominance.md(킬존vs해자)·tools.md(census 정적파일 패턴·오디언스 소스)·gotchas.md(신규 함정 9개) 갱신
- **사용 스킬**: subagent-driven-development(태스크별 서브에이전트), dispatching-parallel-agents(6개 병렬, 파일 비충돌)
- **결과**: 성공. 6파일 60~99줄, 상호참조 무결, 기존 내용 보존
- **비고**: 공유 파일 done-tasks 경합 방지 위해 서브에이전트는 미기록, 메인이 일괄 기록

### 2026-06-21: MOF 개편 Task 9~11 (SKILL 재작성·셋업·최종검증)
- **작업**: SKILL.md 전면 재작성(365줄, 오디언스 출발·6관문·데스크전용·B안) / tools-setup-guide 갱신 / 외부 적대적 감사 후 수정
- **사용 스킬**: subagent-driven-development, writing-skills, verification-before-completion
- **결과**: 성공. 11태스크 전부 완료, 참조 무결, 600줄 준수, evals 정합
- **비고**: 외부 감사가 CPC/지속성 단독게이트가 tools-setup(229)·gotchas(9·27·32)에 *누수*된 것을 적발 → 7개 편집으로 수정

### 2026-08-02: D축 3차 재탐색 — 킬존 선확인 방식 (특허사무소·손해사정사 이후 3번째 시도)
- **작업 내용**: 법률·보험·금융 어드바이저리 계열이 아닌 새 업종 8개 가설(번역에이전시·물류통관·건설감리·웨딩/기업이벤트·펫훈련다단계·인테리어시공코디네이션·유튜브콘텐츠제작 + 미완료 1개 장례상조)에 대해 페인 조사보다 먼저 킬존(경쟁사)부터 스캔. 7개는 fork 서브에이전트 병렬 발사, 그중 3개가 배정 과제를 벗어나 전체 과제를 재수행(LRN-20260802-002 참조)해 우연히 산출물 파일을 직접 작성. 메인 세션이 별도로 건설감리·콘텐츠제작대행 2개를 정밀 재스캔해 "경쟁 없음"으로 오판됐던 두 후보를 각각 한국 스타트업 "빌드하다(BuildDa)"와 Onethread/Krock.io 발견으로 탈락 재분류하고 최종 파일을 통합·정리.
- **사용 스킬**: web-search 에스컬레이션 사다리(WebSearch→WebFetch, 브라우저 미사용 지시 준수), dispatching-parallel-agents(fork 7개 병렬)
- **결과**: 8개 가설 전부 킬존 단계에서 원문 근거로 탈락 확정, 1개(장례상조)는 서브에이전트 오류로 미조사. O 판정 후보 0개. 3연속(특허사무소→손해사정사→이번 8개) 동일 패턴 실패로 D축 폐기 권고.
- **소요 시간**: 약 25분(서브에이전트 대기 포함)
- **비고**: fork를 같은 메시지에서 여러 개 동시 발사하면 일부가 "자기 자신이 병렬 조율자"로 착각해 배정 범위를 벗어나는 현상 최초 관측(LRN-20260802-002로 기록, 3회 반복 시 규칙 승격 대상). 산출물: `market-research/2026-08-02/axis-D-third-attempt-draft.md`
