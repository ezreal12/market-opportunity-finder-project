# Phase A — 소스 접근성 점검 결과

조회일: 2026-07-29
방법: WebFetch/WebSearch 우선 시도 → 실패 시 Browser MCP 필요로 분류

## 요약 표

| 소스 | 접근 결과 | 이후 조사 방법 | 비고 |
|---|---|---|---|
| **원티드 (wanted.co.kr)** | ✅ 성공 (내부 API) | **WebFetch로 API 직접 호출** | `https://www.wanted.co.kr/api/v4/jobs?query=<검색어>&country=kr&job_sort=job.latest_order` — 정상 JSON 반환, 로그인 불필요. 일반 HTML 페이지는 SPA 껍데기만 나오므로 반드시 API 엔드포인트로 접근 |
| **점핏 (jumpit.saramin.co.kr)** | ✅ 성공 (내부 API) | **WebFetch로 API 직접 호출** | `https://jumpit-api.saramin.co.kr/api/positions?sort=recent&job_category=<id>` — 정상 JSON, 총 공고 수까지 포함. HTML 페이지(jumpit.saramin.co.kr/positions)는 SPA 껍데기뿐이라 사용 안 함 |
| **잡코리아 (jobkorea.co.kr)** | ✅ 성공 | WebFetch로 검색 URL 직접 조회 | 로그인/캡챠 없이 실제 공고 목록(회사명·연봉·경력 등) 정상 노출. 가장 접근이 쉬운 소스 |
| **사람인 (saramin.co.kr)** | ⚠️ 부분 성공 | WebFetch 재시도 필요, 안 되면 Browser | 검색결과 건수(2,462건)는 표시되나 목록 자체가 비어 보임. 자체 API 엔드포인트 탐색 필요 (재시도 대상) |
| **잡플래닛 (jobplanet.co.kr)** | ❌ 403 Forbidden | **Browser MCP + 로그인 필요** | 유료 구독 로그인 상태에서만 열람 가능한 핵심 소스. Phase E에서 집중 투입 |
| **블라인드 (teamblind.com)** | ⚠️ 부분 성공 | Browser MCP로 정확한 채용/연봉 경로 확인 필요 | 메인 페이지(`/kr`)는 로그인 없이 열림. `/kr/jobs` 경로는 404 — 실제 채용/연봉 정보 경로를 브라우저로 재탐색 필요 |
| **DART 전자공시 (dart.fss.or.kr)** | ✅ 성공 | WebFetch로 회사별 검색 | 메인 페이지 정상, 통합검색·기업개황 기능 확인. 회사명으로 사업보고서 내 "1인평균급여액" 검색 예정 |
| **크레딧잡 (kreditjob.com)** | ❌ SSL 인증서 오류 | **Browser MCP 필요** | `unable to get local issuer certificate` — http/https 모두 실패. WebFetch 도구 자체의 인증서 체인 문제로 추정, 브라우저에서는 정상 열릴 가능성 높음 |
| **네이버 채용 (recruit.navercorp.com)** | ✅ 성공 | WebFetch로 직접 조회 | 실제 공고 목록 정상 표시, 로그인 불필요 |
| **카카오 채용 (careers.kakao.com)** | ❌ SPA 껍데기만 | Browser MCP 또는 API 엔드포인트 탐색 필요 | "카카오 영입" 타이틀만 노출, 실제 목록 미표시 |
| **링크드인 (linkedin.com/jobs)** | ⚠️ 부분 성공 | 우선순위 낮음 (영어 제약으로 후보 축소됨) | 목록 일부는 로그인 없이 보이나 "Sign in to view more" 제한. 국내 시장 중심 조사이므로 보조 소스로만 사용 |

## 다음 조치 (사용자 조치 필요)

Browser MCP로 넘어가기 전에, 아래 사이트들에 대해 **로그인을 한 번에 부탁드립니다**:

1. **잡플래닛** — 유료 구독 계정으로 로그인 (연봉 데이터 조사의 핵심 소스)
2. **크레딧잡** — 로그인 필요 여부는 불확실하나, SSL 오류가 브라우저에서도 재현되는지 확인 차 브라우저로 한번 접속해주시면 좋겠습니다 (로그인이 필요하면 그때 요청드리겠습니다)
3. **블라인드** — 채용/연봉 정보 열람에 로그인이 필요한지 확인 차 로그인 부탁드립니다

## Phase A 결론 — Phase B~F 실행 방법에 미치는 영향

- **원티드·점핏·잡코리아·DART·네이버 채용**: API/직접 조회로 대량 수집 가능 → Phase C(수요 집계)·Phase D(공고 상세 수집)는 이 5곳 위주로 **Browser 없이 WebFetch만으로 대부분 처리** 가능. 속도가 빠르고 비용이 낮음
- **잡플래닛**: Browser MCP + 로그인 필수. Phase E(연봉 삼각검증)에서 확정된 타겟 회사 20~30곳에만 집중 투입해 비용을 최소화
- **크레딧잡**: Browser MCP로 재확인 필요. 계속 막히면 Phase E에서 이 소스를 스킵하고 DART+잡플래닛 2각 검증으로 축소 (계획서의 한계 사항에 기록)
- **블라인드·카카오채용**: Browser MCP 필요하나 우선순위는 중간. 블라인드는 실지급 오퍼 사례 보강용 보조 소스, 카카오채용은 대안으로 원티드/점핏에 올라온 카카오 공고로 대체 가능한지 우선 확인
- **사람인**: 재시도 대상. API를 못 찾으면 잡코리아로 대체 커버 (기능이 유사해 중복도가 높음)
- **링크드인**: 영어 제약으로 이미 후순위 소스이므로, 추가 조치 없이 부분 접근 상태로 충분
