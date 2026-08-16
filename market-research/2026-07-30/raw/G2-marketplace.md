# G2-marketplace — 마켓플레이스 셀러 오디언스 발굴 (Stage 0)

**상태: 완료**
조사 시작: 2026-07-31
대상 소스: ① Alura (Etsy 베스트셀러) ② Shopify App Store (카테고리별 앱/리뷰) ③ Marketplace Pulse (Amazon 셀러 집중도)

> 주의: Alura·Marketplace Pulse의 판매·매출 수치는 실측이 아니므로 모두 **(추정)** 표기.

---

## 진행 로그

- [x] Alura — 무료 베스트셀러 디렉토리 + 유료 플랜 4단 + Etsy 샵 500만 규모 확보
- [x] Shopify App Store — **대분류 7/7 전부** + 서브카테고리 8개 순회, 앱 총수 4개 카테고리 실측
- [x] Marketplace Pulse — 무료 기사 4건, TikTok Shop/Amazon 집중도 수치 확보

---

## ① Alura (Etsy)

### 진입점 / 접근성
- `https://www.alura.io/` — WebFetch 정상 (200)
- `https://www.alura.io/etsy-rank` — **HTTP 404** (해당 경로 없음)

### 플랫폼 규모 (자사 주장, 실측 아님)
- 활성 셀러 **80만+** 사용 주장, 평점 4.8 **(추정 / 자사 마케팅 수치)**
- 출처: https://www.alura.io/

### 무료 공개 툴 (1차 데이터 수집 대상)
| 툴 | 내용 |
|---|---|
| Etsy Fee Calculator | 수수료 차감 후 순이익 계산 |
| Privacy Policy Generator | 샵 컴플라이언스 문서 생성 |
| **Top Etsy Sellers 디렉토리** | 상위 셀러 목록 + 분석 ← 카테고리별 수집 대상 |
| **Top Etsy Listings** | 니치별 상위 리스팅 ← 카테고리별 수집 대상 |

### 유료 기능 (= 셀러가 이미 돈 내고 쓰는 기능 = 지불 증거 후보)
키워드 리서치 / 상품 리서치 / 경쟁사 리서치 / 브라우저 확장 / 리스팅 최적화 /
고객 팔로업 자동화 / 수익·수수료 분석 / A-B 테스트 / Pinterest 자동화 /
이메일 마케팅 / Etsy Ads 관리 / AI 고객지원 어시스턴트

> 시사점: Etsy 셀러 대상 셀프서브 SaaS가 이미 "리서치 + 자동화 + 광고관리"를 번들로 팔고 있음.

---

## ② Shopify App Store

### 전체 규모
- 앱 스토어 전체 **16,000개 이상** (공식 표기)
- 출처: https://apps.shopify.com/categories

### 대분류 7개 (공식 분류)
| # | 대분류 | 포함 영역 |
|---|---|---|
| 1 | Sales channels | 마켓플레이스 연동, 상품 피드, 데이터 백업, POS, 리테일 |
| 2 | Finding products | 드랍쉬핑, POD(주문형 인쇄), 도매, 공급사 |
| 3 | Selling products | 구독, 디지털 다운로드, 결제, COD, 상품 옵션 |
| 4 | Orders and shipping | 주문 추적, 인보이스, 주문서 출력, 배송 라벨 |
| 5 | Store design | SEO, 번역, 통화 변환, 신뢰 배지 |
| 6 | Marketing and conversion | 리뷰, 번들, 업셀, 체크아웃, 이메일 마케팅 |
| 7 | Store management | 고객지원, 채팅, FAQ, 애널리틱스, 워크플로 자동화 |

### 노출된 인기 서브카테고리 8개
Dropshipping / Marketplaces / Product reviews / Upsell and bundles /
Email marketing / SEO / Shipping / Currency and translation

### 접근 이슈 / URL 슬러그 규칙 (해결됨)
- 유효 패턴: `apps.shopify.com/categories/{대분류}` 또는 `{대분류}-{서브}` (하이픈 연결)
- **`/all` 접미사는 404** — 붙이면 안 됨. (`.../orders-and-shipping-inventory/all` → 404, `/all` 제거 시 200)
- 404 확인 슬러그: `store-management-workflow-automation`

### 서브카테고리 구조 (대분류별)
| 대분류 | 서브카테고리 |
|---|---|
| Store management | Finances / Operations / Security / Support (4개) |
| Marketing and conversion | Advertising / Checkout / Customer loyalty / Gifts / Marketing / Promotions / Social trust / Upsell and bundles (8개) |
| Store design | Content / Design elements / Images and media / Internationalization / Notifications / Product display / Search and navigation / Site optimization / Storefronts (9개) |
| Orders and shipping → Inventory | ERP / Inventory optimization / Inventory sync (3개) |

### 카테고리별 실측 (앱 수 · 상위 앱 리뷰수)

#### Orders and shipping → Inventory (재고관리) — **앱 485개** ✅카운트 확보
| 앱 | 평점 | 리뷰수 |
|---|---|---|
| Etsy Integration by QuickSync | 4.9 | **1,926** |
| eBay Integration ‑ DPL | 4.9 | **1,142** |
| Hextom: Bulk Product Edit | 4.9 | 1,021 |
| LitCommerce eBay Etsy Amazon + | 4.9 | 886 |
| Etsy Integration ‑ DPL | 4.9 | 882 |
| CedCommerce eBay Integration | 4.8 | 866 |
| syncX Stock Sync Inventory CSV | 4.9 | 804 |
| TikTok Shop Integration — SPL | 4.9 | 724 |
| 506 EasyScan SKU & Barcode | 5.0 | 329 |
| Bundles.app ‑ Inventory Sync | 4.9 | 283 |
| CTS Multi Barcode Labels | 4.9 | 85 |
| SyncWith Google Sheets, Looker | 5.0 | 5 |

> **빈칸 신호**: 485개 앱 중 상위권이 전부 **"타 마켓플레이스 ↔ Shopify 재고 동기화"** (Etsy·eBay·Amazon·TikTok Shop). 즉 **멀티채널 셀러**가 재고 동기화에 이미 대량 지불 중. 순수 재고 예측/최적화 앱은 상위권에 거의 없음(1,000+ 리뷰 앱 중 예측 특화 0건) → **수요 대비 공급 얇은 지점 후보**.

#### Marketing and conversion (마케팅·전환) — 총 앱수 미표기
| 앱 | 평점 | 리뷰수 |
|---|---|---|
| **Judge.me Product Reviews** | 5.0 | **42,604** ← 압도적 1위 |
| Kaching Bundles App & Upsells | 5.0 | 4,997 |
| Smile: Loyalty Program Rewards | 4.9 | 4,150 |
| Seal Subscriptions App | 4.9 | 2,910 |
| Hextom: Free Shipping Bar | 4.9 | 2,787 |
| Releasit COD Form & Upsells | 4.9 | 2,514 |
| Upsell & Cross Sell — Selleasy | 4.9 | 2,461 |
| Essential Upsell & Cross Sell | 5.0 | 2,195 |
| Essential Countdown Timer Bar | 5.0 | 1,556 |
| MetaShop: Instagram & Facebook | 5.0 | 431 |

> **킬존 신호**: 리뷰관리(Judge.me 42,604)는 **완전 포화**. 업셀/번들도 2,000~5,000 리뷰 앱이 5개 이상 난립 → 신규 진입 무의미.

#### Store design (스토어 디자인) — 총 앱수 미표기
| 앱 | 평점 | 리뷰수 |
|---|---|---|
| Judge.me Product Reviews | 5.0 | 42,604 |
| Smile: Loyalty Program Rewards | 4.9 | 4,150 |
| EComposer Landing Page Builder | 4.9 | 3,357 |
| Pandectes GDPR Compliance | 5.0 | 2,877 |
| Hextom: Free Shipping Bar | 4.9 | 2,787 |
| Section Store: Theme Sections | 4.9 | 2,670 |
| Powerful Contact Form Builder | 4.9 | 2,294 |
| Tiny SEO Speed Image Optimizer | 5.0 | 2,236 |
| Consentmo GDPR Compliance | 5.0 | 1,868 |
| Canva Connect | 4.8 | 387 |
| Metafields Guru | 5.0 | 218 |

> **주목**: GDPR 컴플라이언스 앱 2개가 각각 2,877 / 1,868 리뷰 → **규제 대응(schlep)** 영역에 실제 지불 수요 존재.

#### Store management (스토어 관리) — 총 앱수 미표기, 서브 4개
| 앱 | 평점 | 리뷰수 |
|---|---|---|
| Powerful Contact Form Builder | 4.9 | 2,294 |
| Matrixify (대량 임포트/익스포트/마이그레이션) | 4.9 | **1,347** |
| Locksmith (접근 제어) | 4.7 | 286 |
| Metafields Guru | 5.0 | 218 |
| RA Term and Condition Checkbox | 4.9 | 177 |

> **빈칸 신호**: Store management 상위 리뷰수가 **최대 2,294** 로 마케팅 카테고리(42,604) 대비 **한 자릿수 배 낮음**. 데이터 마이그레이션(Matrixify 1,347)이 사실상 독점 — **대안 적고 리뷰 많은 전형적 빈칸**.

---

## ①-보강 Alura 유료 플랜 (지불 증거 — 셀프서브 결제 실재)

| 플랜 | 월 가격 | 주요 한도 |
|---|---|---|
| Free | **$0** | 툴당 일 5회 검색, 리스팅 10개 최적화, 수익 계산기 |
| Basic | **$7.99** | 툴당 일 50회 검색, 리스팅 100개, AI 응답 월 100회, 고객 팔로업 50건 |
| Growth (인기) | **$14.99** | Basic 대비 10배+ 사용량, 전체 리서치 DB, Pinterest 일 15핀, A/B 테스트 4개, Etsy Ads 최적화 |
| Professional | **$29.99** | 무제한 사용, 다중 샵, 데이터 내보내기, Pinterest 일 40핀, A/B 테스트 20개, 이메일 마케팅, 우선 지원 |

- 출처: https://www.alura.io/pricing
- **가격대 시사점**: Etsy 셀러의 셀프서브 지불 의사 구간이 **$8~$30/월**. 이 대역이 이 오디언스의 현실적 ARPU 상한.

### 접근 실패 기록
- `https://www.alura.io/etsy-rank` → **404**
- `https://www.alura.io/top-etsy-sellers` → **404** (홈에서 "Top Etsy Sellers 디렉토리"를 광고하나 해당 슬러그 아님)
- 유효 슬러그: `https://www.alura.io/best-selling-etsy-items` ✅, `https://www.alura.io/features/shop-analyzer` ✅

### Etsy 셀러 모집단 규모
- Etsy 전체 샵 수: **500만+** (Alura가 "Etsy's 5+ million shops"의 공개 데이터를 분석한다고 명시)
- 출처: https://www.alura.io/features/shop-analyzer

### Etsy 카테고리별 베스트셀러 (Alura 무료 디렉토리)
> ⚠️ 아래 판매수는 Alura의 **추정치(estimated)** — 실측 아님. 전부 **(추정)**.

| 카테고리 | 대표 베스트셀러 아이템 | 누적 판매 **(추정)** |
|---|---|---|
| **Jewelry** (1위 카테고리) | 손글씨 각인 팔찌 | **43,207** |
| Jewelry | 커스텀 네임 링 | 36,077 |
| Jewelry | 탄생화 반지 | 34,154 |
| **Home & Living** (2위) | 퍼스널라이즈드 와인 코르크 보관함 | **43,346** |
| Home & Living | 마크라메 월행잉 | 38,215 |
| Home & Living | 커스텀 우드 사인/데코 | 미표기 |
| Weddings | 웨딩 기프트류 | 미표기 (상위 카테고리로 언급) |
| Accessories | — | 미표기 |
| Craft Supplies | DIY 자수 키트, 타로 덱 | 미표기 (니치 성장) |

**Etsy 수요 패턴 (카테고리 공통)**
1. **퍼스널라이제이션이 매출을 만든다** — 커스텀 네임 목걸이·각인 반지·모노그램이 일반 상품을 일관되게 압도
2. **선물 목적 상품이 강세** — 웨딩/어머니날/추모 키프세이크
3. **핸드메이드·공예 감성** — 목공, 손자수, 손글씨 주얼리
4. **보호/미니멀 미학** — 마크라메, 셀레스티얼, 데인티 주얼리

> **시사점**: Etsy 상위 셀러의 공통 운영 부담은 **"1:1 커스터마이징 주문 처리"** (개인화 문구·각인 정보 수집 → 제작 → 확인). 이건 전형적 schlep이며 대형 벤더가 다루지 않는 영역.

---

## ②-보강 Shopify 카테고리별 앱 수 (실측 확보분)

| 카테고리 | 앱 수 | 상위 앱 최다 리뷰수 | 빈칸 판정 |
|---|---|---|---|
| Orders & shipping → **Inventory** | **485** | 1,926 (Etsy Integration by QuickSync) | 🟡 멀티채널 동기화 포화 / 재고 **예측** 은 빈칸 |
| Store management → **Operations** | **491** | **11,469 (Shopify Flow — 1st-party 무료)** | 🔴 Shopify 자체 앱이 지배 = 킬존 |
| Store management → **Finances** | **392** | 3,172 (QuickBooks Online) | 🟢 **빈칸 유력** (아래 상술) |
| Store design → **Search & navigation** | **341** | 2,169 (Smart Product Filter) | 🟡 중간 포화 |
| Marketing & conversion (대분류) | 미표기 | **42,604 (Judge.me)** | 🔴 킬존 |
| Store design (대분류) | 미표기 | 42,604 | 🔴 킬존 |
| Store management (대분류) | 미표기 | 2,294 | 🟢 상대적 저포화 |
| Store management → **Support** | 미표기 | 5,470 (Shopify Inbox — 1st-party) | 🟡 |
| Marketing → **Upsell & bundles** | 미표기 | 4,997 (Kaching Bundles) | 🔴 킬존 |
| Store design → **Site optimization** | 미표기 | 2,877 (Pandectes GDPR) | 🟡 |

### 카테고리 상세 (추가 수집분)

#### Store management → Support (고객지원) — 서브 4개: Chat / FAQ / Helpdesk / Surveys
| 앱 | 평점 | 리뷰수 |
|---|---|---|
| Shopify Inbox (Shopify 자체) | 4.6 | **5,470** |
| Chatty AI Chatbot & Live Chat | 4.9 | 1,783 |
| Tidio ‑ Live Chat & AI Chatbot | 4.8 | 1,244 |
| Dondy: WhatsApp Marketing+Chat | 4.8 | 771 |
| Zigpoll Customer Surveys | 5.0 | 500 |
| Moose AI Chatbot & Live Chat | 5.0 | 447 |
| WhatFlow: Whatsapp Automation | **3.9** | 324 |
| ∞ Facebook & Instagram Shop AI | 4.9 | 254 |
| Grapevine Post Purchase Survey | 5.0 | 180 |
| StoreFAQ: Product FAQ Chatbot | 4.9 | 144 |

> **주목**: **Helpdesk 서브카테고리에는 상위 앱이 전혀 노출되지 않음** (Chat/FAQ/Surveys만 노출). 리뷰 1,000+ 헬프데스크 앱 부재 → **빈칸 후보**.
> 또 WhatsApp 자동화 앱이 평점 **3.9**(324리뷰)로 저평가 → 수요는 있는데 품질 불만 있는 지점.

#### Store management → Finances (재무) — **앱 392개**
| 앱 | 평점 | 리뷰수 |
|---|---|---|
| QuickBooks Online | 4.8 | 3,172 |
| BR ‑ Better Reports | 5.0 | 1,137 |
| Sufio: Invoices You Can Trust | 4.9 | 425 |
| Simple Invoice ‑ Order Printer | 4.9 | 410 |
| A2X Sync for QuickBooks & Xero | 5.0 | 338 |
| Invoice Hero | 4.8 | 298 |
| Lexware Office (lexoffice) | 4.6 | 266 |
| Bold QuickBooks Sync Pro | **3.2** | 158 |
| Numeral Sales Tax | **4.3** | 68 |
| Reports & Export by SyncWith | 4.6 | 26 |

> 🟢 **가장 강한 빈칸 신호**: 앱 **392개**나 있는데 **1위(QuickBooks 3,172)를 빼면 2위가 1,137, 3위부터는 400대로 급락**.
> 마케팅 카테고리(42,604 → 4,997 → 4,150)와 비교하면 **리뷰 총량이 한 자릿수 배 작음**.
> 게다가 평점 낮은 앱이 이 카테고리에 몰려 있음: **Bold QuickBooks Sync Pro 3.2점**, **Numeral Sales Tax 4.3점**.
> → **"수요는 있는데(392개 앱이 존재) 잘 하는 곳이 없다"** = 전형적 schlep(회계·세무 연동)이며 공룡이 비워둔 지점.

#### Store management → Operations (운영) — **앱 491개**
| 앱 | 평점 | 리뷰수 |
|---|---|---|
| Shopify Flow (Shopify 자체·무료) | 4.7 | **11,469** |
| Microsoft Clarity: AI Insights | 4.6 | 1,763 |
| Matrixify | 4.9 | 1,347 |
| Hextom: Bulk Product Edit | 4.9 | 1,021 |
| Lucky Orange Heatmaps & Replay | 4.7 | 804 |
| Rewind Backups | **4.2** | 546 |
| Metafields Guru | 5.0 | 218 |
| wetracked.io Connect | 4.7 | 97 |
| Triple Whale | **4.1** | 85 |
| Photoroom AI Listing Assistant | 4.7 | 26 |

> 🔴 **킬존 경고**: 워크플로 자동화는 **Shopify Flow(1st-party, 무료, 11,469리뷰)**가 장악. 이 서브영역 신규 진입 = 플랫폼 자체와 경쟁.
> 단, Rewind Backups(4.2), Triple Whale(4.1) 등 **평점 낮은 유료 앱**이 존재 → 백업/애널리틱스는 불만 지점.

#### Store design → Search & navigation — **앱 341개**
| 앱 | 평점 | 리뷰수 |
|---|---|---|
| Smart Product Filter & Search | 4.9 | 2,169 |
| Boost AI Search & Filter | **4.7** | 1,498 |
| Globo Mega Menu, Navigation | 4.9 | 1,485 |
| Searchanise Search & Filter | **4.7** | 1,067 |
| DOOFINDER ‑ Search & Discovery | **4.7** | 742 |
| XCloud Search & Product Filter | 4.9 | 482 |
| AI Search & Product Filter |SB | 4.7 | 417 |
| RS: AI Search Bar & Filter | 4.9 | 336 |
| Meteor Mega Menu & Navigation | 4.7 | 314 |
| Fast Simon AI Search & Filters | 4.8 | 289 |

> 🟡 상위 10개 중 5개가 4.7점대 — 리뷰는 많은데 만족도가 낮은 영역.

#### Store design → Site optimization
| 앱 | 평점 | 리뷰수 |
|---|---|---|
| Judge.me Product Reviews | 5.0 | 42,604 |
| Pandectes GDPR Compliance | 5.0 | 2,877 |
| Tapita AI SEO Optimizer, Speed | 5.0 | 2,439 |
| SEOLab: All in #1 SEO — AI SEO | 5.0 | 2,255 |
| Tiny SEO Speed Image Optimizer | 5.0 | 2,236 |
| Consentmo GDPR Compliance | 5.0 | 1,868 |
| Microsoft Clarity: AI Insights | 4.6 | 1,763 |
| Lucky Orange Heatmaps & Replay | 4.7 | 804 |
| Booster Page Speed Optimizer | 4.8 | 395 |
| Crush: Speed & Image Optimizer | 4.7 | 368 |

> SEO 앱 3개(Tapita 2,439 / SEOLab 2,255 / Tiny SEO 2,236)가 **거의 동일한 리뷰수로 3파전** → 포화 직전.

#### Marketing & conversion → Upsell and bundles
| 앱 | 평점 | 리뷰수 |
|---|---|---|
| Kaching Bundles App & Upsells | 5.0 | 4,997 |
| GemPages Landing Page Builder | 4.9 | 3,943 |
| Releasit COD Form & Upsells | 4.9 | 2,514 |
| Infinite Product Options | **4.7** | 2,408 |
| Essential Upsell & Cross Sell | 5.0 | 2,195 |
| Essential Countdown Timer Bar | 5.0 | 1,556 |

> 🔴 킬존 — 2,000+ 리뷰 앱이 6개 이상. 신규 진입 무의미.

### Shopify 접근 실패 기록
- `.../orders-and-shipping-inventory/all` → 404 (`/all` 접미사 무효)
- `.../store-management-support/all` → 404
- `.../marketing-and-conversion-email-marketing/all` → 404
- `.../marketing-and-conversion-product-reviews/all` → 404
- `.../store-design-seo/all` → 404
- `.../store-management-workflow-automation/all` → 404
- `.../sales-channels-marketplaces` → **404** (Sales channels 서브 슬러그 다름 — 미해결)

---

## ②-보강2 나머지 대분류 4개 (전 대분류 7/7 커버 완료)

#### Sales channels (판매 채널) — 서브 3개: Selling in person / Selling online / Storefronts
| 앱 | 평점 | 리뷰수 |
|---|---|---|
| TikTok (공식 채널) | 4.8 | **15,236** |
| Google & YouTube (공식 채널) | **4.5** | **5,037** |
| Matrixify | 4.9 | 1,347 |
| Omega Facebook Pixel Meta Feed | 4.8 | 878 |
| syncX Stock Sync Inventory CSV | 4.8 | 804 |
| TikTok Shop Integration — SPL | 4.9 | 724 |
| Reputon Amazon Importer | 4.9 | 631 |
| MetaShop: Instagram & Facebook | 5.0 | 431 |
| Faire: Sell Wholesale | **4.6** | 412 |
| Canva Connect | 4.8 | 387 |
| Shuttle ‑ Sync with Etsy | 4.8 | 202 |
| Altera ‑ Export and Import | 5.0 | 195 |

> 🔴 채널 연동 본체(TikTok 15,236 / Google 5,037)는 **플랫폼사 공식 앱이 장악** = 킬존.
> 🟢 그러나 그 공식 앱들의 평점이 낮음(Google 4.5 / Faire 4.6). **Etsy 연동(Shuttle 202리뷰)** 은 리뷰수가 매우 얇음 → Shopify↔Etsy 양방향 셀러는 **소수 + 미충족** 세그먼트.

#### Finding products (상품 소싱) — 서브 3개: Dropshipping / Print on Demand / Wholesale
| 앱 | 평점 | 리뷰수 |
|---|---|---|
| Faire: Buy Wholesale | 4.9 | 1,145 |
| BSS B2B Wholesale Pricing | 4.9 | 1,075 |
| Sami B2B Lock, Password Protect | 4.9 | 925 |
| Sami B2B Wholesale Pricing | 4.9 | 923 |
| BSS B2B Lock, Login & Password | 4.9 | 597 |
| EPROLO‑Dropshipping & Branding | 4.9 | 479 |
| Faire: Sell Wholesale | 4.6 | 412 |
| MultiVariants ‑ Bulk Order | 4.9 | 339 |
| Dropshipman: Easy Dropshipping | **4.4** | 283 |
| Avada Order Limits Quantity | 5.0 | 267 |
| Easy Wholesale Lock for B2B | **4.5** | 223 |

> 🟢 **빈칸 신호**: 이 대분류는 **1,000리뷰 넘는 앱이 단 2개**뿐. 다른 대분류(마케팅 42,604)와 자릿수가 다름.
> 특히 **B2B/도매 잠금(lock)** 앱이 5개나 난립하는데 전부 500~1,000리뷰대 — 지배자 부재.
> **POD(Print on Demand) 서브카테고리에는 상위 앱이 하나도 노출되지 않음** → 미커버 빈칸 후보 (Etsy의 POD 셀러와 직결).

#### Selling products (판매 방식) — 서브 4개: Custom products / Digital goods and services / Payments / Pricing
| 앱 | 평점 | 리뷰수 |
|---|---|---|
| Appstle℠ Subscriptions App | 5.0 | **8,006** |
| Seal Subscriptions App | 4.9 | 2,910 |
| Easify Custom Product Options | 4.9 | **2,839** |
| GLO Color Swatch Variant Image | 5.0 | 1,670 |
| BIG Digital Downloads File PDF | 5.0 | 858 |
| Kaching Subscriptions App | 5.0 | 805 |
| Loop Subscriptions App | 5.0 | 677 |
| Sky Pilot ‑ Digital Downloads | 4.8 | 409 |
| Upload‑Lift Image Upload | 4.9 | 142 |

> 🔴 구독(Subscriptions)은 포화 (8,006 / 2,910 / 805 / 677).
> 🟢 **Custom products(커스텀 상품 옵션)**: Easify 2,839로 수요 확실한데 2위권이 얇고, **Upload‑Lift Image Upload는 142리뷰뿐**.
> → **"고객이 커스터마이징용 이미지/문구를 업로드하고 셀러가 그걸 주문별로 처리"** 는 수요는 큰데(2,839) 파일 업로드 파트가 비어 있음(142). **Etsy 퍼스널라이즈 셀러의 schlep과 정확히 겹침.**

#### Orders and shipping (주문·배송) — 서브 4개: Inventory / Orders / Returns and Warranty / Shipping Solutions
| 앱 | 평점 | 리뷰수 |
|---|---|---|
| CWILL Order Tracking | 5.0 | 2,850 |
| Order Printer Pro: PDF Invoice | 4.9 | 2,660 |
| AfterShip Order Tracking | **4.6** | 1,306 |
| eBay Integration ‑ DPL | 4.9 | 1,142 |
| Hextom: Bulk Product Edit | 4.9 | 1,021 |
| Packlink PRO Shipping Platform | 4.8 | 865 |
| Essent Estimated Delivery Date | 5.0 | 850 |
| ShipStation | **4.3** | 622 |
| Sufio: Invoices You Can Trust | 4.9 | 425 |
| Loop Returns & Exchanges | **4.7** | 406 |
| Pirate Ship: CheapARR Shipping | 4.9 | **156** |

> 🟢 **Returns and Warranty(반품·보증) 빈칸**: 대표 앱 Loop Returns가 **406리뷰 / 4.7점**뿐. 주문추적(2,850)의 1/7 수준.
> 🟢 배송 솔루션도 얇음: 업계 유명 ShipStation이 **4.3점 622리뷰**, Pirate Ship은 156리뷰.
> → 반품/배송은 **schlep 성격이 강해 대형 앱이 잘 안 들어온 영역**.

#### Store management → Security (보안·컴플라이언스)
| 앱 | 평점 | 리뷰수 |
|---|---|---|
| **EU Withdrawal Button & Form** | 4.9 | **2,169** |
| Blockify Fraud Filter, Blocker | 4.9 | 1,503 |
| Revoq ‑ EU Withdrawal Button | 4.9 | 473 |
| EU Withdrawal Button Pro | 5.0 | 284 |
| MIDA Fraud Filter, Bot Blocker | 4.9 | 194 |

> 🟢🟢 **가장 흥미로운 발견**: 상위 5개 중 **3개가 "EU 철회권 버튼(EU Withdrawal Button)"** — EU 소비자법 강제 UI 하나만 다루는 초협소 기능인데 각각 2,169 / 473 / 284 리뷰.
> **"규제가 강제하는 좁고 지루한 기능(schlep + 특이함)"에 셀러가 실제로 돈을 낸다는 직접 증거.**
> 앞서 본 GDPR 컴플라이언스 앱 2개(2,877 / 1,868)와 같은 패턴.
> → 이 오디언스에서 **규제·컴플라이언스 대응**이 반복 검증된 지불 축.

---

## ③-보강 Marketplace Pulse 상세 수치

### TikTok Shop 셀러 집중도 (2026-06-11 기사)
| 항목 | 수치 | 비고 |
|---|---|---|
| 추적된 미국 TikTok Shop 셀러 | 약 **100,000명** | (추정) |
| 상위 1% (약 **900명**) | GMV의 **60%** | (추정) |
| 상위 0.1% (**90명 미만**) | 각 생애 판매 **$100M+**, GMV의 **25%+** | (추정) |
| 하위 50% 셀러 전체 | GMV의 약 **0.1%** | (추정) |
| 비교: Amazon | 상위 **1.6%** 가 GMV 50% 도달 (TikTok은 1% 미만) | (추정) |

**배지(badge)의 효과 — 플랫폼 부여 신뢰 신호**
- Official Store 배지 셀러: 무배지 셀러 대비 판매량 약 **40배**, 평균 단가도 더 높음 **(추정)**
- Gold Star 배지 셀러: 무배지 대비 약 **18배** **(추정)**

> ⚠️ 기사 자체 단서: 수치는 **판매수량 × 평균가로 추정한 생애 GMV**이며 "롱테일은 아직 채워지는 중"이라 최종 비율은 변동 가능. 그러나 집중 패턴 자체는 유지될 것이라 명시.

### Amazon 셀러 경쟁 강도 (2026-05-14 기사)
| 항목 | 수치 | 비고 |
|---|---|---|
| 전 세계 **활성 셀러 수** | **156만 명 미만**, 전년比 **-16%** | (추정) — **셀러 수가 줄고 있음** |
| 미국 3P GMV 절반을 만드는 셀러 수 | **8,000명 미만** | (추정) |
| 활성 셀러 1인당 월 방문 | **3,544회**, 전년比 **+25%** | (추정) |
| 23개 Amazon 마켓플레이스 합산 월 트래픽 | **55억 방문**, 약 +5% | (추정) |
| 미국이 전 세계 트래픽에서 차지하는 비중 | 46% → **45%** 로 하락 | (추정) |
| 셀러당 방문 최고 시장 | 사우디아라비아 **9,980회** | (추정) |
| 지역별 셀러당 방문 증가율 | 브라질·멕시코 40~57%, 프랑스·폴란드·네덜란드 40%+, **미국은 19%로 상위 10개국 중 최저** | (추정) |

> 기사 결론 인용: **"고객 파이는 커지는데, 그걸 나누는 셀러 수는 줄고 있다"** → 남아 있는 셀러의 1인당 매출 여력이 커지는 중 = **셀러당 툴 지불 여력 상승**.

### Marketplace Pulse 출처 URL
- https://www.marketplacepulse.com/articles
- https://www.marketplacepulse.com/articles/on-tiktok-shop-1-of-sellers-drive-60-of-gmv
- https://www.marketplacepulse.com/articles/amazons-least-competitive-marketplace-is-now-everywhere

---

## 종합 — 오디언스 후보 판정

### 확인된 "이미 셀프서브로 결제하는 셀러 모집단" 규모
| 모집단 | 규모 | 출처 |
|---|---|---|
| Etsy 샵 | **500만+** | alura.io |
| Amazon 전 세계 활성 셀러 | **156만 미만** (감소 중, -16% YoY) | Marketplace Pulse |
| 미국 TikTok Shop 셀러 | 약 **10만** | Marketplace Pulse |
| Shopify 앱 스토어 앱 수 (= 지불 수요의 크기) | **16,000+** | apps.shopify.com |

### 확인된 지불 가격대 (셀프서브 ARPU)
- Etsy 셀러 툴(Alura): **$7.99 / $14.99 / $29.99 per month** — 즉 **$8~$30/월**이 현실 구간

### 🔴 킬존 (진입 금지)
1. **리뷰 관리** — Judge.me 42,604 리뷰 단독 지배
2. **워크플로 자동화** — Shopify Flow(1st-party, 무료) 11,469
3. **채널 연동 본체** — TikTok 공식 15,236 / Google 공식 5,037
4. **업셀·번들** — 2,000+ 리뷰 앱 6개 이상 난립
5. **구독(Subscriptions)** — Appstle 8,006 + 2,910 + 805 + 677

### 🟢 빈칸 후보 (리뷰 수요 있는데 대안 얇음 / 만족도 낮음)
| # | 빈칸 | 근거 |
|---|---|---|
| 1 | **회계·세무 연동** (Store management→Finances) | 앱 **392개** 존재하나 2위부터 1,137→400대로 급락. **Bold QuickBooks Sync Pro 3.2점**, **Numeral Sales Tax 4.3점** — 수요 있고 잘하는 곳 없음 |
| 2 | **커스텀 상품 파일/문구 업로드 처리** | Easify Custom Product Options 2,839(수요 확실) vs **Upload‑Lift Image Upload 142**(공급 없음). Etsy 퍼스널라이즈 셀러 schlep과 정확히 일치 |
| 3 | **규제·컴플라이언스 UI** | EU Withdrawal Button 3종(2,169/473/284) + GDPR 2종(2,877/1,868). **좁고 지루한 규제 기능에 지불 반복 검증됨** |
| 4 | **반품·보증 처리** | Loop Returns 406리뷰/4.7점뿐 — 주문추적(2,850)의 1/7. schlep 성격 |
| 5 | **재고 예측/최적화** | 재고 카테고리 485개 앱 중 상위권은 전부 "동기화", **예측 특화 1,000+ 리뷰 앱 0건** |
| 6 | **헬프데스크** | Support 서브 4개 중 Helpdesk만 상위 앱 미노출. Chat/FAQ/Surveys는 채워짐 |
| 7 | **POD(주문형 인쇄) 운영 툴** | Finding products의 POD 서브카테고리에 상위 앱 미노출. Etsy POD 셀러 직결 |
| 8 | **Shopify ↔ Etsy 양방향 셀러** | Shuttle ‑ Sync with Etsy 202리뷰뿐 (eBay 1,142 / Amazon 631 대비 얇음) |

### 오디언스 성립 여부 (Stage 0 판정)
✅ **성립.** 근거 3가지가 모두 충족:
1. **온라인에 모여 있음** — Shopify App Store / Etsy / Amazon / TikTok Shop이라는 단일 접점에 집결
2. **이미 셀프서브로 결제 중** — Alura $8~30/월 4단 플랜, Shopify 앱 16,000개가 유료 판매 중, 규제 UI 하나에 2,169 리뷰
3. **롱테일이 비어 있음** — TikTok Shop 하위 99%가 GMV 40%를 나눠 가짐. 대형 벤더는 상위 1% 엔터프라이즈를 노림. 동시에 Amazon은 셀러 수 -16%인데 셀러당 트래픽 +25% → **남은 셀러의 지불 여력은 오히려 상승**

---

## 미해결 / 한계
- Shopify App Store는 **대분류·일부 서브카테고리만 앱 총수를 노출**. 총수 확보된 곳: Inventory 485 / Operations 491 / Finances 392 / Search&navigation 341. 나머지는 "미표기".
- Marketplace Pulse 다수 기사가 유료 구독 벽 뒤에 있을 수 있음 — 무료로 열린 4개 기사만 수집.
- Alura의 판매 수치는 전량 **추정치**이며 카테고리별 셀러 수(몇 명의 셀러가 있는지)는 공개하지 않음. Etsy 카테고리 중 Jewelry / Home & Living 외 카테고리는 대표 아이템만 노출되고 **판매 수치 미공개**.
- 캡차·봇 차단은 발생하지 않음. browsermcp 불필요, 전 과정 WebFetch로 처리.


---

## ③ Marketplace Pulse

### 접근성
- `https://www.marketplacepulse.com/amazon` → **302 리다이렉트** → 홈으로 이동 (해당 섹션 URL 변경됨)
- `http://www.marketplacepulse.com/` — 정상

### 수집된 수치
| 항목 | 수치 | 비고 |
|---|---|---|
| Amazon 전체 GMV | **$830B** | (추정 / 기사 인용) |
| Amazon Business 연환산 총매출 | **$60B** (2023년 $35B → 상승) | (추정 / 기사 인용) |
| Amazon Business가 GMV에서 차지하는 비중 | 약 **7%** | (추정) |

### 셀러 집중도 관련 정성 발견
- 기사 "China Won Amazon's Top 10,000, America Kept Its Top 100"
  - Amazon.com 상위 **10,000 셀러**의 이탈/교체율(turnover)이 7년 전과 유사 → **셀러 순위가 시간이 갈수록 안정화**
  - 상위 셀러의 국적 구성이 **중국 셀러 쪽으로 크게 이동**
  - → 상위권은 고착화 + 중국계 대형 셀러 지배. 신규/소형 셀러는 상위 진입이 어려움 **(정성, 수치 미공개)**

### 기사 목록 + 셀러 집중도 수치 (`/articles`)
| 날짜 | 기사 | 수치 |
|---|---|---|
| 2026-06-11 | **On TikTok Shop, 1% of Sellers Drive 60% of GMV** | 미국 셀러 약 **10만 명** 추적, **상위 1%가 GMV의 60%** 차지 **(추정/기사)** |
| 2026-05-14 | Amazon's Least Competitive Marketplace Is Now Everywhere | 활성 셀러 1인당 **월 트래픽 3,544 방문**, 전년比 **+25%** **(추정/기사)** |
| 2026-07-23 | Amazon Business Reaches $60 Billion | B2B 부문 연환산 총매출 **$60B** = 전체 GMV **$830B의 약 7%** **(추정/기사)** |
| 2026-07-09 | China Won Amazon's Top 10,000, America Kept Its Top 100 | 상위 10,000 셀러의 7년간 구성 변화 (중국 셀러 지배 심화) |

> **핵심 집중도 결론**: 마켓플레이스 셀러 모집단은 **극단적 롱테일**.
> TikTok Shop 기준 상위 1%(약 1,000명)가 GMV 60% → 나머지 **99%(약 99,000명)가 GMV 40%를 나눠 가짐**.
> 이 99%가 "월 $10~30짜리 셀프서브 툴을 사는 층"이며, 대형 벤더는 상위 1% 엔터프라이즈를 노리므로 **롱테일이 비어 있음**.

### 출처 URL
- http://www.marketplacepulse.com/
- https://www.marketplacepulse.com/articles
- (접근 실패) https://www.marketplacepulse.com/amazon → 302 리다이렉트 → 홈

---
