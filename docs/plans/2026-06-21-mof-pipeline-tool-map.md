# 단계별 사이트 → 도구 → 정보 → 활용 매핑 (2026-06-21)

도구 범례:
- 🟢 **curl** = 직접 파일·공개 API(정적). 가장 빠름.
- 🟢 **WebFetch** = 페이지를 글로 받아 읽기(로그인·JS 없을 때).
- 🔵 **WebSearch** = URL·스니펫 찾기(site: 연산자).
- 🟠 **브라우저 MCP** = 로그인 / JS 차트·SPA / 봇차단 때문에 진짜 브라우저 필요. 순차·사용자 협조 가능.

공통: 싼 도구부터 → 막히면 브라우저 MCP. 쓰기 직전 1회 probe. 못 가져온 값은 "미측정".

## Stage 0 — 오디언스 발굴 & 솔로-핏 1차 필터
| 사이트 | 도구 | 왜 | 정보 | 활용 |
|---|---|---|---|---|
| slofile.com (Slack 직군) | 🟢 WebFetch→🟠 | 대체로 정적 | 직군 그룹+멤버수+카테고리 | 전문 오디언스 목록화 |
| frontpagemetrics (서브레딧) | 🟢 curl (WebFetch 금지) | WebFetch는 도박사이트 변형이 뜸 | 구독자수+성장 | 도달 규모+성장 니치 |
| Alura (Etsy 베스트셀러) | 🟢 WebFetch | 로그인 불필요 | 카테고리별 셀러·판매(추정) | 이미 결제하는 셀러 모집단 |
| Shopify App Store | 🟢 WebFetch→🟠 | 일부 JS | 카테고리 앱+리뷰수 | 머천트 지출 SW 역추적+빈칸 |
| Marketplace Pulse | 🟢 WebFetch | 무료기사 | Amazon 셀러 집중도 | 셀러 규모·집중도 |
| WordPress.org 플러그인 | 🟢 WebFetch/curl | 설치수 공개·정적 | 설치수+리뷰+최종업뎃 | 설치多·노후·저별점 갭 |
| discord.me / top.gg | 🟢 WebFetch→🟠 | 일부 JS | 서버 멤버수·카테고리 | 보조 오디언스 |
| NAICS 벤더링 파일 | 로컬 읽기 | 박아둠 | 1,012 코드 | 빠진 섹터 교차검증 |
| 경쟁사 pricing | 🟢 WebFetch | 정적 | 셀프서브 가입 여부 | 솔로-핏② 판정 |

피하거나 🟠: subredditstats(2023동결)·redditlist(死)·disboard(403)·FB그룹(로그인벽).

## Stage 1 — 1차 발화 페인 채굴
| 사이트 | 도구 | 왜 | 정보 | 활용 |
|---|---|---|---|---|
| Reddit 스레드 본문 | 🔵 WebSearch(site:로 발견)+🟠(읽기) | WebFetch가 reddit 하드차단 | 불평·"wish there was"·우회법 | 4분면 페인 기록 |
| Reddit Pro Trends | 🟠 | 로그인 | 언급량·서브레딧 분포·감성 | 어디서 고통 도나 |
| 전문 포럼·Slack 잠복 | 🟢 WebFetch→🟠 | 정적/일부 JS·로그인 | 직군 날것 대화 | 페인·jargon |
| G2/Capterra/Trustpilot 1~3성 | 🟠 | JS·Trustpilot 10p후 로그인 | 유료 사용자 불만 | 반복 고통 그룹화 |

## Stage 2 — 지불 증거 + 인접시장(무덤 판별)
| 사이트 | 도구 | 왜 | 정보 | 활용 |
|---|---|---|---|---|
| Reddit "I pay for X"(과거형) | 🔵 WebSearch | 발견 | 과거 지불 발화 | 지불 증거 ≥3 |
| 경쟁사 pricing | 🟢 WebFetch | 정적 | 유료 티어·가격대 | 돈 흐름+지불 구간 |
| Wayback Machine | 🟢 WebFetch | 정적 | 과거 가격 인상 | 수요 견조 |
| AppSumo | 🟢 WebFetch | 정적 HTML | 판매수·리뷰수 | 구매 하한(할인 감안) |
| G2/Capterra 유료 리뷰수 | 🟠 | JS | 리뷰 수 | 지불 모집단 하한 |
| IndieHackers / trustmrr | 🟠 / 🟢 | IH SPA / trustmrr 정적 | Stripe-verified MRR | 조작불가 실매출 |
| LinkedIn 채용 | 🟠 | 로그인 | "도구 경험 필수" | 회사가 그 생태계에 지출 |
| 키워드플래너 CPC | 🟠 | 로그인+분업 | CPC·검색량 | 광고주 지불=돈 흐름 |
| GitHub/Docker/npm/pypistats | 🟢 curl(API) | API | 인접 무료 대체재 사용량 | 무덤 vs 빈구석 판별 |

## Stage 3 — 공급/경쟁 + 공룡 부재 이유(킬존 판별)
| 사이트 | 도구 | 왜 | 정보 | 활용 |
|---|---|---|---|---|
| AlternativeTo | 🟢 WebFetch | 정적 | 대안 목록 | 공급 두께 |
| G2/Capterra | 🟠 | JS·자동 fetch 403 | 제품수·리뷰 상위 | 독점 vs 분산 |
| Product Hunt 리더보드 | 🟠 | 추천수 JS | 유사 제품·출시 | 최근 시도 |
| SimilarWeb | 🟠 | JS SPA·로그인 | 1위 vs 2위 방문자 | C-1 지배력 |
| GitHub/Docker/SO설문 | 🟢 curl/WebFetch | API·정적 | 스타·커밋·기여자·사용률 | C-2 OSS 지배력 |
| Google "[공룡] copied/acquired" | 🔵 WebSearch | 발견 | 복제·인수 이력 | 킬존 판별 |
| 공식 LICENSE 파일 | 🟢 curl(raw.githubusercontent) | 파일 | SSPL/BSL 여부 | OSS 위 호스팅 가능? |

## Stage 3.5 — 적대적 검증
| 사이트 | 도구 | 정보 | 활용 |
|---|---|---|---|
| Reddit/웹 "good enough"·"I just use" | 🔵+🟠 | 만족 글 | 고통 살아남나(반증) |
| "alternative to [내 아이디어]" | 🔵 | 사람들이 원하나 | 수요 반증 |
| IndieHackers 실패 3쿼리 | 🔵(site: 사다리) | 실패 사례·원인 | 수요없어 망함=직접 반증 |

## Stage 4 — 제3의 문 판정 (새 데이터 안 긁음, 위 신호 종합 3점검)

## Stage 5 — 진입 방향(A 판정만)
| 사이트 | 도구 | 정보 | 활용 |
|---|---|---|---|
| Reddit/LinkedIn | 🔵+🟠(로그인) | JTBD·타깃 직무 | "어떤 상황의 누구" |
| 경쟁사 pricing/AppSumo | 🟢 WebFetch | 가격 신호·빈 구간 | 가격 포지셔닝 |
| G2/Capterra/Trustpilot/HN | 🟠/🔵 | 공통 불만 | 차별화 1가지 |

브라우저 MCP가 *진짜로* 필요한 이유는 셋뿐: 로그인 / JS차트·SPA / 봇차단. 그 외는 curl·WebFetch.
