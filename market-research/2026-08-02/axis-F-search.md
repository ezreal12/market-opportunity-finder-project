# F축(모델 특화: 파인튜닝·양자화) 타겟 검색 결과 — 2026-08-02

## 방법론 메모
- 웹 검색 에스컬레이션: WebSearch → WebFetch. 브라우저 MCP는 이번 작업에서 사용 금지(병렬 실행 규칙) → 브라우저가 필요한 사이트는 아래 별도 섹션에 기록.
- 판정 기준: "범용 AI(ChatGPT 등)로 시도했으나 실패/부정확했다"는 **원문 인용**이 있어야 O. 추론만으로는 O 금지.

## 시도한 검색어·소스 로그 (반증 시도 포함, 못 찾은 것도 기록)

| 라운드 | 검색어 | 소스 | 결과 |
|---|---|---|---|
| 1 | HS code classification agency pain point customs broker | WebSearch(일반) | 관세사 책임·DB관리 부담 등 일반 정보만. AI 실패 언급 없음 |
| 1 | ChatGPT wrong HS code classification customs tariff | WebSearch(일반, 벤더블로그 다수) | **TariffTel 벤더 블로그**: "AI suggested the correct code outright in only 34% of cases" — 수치는 있으나 벤더 자체 주장이라 1차 증거 아님. IEEE 논문 존재 확인(원문 미열람) |
| 1 | medical coding ChatGPT errors ICD-10 CPT wrong | WebSearch(학술) | **NEJM AI 논문** 발견(피어리뷰, 벤더 아님) — GPT-4 정확 일치율 ICD-10 33.9%, CPT 49.8%. 완전 조작된(fabricated) 코드 생성 사례 인용 |
| 1 | 관세 HS코드 분류 어려움 관세사 커뮤니티 | WebSearch(한국, 벤더/관공서) | 품목분류 사전심사 제도, 재질/용도 오분류 사례 등 일반 정보. AI 관련 언급 없음 |
| 1 | 보험청구 코드 오분류 AI 자동화 문제 | WebSearch(한국, 벤더블로그) | AI 자동화의 오탐(정상청구를 비정상으로 분류) 언급은 있으나 출처가 벤더/기관 블로그. 신뢰도 낮음 |
| 2 | site:reddit.com HS code classification AI ChatGPT wrong | WebSearch | Reddit 결과 직접 노출 안 됨(엔진이 site: 필터를 사실상 무시). 대신 **Shopify 커뮤니티 포럼**(공식 벤더 아닌 사용자 포럼) 스레드 발견 → 아래 WebFetch로 원문 확인 |
| 2 | site:reddit.com medical coding ChatGPT wrong ICD CPT AAPC | WebSearch | Reddit 노출 안 됨. 학술 논문(Frontiers, PMC)만 재확인 |
| 2 | medical billing coding forum AI tool inaccurate outsource | WebSearch | "vendor hype often overstates AI's real capabilities" — 출처가 벤더/미디엄 블로그 요약이라 원문 화자 특정 불가 |
| 2 | 특허 분류코드 IPC CPC 자동분류 AI 오류 변리사 | WebSearch(한국, 관공서) | "IT 기술은 융합성이 높아 IPC 코드 지정 시 기술영역을 잘못 분류하는 오류가 자주 발생" — **AI 관련 언급이 아니라 사람이 분류할 때의 일반적 어려움**. AI 실패 근거 아님 |
| 2 | 세무 계정과목 자동분류 AI 전표 오분류 회계사 | WebSearch(한국, 벤더블로그) | 오히려 **"AI 라벨링 96% 정확도"** — F축에 반대되는(=범용 AI로 충분하다는) 근거. 기각 방향 |
| 3 | (WebFetch) community.shopify.com HS코드 스레드 원문 확인 | WebFetch(사용자 포럼, 1차 소스) | **원문 인용 확보** (아래 후보 표 참고) |
| 3 | reddit.com/r/FreightBrokers 등 HS code AI | WebSearch | Reddit 노출 안 됨. Dev.to/벤더 블로그만 |
| 3 | reddit AAPC medical coder AI "wrong code"/"hallucinate" | WebSearch | Reddit 노출 안 됨. Whisper 의료전사 환각 사례(PBS) 등 인접 정보만 |
| 4 | aapc forums ChatGPT medical coding accuracy | WebSearch | AAPC 포럼 URL만 확인(내용 미접근), 학술 재확인 |
| 4 | HS코드 분류 대행 서비스 가격 수출입 소상공인 카페 | WebSearch | 국내 카페/후기 발화 못 찾음. 관공서·조회서비스 정보만 |
| 4 | TariffTel FindHS.Codes pricing customers | WebSearch | **지불증거**: TariffTel 고객사 ASDA·M&S·boohoo(엔터프라이즈), FindHS.Codes/Flash AI HS Classification(Shopify 유료 앱) 확인 |
| 4 | (직접 시도) reddit.com 검색 URL WebFetch | WebFetch | **차단됨: "Claude Code is unable to fetch from www.reddit.com"** (WebFetch 자체가 reddit.com을 지원 안 함) |
| 5 | 해외직구 구매대행 통관 HS코드 오류 관세 폭탄 후기 | WebSearch(한국) | "HS코드 분류 오류→합산과세로 예상치 못한 세금" 일반 서술. 특정 발화자 인용 없음(82cook.com 포럼 존재 확인, 원문 미열람) |
| 5 | 쿠팡 아마존 셀러 HS코드 잘못 관세청 추징 커뮤니티 글 | WebSearch(한국) | 구체 발화 못 찾음. 엔진이 "네이버 카페·클리앙에서 직접 검색 권장"이라고 답함(간접 확인 불가) |
| 5 | 요양급여 청구 코드 오류 심사평가원 AI 자동화 병원 어려움 | WebSearch(한국) | **반증**: 중앙대광명병원 RPA+AI 도입 후 "청구 코드 감지 정확도 100%" — 국내는 오히려 AI/RPA가 이미 해결한 사례. F축 기각 방향 |
| 5 | 중고차 경매 은어 전문용어 AI 번역 오류 딜러 커뮤니티 | WebSearch(한국) | 구체 발화 못 찾음. "자주 안 쓰이는 전문용어는 번역기가 엉터리 처리"라는 일반 서술뿐, 실제 사례 없음 |

**누적**: 검색어 20개+ (계획된 6개를 초과해 반증까지 추가 확인), 소스 = WebSearch 일반/학술/벤더 + WebFetch(Shopify 커뮤니티 포럼, reddit 차단 확인) → 사다리 규칙상 요구된 최소치(3개어·2소스, 최대 6개·4소스)를 넘겨 충분히 시도함.

## 발견 후보

| 후보명 | 워터링홀 | 지불증거 | F축 근거(원문 인용) | 빌드범위(a)(b) | 기존 354개 중복 여부 | 글로벌/한국 |
|---|---|---|---|---|---|---|
| **크로스보더 이커머스 셀러용 HS코드/관세 분류 보조 도구** (Shopify/Amazon 소상공인 셀러 + 국내 구매대행·초보 수출기업) | Shopify 커뮤니티 포럼(community.shopify.com) — 사용자 msellery, tonytapay 등 실사용자 20+ 댓글 스레드(2024-03-29) | Shopify 유료 앱 생태계(Flash AI HS Classification 등 유료 앱 다수), TariffTel(영국, ASDA·M&S·boohoo 고객사 — 엔터프라이즈향 유료 서비스) | **원문**: "Shopify Markets Pro makes wild, incorrect guesses and is subjecting us to unnecessary tariffs." (msellery) / "The Ai that assigns HS codes has no business being out in the wild. It is beyond terrible." (tonytapay). 오분류 실사례: 수제 원사→"lingerie"/"religious apparel worn about the neck", 자전거 부품→"cotton overalls"·"tractor parts"·"diamond dust" 등. 정량 근거(단, 벤더 블로그 출처라 참고용): TariffTel 블로그 "AI suggested the correct code outright in only 34% of cases" | (a) 가능 — 좁은 제품 카테고리(예: 의류·직물) 한정 분류 보조 MVP는 2~8주 내 착수 가능해 보임 (b) 여지 있음 — 카테고리별 파인튜닝·판정 근거(GRI 규칙) 인용형 RAG로 12개월 심화 가능 | **부분 중복**: 기존 #260~271(G2, Etsy/Shopify/Amazon/TikTok 마켓플레이스 셀러), #293(K1, 셀러오션)와 **상위 오디언스는 동일**하나, 기존 354개는 "고객화 주문 처리·컴플라이언스 UI·POD" 등 다른 schlep을 다뤘고 **HS코드/관세 분류 schlep은 기존 목록에 없음** — 동일 오디언스 내 신규 세부 schlep으로 취급 | 글로벌(Shopify 포럼, TariffTel 영국 고객사) 위주. 한국 쪽 구체 발화(원문 인용)는 **못 찾음** — "해외직구 구매대행 HS코드 오류→관세 폭탄" 일반 서술만 있고 특정 발화자 인용 실패 |
| 미국 의료청구 코딩(ICD-10/CPT) 아웃소싱 업체 | 불명 (AAPC 포럼 URL은 확인했으나 원문 접근 실패; Reddit도 WebFetch 차단) | 불명(벤더 SaaS는 다수 존재하나 개별 지불액 미확인) | **원문(학술 논문, NEJM AI)**: "Large Language Models Are Poor Medical Coders" — GPT-4 정확 일치율 ICD-9-CM 45.9%, ICD-10-CM 33.9%, CPT 49.8%. 조작된 코드 생성 사례: "advanced non-exudative age-related macular degeneration, familial variant: H35.3491"(실존하지 않는 코드)를 자신있게 제시 | (a) 어려움 — 미국 HIPAA 규제·의료데이터 컴플라이언스로 2~8주 솔로 MVP는 난이도 높음 (b) 여지는 큼(코드체계 방대) 이나 규제 부담이 큼 | 불명(354개에 명시적 유사 항목 없음 — 그레치 조건부 후보 #192 카이로프랙터의 "보험청구 규제 schlep"과 인접하나 동일 항목 아님) | **글로벌만** — 미국 ICD-10/CPT 체계는 한국 요양급여 코드와 다름. **국내 조사에서는 반증 발견**: 중앙대광명병원 RPA+AI 도입 후 "청구 코드 감지 정확도 100%" — 국내는 오히려 범용 자동화가 이미 잘 작동한다는 신호. **한국 시장 한정 제약과 상충 가능성 높음** |
| 특허분류코드(IPC/CPC) 자동분류 | 불명 | 불명 | 없음 — "IT 기술은 융합성이 높아 IPC 코드 지정 시 기술영역을 잘못 분류하는 오류가 자주 발생"은 **사람이 분류할 때의 일반적 어려움**을 말한 것이지 "범용 AI로 시도했으나 실패"라는 문장이 아님 | 판정 불가 | 없음(신규) | **불명 — 근거 부재로 이번 조사에서 후보로 채택 안 함** |
| 세무 계정과목 자동분류(전표 분류) | 해당 없음 | 해당 없음 | **반증**: "AI 라벨링 기능이 수천 건의 거래를 96% 정확도로 자동 분류" — 오히려 범용/상용 AI가 이미 잘 처리한다는 근거. F축 가설과 반대 방향 | 해당 없음 | 없음 | **기각 — 이 schlep은 이미 범용 AI로 충분해 보임(F축 불성립)** |
| 중고차 경매 은어/전문용어 | 불명 | 불명 | 없음 — "자주 안 쓰이는 전문용어는 번역기가 엉터리 처리한다"는 일반론뿐, 실제 사례·발화 못 찾음 | 판정 불가 | 없음 | **불명 — 시장 부재로 결론** |

## 브라우저 필요해서 못 본 사이트 (있으면)
- **reddit.com 전체** — WebFetch가 "Claude Code is unable to fetch from www.reddit.com"으로 명시적 거부. r/FreightBrokers, r/logistics, r/AAPC(의료코딩) 등에서 실사용자 발화를 직접 확인하지 못함. 브라우저 MCP 필요.
- **AAPC 공식 포럼(aapc.com/discuss)** — URL만 확인, 내용은 WebSearch 요약으로만 접근(원문 스레드 미열람). 로그인 요구 가능성 있어 브라우저 필요할 수 있음.
- **82cook.com 포럼 글("해외구매 대행 황당해요")** — URL만 확인, 원문 미열람.
- **G2.com discuss 페이지(thehscode)** — URL만 확인, 원문 미열람.
