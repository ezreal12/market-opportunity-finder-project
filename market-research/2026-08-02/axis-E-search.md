# E축(인프라규모/Kubernetes) 타겟 검색 결과 — 2026-08-02

> 브라우저 MCP는 이번 작업에서 사용하지 않음(다른 축 담당 에이전트와 병렬 실행 중이라는 프로젝트 규칙에 따름). 모든 조사는 WebSearch + WebFetch로만 수행.
> **결론 선반영**: 아래 로그대로, 이번 축 우선 탐색에서도 "소규모 사업자 본인이 Kubernetes급 인프라를 직접 필요로 한다"는 1차 발화 근거는 사실상 찾지 못했다. 2026-07-30 조사의 실패(354개 중 이 항목 통과 후보 0개)를 재확인하는 결과에 가깝다.

## 시도한 검색어·소스 로그 (반증 시도 포함, 못 찾은 것도 기록)

| 라운드 | 검색어 | 소스 | 결과 |
|---|---|---|---|
| 1 | small business booking platform site crashed traffic spike forum | WebSearch | 일반 호스팅 업체 설명 블로그만 나옴(PFLB, Krystal 등). 1차 발화 없음 |
| 1 | franchise multi-location real-time inventory sync problem reddit | WebSearch | Reddit 결과 전무. POS 벤더 블로그(franpos, koronapos 등)만 나옴 — 벤더 콘텐츠라 증거 불인정 |
| 1 | call center outsourcing concurrent calls server scaling problem small business | WebSearch | 벤더 가이드/마케팅 페이지만 나옴(RingCentral, Dialpad, Nextiva 등) |
| 1 | 동시접속자 몰려서 서버 다운 예약 시스템 | WebSearch | **정부 시스템 사례만 확인**(질병관리청 코로나 백신 예약, 20만명 동시접속) — 정부 서비스라 오디언스 후보 아님. 소상공인 사례 없음 |
| 1 | 예약 시스템 성수기 트래픽 폭주 서버 증설 | WebSearch | 인프라 회사 기술 블로그(velog, f-lab, toss.tech, stclab)만 나옴. 실제 소상공인 발화 없음 |
| 1 | 프랜차이즈 본사 여러 매장 재고관리 실시간 동기화 문제 | WebSearch | 프랜차이즈 ERP 벤더 블로그만 나옴(다우오피스, 벤터, 비젠소프트) — "가맹점 50개 넘으면 한계"라는 벤더 주장뿐, 1차 발화 아님 |
| 2 | site:reddit.com booking system crashed traffic spike small business owner | WebSearch | Reddit 결과 0건. 위키피디아/뉴스 기사만 검색됨 (site: 연산자가 이 환경에서 제대로 걸리지 않는 것으로 보임) |
| 2 | site:reddit.com franchise owner multiple locations POS sync real time inventory issue | WebSearch | Reddit 결과 0건. 벤더 블로그만 |
| 2 | site:reddit.com r/smallbusiness OR r/Entrepreneur "server crashed" appointment booking | WebSearch | Reddit 결과 0건 |
| 2 | 스터디카페 예약 프로그램 동시접속 오류 사장님 카페 | WebSearch | 앱 소개 페이지만. 오류 관련 1차 발화 없음 |
| 2 | 공유오피스 예약 시스템 서버 다운 자영업자 카페 | WebSearch | 벤더 소개 페이지만 |
| 2 | 네이버 예약 오픈런 동시접속 서버 터짐 사장님 | WebSearch | 무관한 결과(네이버 카페 자체 장애 뉴스 등) |
| 3(추가) | 필라테스 헬스장 예약 오픈런 서버 터짐 동시접속 사장님 | WebSearch | **약한 신호**: Threads 실사용자 게시글 "우리 필라테스도 1월에 사람 많아서 예약도 안되더니 이제 널널" — 그러나 "서버 다운"이 아니라 "슬롯이 다 차서 예약 불가"에 가까움(인프라 문제 아닐 가능성 높음) |
| 3 | 웨이팅 앱 서버 다운 손님 몰려 사장님 후기 | WebSearch | 캐치테이블 웨이팅 "이용 건수 3월 대비 1500% 증가" 등 성장 통계만. 서버 다운 1차 발화 없음 |
| 3 | 소극장 공연 티켓팅 서버 다운 소규모 공연기획사 | WebSearch | 무관 결과(예매처 소개 페이지) |
| 3 | gym class booking app crashes midnight reservation opens reddit | WebSearch | 앱스토어 리스팅만. Reddit 발화 없음 |
| 3 | restaurant waitlist app crashes during rush hour small business | WebSearch | 벤더 블로그만("60%가 walk-in 관리가 최대 과제"라는 통계는 있으나 서버/인프라 관련 아님) |
| 3 | 배달대행 배차 프로그램 실시간 처리 지연 라이더 | WebSearch | 라이더 패널티 등 노동 이슈 위주. 인프라 스케일링 이슈 아님 |
| 4(추가) | 굿즈 사이트 서버 다운 오픈런 판매자 트래픽 몰려 | WebSearch | 무관 결과(굿즈 제작 사이트 목록) |
| 4 | 학원 수강신청 프로그램 서버 다운 동시접속 폭주 | WebSearch | **확인됨(대학 한정)**: 건대신문·명대신문·경대신문·동아대 등 다수 대학 신문에서 "수강신청 서버 다운"이 반복 보도됨. 단, 오디언스가 대학교(공공기관 성격)라 온라인 도달·결제 오디언스로 보기 어려움. 학원(사설 입시학원) 단위의 동일 사례는 못 찾음 |
| 4 | reddit small shop website crashed during product drop restock | WebSearch | Shopify Community 포럼 링크 발견(아래 후보 참고) |
| 4 | 사전예약 오픈 순간 서버 터짐 쇼핑몰 사장 카페24 | WebSearch | 카페24 고객센터 문서만. 1차 발화 없음 |
| 4 | reddit shopify site down flash sale traffic couldn't handle checkout | WebSearch | **확인됨**: Shopify 자체가 2025 Cyber Monday에 로그인/체크아웃 장애(NBC/AOL 보도, 약 4,000건 장애 신고) — 그러나 이는 "플랫폼(Shopify) 인프라가 감당"하는 사례라, 개별 소상공인이 직접 K8s를 필요로 한다는 근거가 아니라 오히려 반대(개별 판매자는 플랫폼에 의존해 인프라를 떠넘김) 근거에 가까움 |
| 5(추가) | indie hacker multi-tenant booking SaaS scaling kubernetes traffic spikes customers | WebSearch+Fetch | Indie Hackers 게시물 발견했으나 **WebFetch로 원문 확인 결과 벤더(호스팅사) 마케팅 콘텐츠로 판정** — "Most indie SaaS products don't need Kubernetes clusters... on day one"라고 오히려 K8s 불필요론을 폄. 1차 증거로 불인정, 폐기 |
| 5 | 프랜차이즈 가맹점 실시간 주문 시스템 트래픽 폭주 피크타임 배달앱 연동 장애 | WebSearch | **실제 뉴스 확인**: imbc "피크타임에 주문 '뚝'‥사장님만 몰랐던 준비중" — 배달앱이 거리 제한으로 "준비중" 처리해 주문 못 받는 사장님 사례. motorpress 기사: "특정 이벤트 시 평소 대비 주문 접수량이 150%까지 치솟으면서... 주방이 순간적으로 마비" — **이건 주방(조리) 캐파 문제지 서버/인프라 문제가 아님**. IT 인프라 근거로 못 씀 |
| 5 | 콜센터 아웃소싱 인바운드 콜 폭주 시스템 다운 상담원 부족 IVR | WebSearch | 벤더 솔루션 소개 페이지만(Genesys, Bright Pattern, 킹콜). 1차 발화 없음 |

**추가 확인(뉴스, 참고용)**: newspim 기사(2025-12-05) "피크 시간대 주문·쇼핑 '먹통'…국민 앱 줄줄이 멈췄다" — 배달의민족·CJ올리브영·무신사·티맵 등 **대기업 앱**이 동시에 접속 장애. 원문: "주문이나 탐색이 불가능했고", "결제 창으로도 넘어가지 않는다"는 사용자 불만. 다만 이 기사는 이미 K8s를 쓰고 있을 대기업 사례이며, 소상공인 영향은 기사에 언급 없음 — 오디언스 후보로 연결 안 됨.

## 발견 후보

| 후보명 | 워터링홀 | 지불증거 | E축 근거(원문 인용) | 빌드범위(a)(b) | 기존 354개 중복 여부 | 글로벌/한국 |
|---|---|---|---|---|---|---|
| (신규 후보 없음 — 아래는 판정 보류 항목) | | | | | | |
| 필라테스/헬스장 예약(1인 스튜디오) | Threads(실사용자 게시글) | 미측정 | "우리 필라테스도 1월에 사람 많아서 예약도 안되더니 이제 널널" (Threads, @mini1161) — **인프라 다운이 아니라 슬롯 마감 얘기일 가능성 높음. E축 근거로 인정 불가, 참고용으로만 기록** | 판정 보류 | 기존 없음(N6에 필라테스 직접 후보 없음) | 한국 |
| 사설 학원 수강신청 시스템 | 불명(학원 단위 발화 못 찾음, 대학 단위만 확인) | 미측정 | 대학 사례("서버 터지고, 불만도 터지는 수강신청", 건대신문/명대신문/경대신문 다수) — **오디언스가 대학교라 온라인 도달·결제 소상공인 세그먼트 아님. 학원(사설) 단위 동일 근거 없음 → E축 근거로 채택 불가** | 판정 보류 | 기존 354개 중 학원/academy 직접 후보 없음(교육 카테고리는 #190 솔로 튜터·#191 운전학원·#254 어학원만 존재, 전부 개인/소규모 단일 사업자) | 한국 |
| 프랜차이즈 본사(다점포 실시간 통합관리) | 불명(벤더 블로그만, 1차 발화 없음) | 벤더 주장뿐("가맹점 50개 넘으면 한계") — 지불증거 아님 | 못 찾음. imbc·motorpress 뉴스는 배달앱 정책/주방 캐파 문제이지 프랜차이즈 본사의 서버 인프라 문제가 아님 | 판정 보류 | 기존 354개에 프랜차이즈 본사 직접 후보 없음(확인 필요하나 이번 조사 범위 밖) | 한국 |
| Shopify 등 이커머스 셀러(플래시세일/드랍) | Shopify Community 포럼(shopify.community) | 없음 | Cyber Monday 2025 Shopify 자체 장애(NBC/AOL 보도, "4,000 outages reported"), Shopify Community 게시글 "my store just crashed", "our website is down for no reason" — **그러나 인프라를 운영하는 건 Shopify이지 개별 셀러가 아님 → 이 니즈는 셀러가 아니라 "플랫폼 운영사"에 귀속되는 니즈. 개별 소상공인 오디언스의 K8s 니즈 근거로 쓸 수 없음(구조적 반증)** | 반증(구조적) | K2에 카페24/아임웹 셀러 다수 존재 — 동일 논리로 전부 반증 대상 | 글로벌+한국 |
| 인디해커 멀티테넌트 SaaS 창업자 | Indie Hackers(단, 해당 글은 벤더 마케팅 콘텐츠로 판정되어 폐기) | 없음 | 폐기 — 벤더 콘텐츠, 1차 발화 아님. 오히려 원문은 "대부분 인디 SaaS는 처음부터 Kubernetes가 필요 없다"고 반대 주장 | 반증 | 없음 | 글로벌 |

## 구조적 반증 (이번 조사에서 드러난 패턴)

이번 축 우선 탐색은 가설 자체에 구조적 문제가 있음을 시사한다:
- "동시다중처리·트래픽 자동 대응"이 필요한 주체는 실제로는 **서비스를 이용하는 개별 소상공인이 아니라, 그 소상공인들에게 예약/POS/배달 SaaS를 제공하는 플랫폼 운영사**다 (Shopify, 배달앱, 예약 SaaS 벤더 등).
- 개별 소상공인은 이런 플랫폼에 "가입"해서 쓸 뿐, 본인이 Kubernetes 인프라를 갖추거나 발주할 이유가 없다. Shopify Cyber Monday 장애 때도 장애를 겪은 건 Shopify이지 입점 셀러가 아니었다.
- 즉 이 니즈(E축)를 정직하게 채우려면 오디언스를 "소상공인"이 아니라 "그런 소상공인 다수를 고객으로 둔 소규모 버티컬 SaaS 스타트업(1~3인 개발팀)" 자체로 바꿔야 하는데, 그 경우 오디언스가 "온라인에서 이미 결제하는 좁은 세그먼트"가 아니라 "이제 막 SaaS를 만들려는 예비 창업자"가 되어버려 market-opportunity-finder의 오디언스 정의(이미 모여서 결제 중인 세그먼트)에서 벗어난다.
- 대학 수강신청 서버 다운은 반복 확인되는 실제 현상이지만, 대학은 온라인 도달 가능·결제하는 소상공인 세그먼트가 아니라 공공/교육기관이라 이 프로젝트의 오디언스 정의에 맞지 않는다.

## 브라우저 필요해서 못 본 사이트 (있으면)

- Reddit 검색: `site:reddit.com` 연산자가 이 WebSearch 도구에서 사실상 무시되고 일반 결과만 반환됨(2026-07-30 조사에서도 유사 이슈가 있었을 가능성). Reddit 자체 검색(https://www.reddit.com/search/?q=...)은 브라우저가 필요할 수 있어 시도하지 못함 — **브라우저 필요함**으로 남김.
- 네이버 카페 내부 검색(로그인 후 카페 게시글 원문)은 WebSearch로 스니펫만 노출되고 본문 접근이 안 되는 경우가 많았음 — 이번 조사에서 특정 카페 게시글 본문 확인이 필요했던 건은 없었으나, 추가 조사 시 브라우저 필요.
