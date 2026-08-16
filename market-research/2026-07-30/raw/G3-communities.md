# G3 — 커뮤니티/니치 규모 발굴 (frontpagemetrics / WordPress.org / Discord)

**상태: 완료**
조사일: 2026-07-31
담당: G3-communities 서브에이전트

## 도구 규칙 메모
- frontpagemetrics: curl 전용 (WebFetch 금지 — 도메인 변형 위험)
- WordPress.org: curl/WebFetch 가능 (공개 API 존재)
- discord.me / top.gg: 보조

---

## 1. frontpagemetrics (서브레딧 규모·성장)

### 🚨 결론: frontpagemetrics.com 은 더 이상 서브레딧 데이터 소스가 아니다 (도메인 자체가 도박 사이트로 전환됨)

**이건 "도메인 변형"이 아니라 정확히 그 도메인(frontpagemetrics.com) 본체가 바뀐 것이다.**
WebFetch 금지 지시를 지키고 curl만 썼는데도 동일하게 도박 사이트가 나온다.

curl 검증 (2026-07-31, UA=Chrome 126 데스크톱):
```
curl -A "<Chrome UA>" https://frontpagemetrics.com/   -> HTTP 200, 532KB
<title>최고의 바카라 사이트 추천 순위 - 안전한 바카라사이트 리뷰</title>
```
- 페이지 내 "subreddit" 단어 등장: **1회**
- 페이지 내 "casino/toto/betting" 등장: **12회**
- 홈페이지 링크 전부가 카지노 제휴 링크: `/visit/bcgame/`, `/visit/joycasino/`, `/visit/luckyblock/`,
  `/visit/megadice/`, `/visit/pinnacle/`, `/visit/tedbet/`, `/visit/bons/`, `/visit/betwiz/`,
  `/visit/bitwiz/`, `/toto-results/`
- 사이트가 WordPress로 재구축됨 (`/wp-json/`, `/xmlrpc.php?rsd` 존재) → 기존 서브레딧 통계 앱이 아님

경로 프로빙 결과 (curl, UA 지정):
| 경로 | HTTP |
|---|---|
| `/` | 200 (카지노 페이지) |
| `/r/programming` | 301 |
| `/list-all-subreddits` | 301 |
| `/top-growing-1-month` | 404 |
| `/top-subreddits` | 404 |
| `/growth` | 404 |

UA 없이(기본 curl UA) 요청 시 `/` 는 **HTTP 403**.

**판정: 이 소스는 폐기. 서브레딧 규모/성장 데이터는 대체 소스로 수집한다.** (아래 1-B)

### 1-B. 서브레딧 규모 대체 소스 시도 결과 (전부 막힘 — 에스컬레이션 대상)

| 소스 | 결과 | 상세 |
|---|---|---|
| `www.reddit.com/r/<X>/about.json` (Chrome UA) | **HTTP 403** | 봇 차단 페이지 반환 |
| `old.reddit.com/r/<X>/about.json` (Chrome UA) | **HTTP 403** | 동일 |
| `www.reddit.com/r/<X>/about.json` (스크립트 UA) | **HTTP 403** | "File a ticket" 차단 페이지 |
| `subredditstats.com/r/<X>` | HTTP 200 (숫자는 나오나 **신뢰 불가**) | 사이트가 직접 경고문 게시 |

subredditstats.com 페이지 본문에 사이트 운영자가 직접 박아둔 경고 (원문):
> "Caution: Please do not rely on the accuracy of this site's data for anything serious/important
> - the data collector is not robust..."
> "Heads up! This data is likely out of date or inaccurate now that Reddit has decided to kill
> the open ecosystem that existed around Reddit. ... it'd cost me a couple thousand dollars per
> month with their new API pricing"

→ 2023년 Reddit API 유료화 이후 수집이 멈춘 것으로 사이트가 스스로 밝힘.
참고로 r/freelance 페이지에서 뽑힌 숫자는 356,342 / 300,400 이나, **위 경고 때문에 최신성 불명 → 인용하지 않음.**

### 1-C. ✅ 해결: 브라우저 MCP 로는 Reddit 이 정상적으로 열린다

에스컬레이션 사다리(WebSearch → curl → 브라우저 MCP)를 **끝까지** 밟은 결과,
**3순위 브라우저 MCP 에서 Reddit 공식 JSON 이 그대로 열렸다.** 조용한 대체 없이 1차 소스를 확보.

실측 (2026-07-31, `mcp__browsermcp__browser_navigate`):
```
https://www.reddit.com/r/freelance/about.json
→ "display_name_prefixed": "r/freelance", "subscribers": 688897
```
비교: subredditstats 의 같은 서브레딧 값은 356,342 → **약 1.9배 과소**.
즉 subredditstats 를 그대로 썼다면 **서브레딧 규모를 절반 수준으로 잘못 계상**할 뻔했다.
(이것이 "차단됐다고 2차 소스로 조용히 대체하면 안 되는" 이유의 실증 사례)

→ 이 경로로 수집한 서브레딧 규모 데이터는 **별도 파일 `G3-reddit-sizes.md`** 에 있다.

**교훈 (도구 카탈로그 갱신용)**
- `frontpagemetrics.com` — **폐기.** 도메인이 도박 사이트로 재활용됨. 이 스킬의 도구 목록에서 제거 필요.
- `subredditstats.com` — **1차 증거 불인정.** 2023년 이후 데이터 정지. 사이트가 직접 경고문 게시.
- **서브레딧 규모의 정본은 `reddit.com/r/<X>/about.json` + 브라우저 MCP** 조합이다.
  curl 은 403 이지만 브라우저 MCP 는 통과한다.

---

## 2. WordPress.org 플러그인 (설치수 = 니치 규모)

### 수집 방법
- 소스: WordPress.org 공식 플러그인 API `https://api.wordpress.org/plugins/info/1.2/?action=query_plugins`
- curl / python urllib 로 직접 호출. HTTP 200 정상. **차단·캡차 없음 — 이 소스만 온전히 작동했다.**
- **130개 니치 태그** × 태그당 최대 200건 수집 → **고유 플러그인 12,717개**
- 조회 시각: 2026-07-31 (`last_updated` 경과일은 2026-07-31 기준 계산)
- ⚠️ `active_installs` 는 WordPress.org 가 의도적으로 자릿수 절삭해서 주는 값(10,000 / 100,000 / 1,000,000 …). **정밀값 아님.**
- ⚠️ "설치수 합계"는 절삭값의 합이므로 니치 간 **상대 비교용**이며 절대 수치로 인용하면 안 된다.

### 2-A. 니치별 규모 (플러그인 수 = 공급 밀도, 설치수 합계 = 수요 프록시)
"1k+설치 & 2년+방치" 와 "1k~50k 중간층" 이 기회 신호 컬럼이다.
| 태그(니치) | 플러그인 수 | 설치수 합계 | 상위3 (설치수) | 1k+설치 & 2년+방치 | 1k~50k 중간층 |
|---|---|---|---|---|---|
| seo | 2149 | 29,191,700 | wordpress-seo 10,000,000 / litespeed-cache 7,000,000 / seo-by-rank-math 4,000,000 | 32 | 150 |
| security | 1332 | 26,723,000 | wordfence 5,000,000 / really-simple-ssl 3,000,000 / jetpack 3,000,000 | 18 | 111 |
| contact-form | 622 | 24,134,660 | contact-form-7 10,000,000 / akismet 5,000,000 / wpforms-lite 5,000,000 | 15 | 77 |
| elementor | 1102 | 21,465,000 | elementor 10,000,000 / header-footer-elementor 2,000,000 / essential-addons-for-elementor-lite 2,000,000 | 15 | 169 |
| performance | 840 | 21,434,200 | litespeed-cache 7,000,000 / jetpack 3,000,000 / wp-super-cache 1,000,000 | 15 | 93 |
| gutenberg | 1153 | 18,654,100 | classic-editor 9,000,000 / classic-widgets 2,000,000 / tinymce-advanced 1,000,000 | 19 | 129 |
| schema | 355 | 18,488,560 | wordpress-seo 10,000,000 / seo-by-rank-math 4,000,000 / all-in-one-seo-pack 3,000,000 | 1 | 19 |
| backup | 251 | 16,423,390 | all-in-one-wp-migration 5,000,000 / updraftplus 3,000,000 / jetpack 3,000,000 | 1 | 27 |
| analytics | 936 | 10,697,300 | google-site-kit 5,000,000 / google-analytics-for-wordpress 2,000,000 / wp-statistics 600,000 | 20 | 85 |
| woocommerce | 7661 | 10,673,000 | google-listings-and-ads 800,000 / woocommerce-paypal-payments 800,000 / woocommerce-gateway-stripe 700,000 | 10 | 146 |
| firewall | 159 | 9,573,900 | wordfence 5,000,000 / limit-login-attempts-reloaded 1,000,000 / sg-security 1,000,000 | 1 | 12 |
| forms | 520 | 9,388,580 | wpforms-lite 5,000,000 / fluentform 700,000 / forminator 600,000 | 12 | 54 |
| spam | 544 | 7,119,810 | akismet 5,000,000 / sucuri-scanner 600,000 / wp-mail-logging 300,000 | 9 | 29 |
| cache | 380 | 5,595,160 | wp-super-cache 1,000,000 / wp-fastest-cache 1,000,000 / wp-optimize 1,000,000 | 9 | 63 |
| gdpr | 493 | 5,491,420 | cookie-law-info 1,000,000 / complianz-gdpr 1,000,000 / cookie-notice 900,000 | 13 | 69 |
| migration | 187 | 4,581,780 | updraftplus 3,000,000 / duplicator 1,000,000 / migrate-guru 200,000 | 1 | 20 |
| ai | 1788 | 4,571,710 | all-in-one-seo-pack 3,000,000 / sg-ai-studio 1,000,000 / angie 100,000 | 0 | 43 |
| multilingual | 268 | 3,901,340 | loco-translate 1,000,000 / gtranslate 900,000 / polylang 800,000 | 4 | 26 |
| translation | 270 | 3,716,480 | loco-translate 1,000,000 / gtranslate 900,000 / polylang 800,000 | 5 | 22 |
| block | 952 | 3,678,600 | ultimate-addons-for-gutenberg 1,000,000 / breadcrumb-navxt 800,000 / pdf-embedder 300,000 | 27 | 161 |
| newsletter | 351 | 3,613,010 | mailchimp-for-wp 1,000,000 / hostinger-reach 1,000,000 / mailpoet 500,000 | 5 | 43 |
| custom-fields | 271 | 3,555,060 | advanced-custom-fields 2,000,000 / meta-box 500,000 / woo-checkout-field-editor-pro 400,000 | 7 | 24 |
| gallery | 712 | 3,284,000 | smart-slider-3 800,000 / ml-slider 500,000 / nextgen-gallery 300,000 | 16 | 83 |
| popup | 427 | 2,687,350 | optinmonster 1,000,000 / popup-maker 700,000 / popup-builder 200,000 | 4 | 51 |
| acf | 324 | 2,673,190 | advanced-custom-fields 2,000,000 / acf-content-analysis-for-yoast-seo 100,000 / acf-extended 100,000 | 17 | 38 |
| slider | 612 | 2,398,850 | smart-slider-3 800,000 / ml-slider 500,000 / so-widgets-bundle 400,000 | 12 | 66 |
| import | 359 | 1,885,000 | one-click-demo-import 1,000,000 / widget-importer-exporter 200,000 / customizer-export-import 100,000 | 10 | 52 |
| payment | 743 | 1,708,400 | woocommerce-payments 900,000 / woocommerce-services 500,000 / checkout-fees-for-woocommerce 30,000 | 3 | 64 |
| cookie | 173 | 1,613,240 | complianz-gdpr 1,000,000 / cookieadmin 400,000 / auto-terms-of-service-and-privacy-policy 70,000 | 4 | 24 |
| chat | 560 | 1,478,690 | creame-whatsapp-me 700,000 / chaty 400,000 / tidio-live-chat 80,000 | 4 | 24 |
| instagram | 124 | 1,399,440 | instagram-feed 1,000,000 / insta-gallery 80,000 / metricool 80,000 | 3 | 14 |
| subscription | 141 | 1,306,380 | hostinger-reach 1,000,000 / newsletter 200,000 / user-registration 50,000 | 1 | 7 |
| multisite | 293 | 1,255,790 | code-snippets 1,000,000 / user-switching 200,000 / flush-opcache 10,000 | 5 | 13 |
| crm | 333 | 1,196,410 | flamingo 800,000 / leadin 200,000 / fluent-crm 80,000 | 2 | 15 |
| staging | 65 | 1,131,330 | wpvivid-backuprestore 900,000 / backup-backup 80,000 / blogvault-real-time-backup 80,000 | 1 | 5 |
| social-media | 310 | 1,128,400 | add-to-any 300,000 / astra-widgets 200,000 / sassy-social-share 100,000 | 8 | 39 |
| stripe | 165 | 1,036,220 | woocommerce-gateway-stripe 700,000 / woo-stripe-payment 100,000 / surecart 80,000 | 0 | 14 |
| csv | 187 | 1,018,790 | tablepress 600,000 / wp-all-import 100,000 / import-users-from-csv-with-meta 70,000 | 1 | 14 |
| paypal | 159 | 988,730 | woocommerce-paypal-payments 800,000 / pymntpl-paypal-woocommerce 80,000 / paypal-donations 20,000 | 0 | 18 |
| calendar | 454 | 978,390 | the-events-calendar 600,000 / events-manager 70,000 / mp-timetable 30,000 | 3 | 52 |
| accessibility | 481 | 968,650 | pojo-accessibility 500,000 / auto-image-attributes-from-filename-with-bulk-updater 100,000 / userway-accessibility-widget 80,000 | 2 | 35 |
| pdf | 266 | 841,760 | woocommerce-pdf-invoices-packing-slips 300,000 / pdf-embedder 300,000 / pdf-poster 20,000 | 5 | 30 |
| event | 153 | 774,990 | the-events-calendar 600,000 / mp-timetable 30,000 / wp-events-manager 30,000 | 4 | 23 |
| rest-api | 290 | 759,640 | woocommerce-legacy-rest-api 400,000 / disable-json-api 80,000 / integromat-connector 80,000 | 3 | 18 |
| membership | 221 | 713,620 | ultimate-member 200,000 / wp-user-avatar 100,000 / user-registration 50,000 | 0 | 35 |
| sitemap | 219 | 651,190 | wp-sitemap-page 200,000 / vk-all-in-one-expansion-unit 100,000 / xml-sitemap-feed 100,000 | 8 | 24 |
| export | 315 | 611,110 | customizer-export-import 100,000 / woo-order-export-lite 100,000 / wp-all-export 100,000 | 9 | 34 |
| debug | 247 | 603,060 | wp-crontrol 300,000 / query-monitor 200,000 / debug-bar 20,000 | 7 | 22 |
| api | 477 | 587,230 | wp-consent-api 200,000 / disable-json-api 80,000 / mailgun 80,000 | 7 | 22 |
| youtube | 358 | 576,160 | feeds-for-youtube 100,000 / youtube-embed-plus 100,000 / presto-player 100,000 | 7 | 37 |
| tax | 54 | 550,750 | woocommerce-services 500,000 / stripe-tax-for-woocommerce 30,000 / eu-vat-for-woocommerce 6,000 | 0 | 4 |
| booking | 431 | 524,340 | latepoint 100,000 / ameliabooking 90,000 / bookly-responsive-appointment-booking-tool 60,000 | 2 | 36 |
| maps | 162 | 516,500 | wp-google-maps 300,000 / wp-store-locator 50,000 / mappress-google-maps-for-wordpress 30,000 | 1 | 22 |
| shipping | 591 | 508,460 | woocommerce-shipping 70,000 / printful-shipping-for-woocommerce 50,000 / woocommerce-advanced-free-shipping 40,000 | 3 | 59 |
| cron | 92 | 428,660 | wp-crontrol 300,000 / advanced-cron-manager 30,000 / missed-scheduled-posts-publisher 30,000 | 4 | 15 |
| legal | 26 | 398,710 | complianz-terms-conditions 300,000 / erecht24 50,000 / adapta-rgpd 40,000 | 0 | 2 |
| faq | 231 | 377,890 | vk-blocks 100,000 / easy-accordion-free 70,000 / betterdocs 30,000 | 5 | 25 |
| portfolio | 186 | 377,240 | wp-show-posts 70,000 / visual-portfolio 60,000 / portfolio-post-type 40,000 | 5 | 23 |
| automation | 554 | 364,760 | suretriggers 90,000 / zapier 50,000 / uncanny-automator 40,000 | 2 | 28 |
| lms | 173 | 342,870 | tutor 100,000 / learnpress 70,000 / tutor-lms-elementor-addons 30,000 | 4 | 25 |
| education | 123 | 321,810 | tutor 100,000 / learnpress 70,000 / h5p 40,000 | 1 | 16 |
| elearning | 86 | 299,210 | tutor 100,000 / learnpress 70,000 / tutor-lms-elementor-addons 30,000 | 0 | 18 |
| chatgpt | 284 | 252,200 | sassy-social-share 100,000 / automatic-translator-addon-for-loco-translate 70,000 / whatshelp-chat-button 20,000 | 0 | 18 |
| webhook | 71 | 246,860 | wpcf7-redirect 200,000 / cf7-to-zapier 30,000 / contact-form-to-any-api 8,000 | 1 | 5 |
| affiliate | 342 | 244,030 | advanced-ads 100,000 / pochipp 20,000 / meks-easy-ads-widget 10,000 | 6 | 33 |
| survey | 109 | 202,940 | everest-forms 90,000 / quiz-master-next 40,000 / form-maker 30,000 | 1 | 14 |
| course | 62 | 201,440 | tutor 100,000 / learnpress 70,000 / masterstudy-lms-learning-management-system 10,000 | 3 | 8 |
| donation | 139 | 197,650 | give 100,000 / paypal-donations 20,000 / charitable 10,000 | 0 | 20 |
| openai | 296 | 197,230 | ai-engine 100,000 / uncanny-automator 40,000 / ai-provider-for-openai 30,000 | 0 | 10 |
| booking-calendar | 79 | 190,010 | bookly-responsive-appointment-booking-tool 60,000 / booking 50,000 / wp-simple-booking-calendar 20,000 | 0 | 16 |
| support | 251 | 179,340 | bbpress 100,000 / display-php-version 30,000 / wp-debugging 10,000 | 5 | 10 |
| livechat | 69 | 161,030 | tidio-live-chat 80,000 / smartsupp-live-chat 20,000 / crisp 20,000 | 0 | 7 |
| logging | 72 | 159,200 | check-email 100,000 / wp-mail-catcher 20,000 / wp-sentry-integration 10,000 | 0 | 9 |
| library | 76 | 153,670 | media-cleaner 90,000 / wp-media-library-categories 20,000 / link-library 10,000 | 1 | 10 |
| quiz | 133 | 150,750 | h5p 40,000 / quiz-master-next 40,000 / quiz-maker 20,000 | 0 | 17 |
| job-board | 69 | 139,680 | wp-job-manager 80,000 / wp-job-openings 30,000 / simple-job-board 10,000 | 1 | 8 |
| directory | 116 | 134,540 | directorist 20,000 / geodirectory 10,000 / hivepress 10,000 | 0 | 22 |
| crowdfunding | 26 | 120,840 | give 100,000 / charitable 10,000 / helloasso 4,000 | 0 | 5 |
| recipe | 55 | 117,680 | wp-recipe-maker 50,000 / structured-content 40,000 / recipe-card-blocks-by-wpzoom 10,000 | 0 | 7 |
| photography | 55 | 117,130 | simple-lightbox 100,000 / meow-lightbox 10,000 / photography-portfolio 2,000 | 1 | 3 |
| review | 107 | 108,930 | trustpilot-reviews 30,000 / learnpress-course-review 20,000 / gwolle-gb 20,000 | 1 | 11 |
| classifieds | 29 | 105,240 | directorist 20,000 / geodirectory 10,000 / hivepress 10,000 | 0 | 16 |
| podcast | 87 | 103,070 | seriously-simple-podcasting 30,000 / powerpress 20,000 / audioigniter 10,000 | 1 | 14 |
| construction | 28 | 100,120 | wp-maintenance 50,000 / underconstruction 40,000 / yith-maintenance-mode 5,000 | 2 | 5 |
| reservation | 116 | 89,370 | easy-appointments 10,000 / booking-package 10,000 / motopress-hotel-booking-lite 10,000 | 2 | 19 |
| real-estate | 155 | 86,840 | wpvr 10,000 / optima-express 10,000 / estatik 10,000 | 5 | 24 |
| invoice | 168 | 57,990 | woocommerce-delivery-notes 30,000 / bulgarisation-for-woocommerce 5,000 / sliced-invoices 5,000 | 1 | 9 |
| testimonial | 79 | 56,070 | testimonial-slider-and-showcase 20,000 / themehunk-customizer 6,000 / hunk-companion 6,000 | 1 | 11 |
| restaurant | 120 | 54,120 | review-widgets-for-tripadvisor 20,000 / wp-cafe 5,000 / orderable 5,000 | 1 | 13 |
| appointment | 78 | 53,510 | easy-appointments 10,000 / embed-calendly-scheduling 10,000 / appointment-hour-booking 10,000 | 0 | 9 |
| travel | 94 | 50,720 | wp-travel-engine 20,000 / wte-elementor-widgets 10,000 / nd-booking 4,000 | 0 | 7 |
| helpdesk | 100 | 49,260 | supportcandy 10,000 / fluent-support 10,000 / js-support-ticket 7,000 | 1 | 8 |
| hotel | 53 | 40,970 | motopress-hotel-booking-lite 10,000 / mphb-elementor 10,000 / vikbooking 8,000 | 1 | 7 |
| recruitment | 47 | 37,930 | wp-job-openings 30,000 / erp 5,000 / vk-google-job-posting-manager 2,000 | 0 | 3 |
| restaurant-menu | 49 | 32,720 | menu-ordering-reservations 8,000 / orderable 5,000 / food-and-drink-menu 5,000 | 1 | 11 |
| timetable | 18 | 30,710 | mp-timetable 30,000 / online-lesson-booking-system 500 / kenzap-timetable 60 | 0 | 1 |
| music | 145 | 24,030 | cue 6,000 / audio-album 4,000 / wp-miniaudioplayer 4,000 | 2 | 6 |
| sports | 69 | 23,960 | sportspress 10,000 / sportspress-for-soccer 6,000 / liveblog 1,000 | 2 | 6 |
| digital-downloads | 54 | 21,960 | easy-media-download 9,000 / wpdm-premium-packages 2,000 / waterwoo-pdf 2,000 | 0 | 6 |
| dropshipping | 72 | 21,880 | ali2woo-lite 4,000 / appscenic 3,000 / importify 2,000 | 1 | 8 |
| marketplace | 68 | 18,350 | meks-themeforest-smart-widget 10,000 / wc-vendors 3,000 / dc-woocommerce-multi-vendor 2,000 | 1 | 3 |
| rental | 42 | 18,220 | ba-book-everything 10,000 / easy-property-listings 5,000 / booqable-rental-reservations 1,000 | 0 | 4 |
| print-on-demand | 29 | 17,980 | printify-for-woocommerce 10,000 / woo-addon-uploads 5,000 / eprolo-dropshipping 1,000 | 0 | 3 |
| invoicing | 73 | 17,590 | invoicing 5,000 / sliced-invoices 5,000 / moloni 2,000 | 0 | 5 |
| woocommerce-extension | 17 | 15,960 | woocommerce-other-payment-gateway 8,000 / australian-post-woocommerce-extension 3,000 / woo-free-shipping-per-product 3,000 | 1 | 4 |
| pos | 54 | 13,260 | woocommerce-pos 5,000 / wepos 2,000 / vitepos-lite 2,000 | 0 | 4 |
| nonprofit | 35 | 11,230 | donorbox-donation-form 8,000 / zeffy-donate-button 1,000 / suredonation 1,000 | 0 | 3 |
| accounting | 84 | 10,320 | erp 5,000 / wp-ever-accounting 1,000 / woo-accounting-report 900 | 0 | 2 |
| inventory | 162 | 10,130 | woocommerce-pos 5,000 / wp-inventory-manager 1,000 / oliver-pos 800 | 0 | 2 |
| church | 38 | 7,090 | church-theme-content 4,000 / advanced-sermons 1,000 / church-admin 900 | 0 | 2 |
| paywall | 65 | 6,070 | codoc 2,000 / suremembers-core 1,000 / memberful-wp 1,000 | 0 | 3 |
| certificate | 24 | 4,420 | certificate-customizer-for-tutor-lms 1,000 / certificate-verification 1,000 / validar-certificados-de-cursos 1,000 | 2 | 3 |
| coaching | 8 | 3,210 | wheel-of-life 3,000 / allcoach 100 / creatorlms 100 | 0 | 1 |
| auction | 8 | 3,110 | ultimate-woocommerce-auction 2,000 / ultimate-auction 1,000 / auction-feed 80 | 0 | 2 |
| fitness | 18 | 1,560 | wp-calorie-calculator 1,000 / yogo-booking 200 / nmr-strava-activities 90 | 0 | 1 |
| genealogy | 11 | 1,520 | genealogical-tree 600 / rootspersona 400 / gedshow 200 | 0 | 0 |
| medical | 21 | 1,490 | medical-addon-for-elementor 1,000 / viewmedica 200 / doccheck-login 100 | 0 | 1 |
| attendance | 21 | 1,270 | attendance-manager 800 / hr-management-lite 200 / clock-in-portal 200 | 0 | 0 |
| yoga | 3 | 1,200 | momoyoga-integration 1,000 / yogo-booking 200 / mindbody-access-management 0 | 0 | 1 |
| automotive | 16 | 1,000 | motors-vin-decoder 400 / tyresaddict-woo-tyre-product-filter 200 / tyresaddict-woo-tyre-custom-metadata 200 | 0 | 0 |
| ticket | 28 | 590 | wats 200 / getyourguide-ticketing 60 / wc-support-system 60 | 0 | 0 |
| gym | 5 | 270 | pushpress-integration 100 / mz-mindbody-api 100 / exly-wp 30 | 0 | 0 |
| insurance | 16 | 240 | wp-insurance 100 / norton-shopping-guarantee 80 / quotepro-insurance-widget 30 | 0 | 0 |
| school | 20 | 180 | kenzap-timetable 60 / feesable-fee-calculator 40 / lm-certificate-publisher 10 | 0 | 0 |
| salon | 15 | 90 | simple-retail-menus 90 / faiyum-salon-booking-lite 0 / pikit-widget 0 | 0 | 0 |
| membership-site | 3 | 90 | productdyno 70 / groups-for-membermouse 20 / membership-site 0 | 0 | 0 |
| dental | 6 | 90 | optio-dentistry 70 / dental-focus 10 / dental-education-videos 10 | 0 | 0 |
| golf | 10 | 60 | golf-handicap-slope 10 / smartgolfscorecard 10 / golf-scores 10 | 0 | 0 |
| veterinary | 1 | 0 | kennelflow-vet 0 | 0 | 0 |
| backup-restore | 1 | 0 | webcloner 0 | 0 | 0 |

### 2-B. 기회 후보 플러그인 (설치수는 큰데 관리가 소홀한 것)
컬럼: 슬러그 | 활성설치수 | 평점(리뷰수) | 최종업데이트(경과일) | tested up to | 지원스레드/미해결 | 태그

### A. 설치수 크고 오래 방치 (installs>=10k, 1년+ 미업데이트)
| woocommerce-legacy-rest-api | 400,000 | 3.0 (29) | 2025-01-23 (554일) | False | 1/1 미해결 | rest-api,woocommerce |
| amp | 400,000 | 7.6 (367) | 2025-04-10 (477일) | 6.8.6 | 3/2 미해결 | performance |
| template-kit-import | 400,000 | 6.8 (16) | 2024-08-01 (729일) | 6.4.8 | 0/0 미해결 | elementor |
| limit-login-attempts | 300,000 | 9.2 (202) | 2023-04-04 (1214일) | 6.2.9 | 0/0 미해결 | security |
| wp-sitemap-page | 200,000 | 9.6 (205) | 2025-04-15 (472일) | 6.8.6 | 0/0 미해결 | sitemap |
| layout-grid | 200,000 | 9.4 (13) | 2023-07-11 (1116일) | 6.2.9 | 0/0 미해결 | block |
| wps-limit-login | 100,000 | 9.8 (83) | 2025-06-24 (402일) | 6.8.6 | 1/1 미해결 | security |
| yet-another-related-posts-plugin | 100,000 | 9.6 (1161) | 2024-11-11 (627일) | 6.7.5 | 2/2 미해결 | seo |
| luckywp-table-of-contents | 100,000 | 9.8 (885) | 2025-04-16 (471일) | 6.7.5 | 1/1 미해결 | seo |
| local-google-fonts | 100,000 | 9.2 (83) | 2025-05-01 (456일) | 6.8.6 | 1/1 미해결 | gdpr |
| bbpress | 100,000 | 7.8 (342) | 2025-07-02 (394일) | 6.9.5 | 0/0 미해결 | support |
| search-and-replace | 100,000 | 8.6 (283) | 2024-08-26 (704일) | 6.5.8 | 1/1 미해결 | import |
| backupwordpress | 90,000 | 9.4 (1373) | 2024-04-24 (828일) | 6.5.8 | 1/1 미해결 | backup |
| yikes-inc-easy-custom-woocommerce-product-tabs | 80,000 | 8.8 (163) | 2025-04-12 (475일) | 6.7.5 | 0/0 미해결 | woocommerce |
| disable-json-api | 80,000 | 9.6 (38) | 2023-09-14 (1051일) | 6.3.8 | 0/0 미해결 | api,rest-api |
| woocommerce-extra-checkout-fields-for-brazil | 70,000 | 9.6 (515) | 2024-02-17 (895일) | 6.4.8 | 0/0 미해결 | woocommerce |
| async-javascript | 70,000 | 9.4 (102) | 2023-06-22 (1135일) | 6.2.9 | 0/0 미해결 | performance |
| wp-show-posts | 70,000 | 9.4 (80) | 2024-04-16 (836일) | 6.1.10 | 1/1 미해결 | gallery,portfolio |
| facebook-messenger-customer-chat | 70,000 | 7.0 (302) | 2022-07-05 (1487일) | 5.9.13 | 0/0 미해결 | chat |
| wp-fail2ban | 60,000 | 8.4 (71) | 2025-04-29 (458일) | 6.8.6 | 1/1 미해결 | security |
| a2-optimized-wp | 60,000 | 6.2 (43) | 2025-02-10 (536일) | 6.7.5 | 0/0 미해결 | cache |
| simple-sitemap | 60,000 | 7.8 (72) | 2025-05-20 (437일) | 6.8.6 | 0/0 미해결 | sitemap |
| add-from-server | 60,000 | 9.2 (239) | 2020-12-11 (2058일) | 5.5.18 | 0/0 미해결 | import |
| dynamicconditions | 60,000 | 9.6 (114) | 2025-02-11 (535일) | 6.7.5 | 2/2 미해결 | elementor |
| contact-form-7-add-confirm | 50,000 | 10.0 (4) | 2018-02-27 (3076일) | 4.9.29 | 1/1 미해결 | contact-form |
| zapier | 50,000 | 4.4 (72) | 2025-07-24 (372일) | 6.5.8 | 0/0 미해결 | automation |
| sydney-toolbox | 50,000 | 4.6 (15) | 2024-12-17 (591일) | 6.7.5 | 0/0 미해결 | custom-fields |
| underconstruction | 40,000 | 9.0 (111) | 2024-03-08 (875일) | 6.4.8 | 0/0 미해결 | construction,security |
| wp-robots-txt | 40,000 | 10.0 (21) | 2025-06-29 (397일) | 6.8.6 | 0/0 미해결 | seo |
| schema | 40,000 | 8.6 (221) | 2025-06-14 (412일) | 6.8.6 | 0/0 미해결 | schema |
| portfolio-post-type | 40,000 | 9.4 (14) | 2020-08-29 (2162일) | 5.5.18 | 0/0 미해결 | portfolio |
| structured-content | 40,000 | 9.2 (25) | 2025-07-26 (370일) | 6.8.6 | 2/2 미해결 | recipe |
| adapta-rgpd | 40,000 | 9.6 (105) | 2025-06-17 (409일) | 6.8.6 | 0/0 미해결 | legal |
| woo-preview-emails | 30,000 | 9.8 (84) | 2025-04-21 (466일) | 6.8.0 | 0/0 미해결 | woocommerce |
| pirate-forms | 30,000 | 9.4 (223) | 2025-01-20 (557일) | 6.7.5 | 0/0 미해결 | contact-form,forms |
| lightweight-social-icons | 30,000 | 9.4 (63) | 2020-03-18 (2326일) | 5.4.19 | 0/0 미해결 | social-media |
| social-media-widget | 30,000 | 7.8 (84) | 2024-06-10 (781일) | 6.4.8 | 0/0 미해결 | social-media |
| selfhost-google-fonts | 30,000 | 9.6 (40) | 2018-06-15 (2968일) | 4.9.29 | 0/0 미해결 | gdpr |
| display-php-version | 30,000 | 9.8 (35) | 2023-05-16 (1172일) | 6.2.9 | 0/0 미해결 | support |
| export-media-library | 30,000 | 9.8 (48) | 2023-04-05 (1213일) | 6.2.9 | 0/0 미해결 | export |
| acf-quickedit-fields | 30,000 | 9.0 (43) | 2025-01-11 (566일) | 6.7.5 | 2/2 미해결 | acf |
| elementor-beta | 30,000 | 10.0 (3) | 2025-03-04 (514일) | 6.7.5 | 0/0 미해결 | elementor |
| dethemekit-for-elementor | 30,000 | 7.4 (9) | 2025-03-13 (505일) | 6.7.5 | 0/0 미해결 | elementor |
| jetsticky-for-elementor | 30,000 | 7.4 (18) | 2023-08-24 (1072일) | 6.3.8 | 0/0 미해결 | elementor |
| snazzy-maps | 30,000 | 8.4 (15) | 2025-05-07 (450일) | 6.8.6 | 0/0 미해결 | maps |
| woocommerce-correios | 20,000 | 9.8 (868) | 2025-01-25 (552일) | 6.7.5 | 0/0 미해결 | shipping,woocommerce |
| wps-cleaner | 20,000 | 8.6 (99) | 2025-06-24 (402일) | 6.8.6 | 0/0 미해결 | security |
| cookies-for-comments | 20,000 | 9.8 (18) | 2019-06-04 (2614일) | 5.2.24 | 0/0 미해결 | spam |
| google-pagespeed-insights | 20,000 | 9.6 (28) | 2024-07-07 (754일) | 6.5.8 | 1/0 미해결 | performance,seo |
| aurora-heatmap | 20,000 | 9.4 (7) | 2025-04-14 (473일) | 6.8.0 | 0/0 미해결 | analytics |
| spiderblocker | 20,000 | 8.0 (5) | 2024-05-07 (815일) | 6.5.8 | 0/0 미해결 | block,seo |
| seo-image | 20,000 | 6.0 (59) | 2017-11-28 (3167일) | 4.1.42 | 0/0 미해결 | seo |
| visual-form-builder | 20,000 | 8.2 (318) | 2022-05-27 (1526일) | 6.0.12 | 0/0 미해결 | contact-form,forms |
| gravity-forms-pdf-extended | 20,000 | 9.8 (318) | 2025-07-23 (373일) | 6.8.6 | 1/0 미해결 | contact-form,pdf |
| crisp | 20,000 | 9.2 (73) | 2025-04-14 (473일) | 6.8.6 | 0/0 미해결 | livechat |
| accessible-poetry | 20,000 | 9.0 (47) | 2024-10-03 (666일) | 6.6.5 | 0/0 미해결 | accessibility |
| rara-one-click-demo-import | 20,000 | 5.4 (7) | 2024-11-21 (617일) | 6.7.5 | 0/0 미해결 | import |
| transients-manager | 20,000 | 10.0 (38) | 2024-10-18 (651일) | 6.6.5 | 0/0 미해결 | cron |
| block-options | 20,000 | 9.2 (175) | 2024-05-28 (794일) | 6.5.8 | 0/0 미해결 | gutenberg |
| jet-style-manager | 20,000 | 5.2 (9) | 2024-08-20 (710일) | 6.6.5 | 0/0 미해결 | gutenberg |
| twenty20 | 20,000 | 8.0 (55) | 2025-03-02 (516일) | 6.7.5 | 0/0 미해결 | elementor |
| wp-html-mail | 20,000 | 9.6 (87) | 2025-03-04 (514일) | 6.7.5 | 1/0 미해결 | elementor |
| material-design-icons-for-elementor | 20,000 | 10.0 (5) | 2024-03-20 (863일) | 6.5.8 | 0/0 미해결 | elementor |
| nd-shortcodes | 20,000 | 6.6 (13) | 2025-03-18 (500일) | 6.7.5 | 0/0 미해결 | elementor |
| anwp-post-grid-for-elementor | 20,000 | 9.8 (84) | 2025-01-09 (568일) | 6.7.5 | 0/0 미해결 | elementor |
| um-recaptcha | 20,000 | 7.4 (11) | 2024-11-20 (618일) | 6.7.5 | 0/0 미해결 | membership |
| disable-dashboard-for-woocommerce | 10,000 | 9.6 (100) | 2025-02-05 (541일) | 6.7.5 | 1/1 미해결 | woocommerce |
| shapely-companion | 10,000 | 4.0 (2) | 2025-04-30 (457일) | 6.8.6 | 0/0 미해결 | woocommerce |
| omnibus | 10,000 | 8.4 (50) | 2025-07-21 (375일) | 6.8.6 | 1/1 미해결 | woocommerce |
| afterpay-gateway-for-woocommerce | 10,000 | 7.2 (45) | 2025-03-17 (501일) | 6.7.5 | 2/0 미해결 | woocommerce |
| mas-woocommerce-brands | 10,000 | 0.0 (0) | 2024-12-04 (604일) | 6.4.8 | 0/0 미해결 | woocommerce |
| woocommerce-pagseguro | 10,000 | 9.8 (913) | 2020-08-10 (2181일) | 5.5.18 | 0/0 미해결 | payment,woocommerce |
| wc-password-strength-settings | 10,000 | 9.0 (24) | 2023-10-11 (1024일) | 6.3.8 | 0/0 미해결 | security,woocommerce |
| search-by-sku-for-woocommerce | 10,000 | 9.2 (85) | 2021-07-16 (1841일) | 5.7.15 | 0/0 미해결 | woocommerce |
| woocommerce-pdf-invoices | 10,000 | 9.4 (469) | 2025-02-08 (538일) | 6.7.5 | 0/0 미해결 | woocommerce |
| woocommerce-colors | 10,000 | 6.4 (31) | 2020-08-27 (2164일) | 5.5.18 | 0/0 미해결 | woocommerce |
| woocommerce-grid-list-toggle | 10,000 | 7.6 (31) | 2018-05-11 (3003일) | 4.9.29 | 0/0 미해결 | woocommerce |
| lockdown-wp-admin | 10,000 | 7.8 (54) | 2017-11-28 (3167일) | 4.3.34 | 0/0 미해결 | security |
| milesweb-tools | 10,000 | 0.0 (0) | 2025-07-25 (371일) | 6.8.6 | 0/0 미해결 | security |
| auth0 | 10,000 | 6.2 (18) | 2024-07-12 (749일) | 6.5.8 | 0/0 미해결 | security |
| forget-spam-comment | 10,000 | 10.0 (46) | 2025-06-07 (419일) | 6.8.6 | 0/0 미해결 | firewall,gdpr,security |
| delete-pending-comments | 10,000 | 9.4 (94) | 2024-01-28 (915일) | 6.4.8 | 0/0 미해결 | spam |
| flush-opcache | 10,000 | 9.6 (20) | 2025-02-27 (519일) | 6.7.5 | 0/0 미해결 | cache,multisite |
| use-google-libraries | 10,000 | 8.8 (47) | 2017-11-28 (3167일) | 4.7.33 | 0/0 미해결 | performance |
| sumome | 10,000 | 8.4 (519) | 2025-06-05 (421일) | 6.8.6 | 0/0 미해결 | analytics |
| contact-form-7-extras | 10,000 | 10.0 (13) | 2025-01-20 (557일) | 6.7.5 | 0/0 미해결 | analytics |
| yandex-metrika | 10,000 | 9.0 (15) | 2017-11-28 (3167일) | 4.6.30 | 0/0 미해결 | analytics |
| seo-ultimate | 10,000 | 7.6 (98) | 2016-11-03 (3557일) | 4.6.30 | 0/0 미해결 | seo |
| remove-yoast-seo-comments | 10,000 | 7.6 (16) | 2018-09-25 (2866일) | 4.9.29 | 0/0 미해결 | seo |
| table-of-contents-block | 10,000 | 8.6 (7) | 2024-07-29 (732일) | 6.6.5 | 0/0 미해결 | gutenberg,seo |
| seo-optimized-images | 10,000 | 8.0 (27) | 2024-07-18 (743일) | 6.6.5 | 0/0 미해결 | seo |
| bulk-post-update-date | 10,000 | 9.4 (18) | 2024-08-02 (728일) | 6.3.8 | 0/0 미해결 | seo |
| link-juice-keeper | 10,000 | 9.4 (15) | 2025-06-29 (397일) | 6.8.6 | 0/0 미해결 | seo |
| robots-txt-editor | 10,000 | 9.0 (8) | 2021-01-16 (2022일) | 5.6.17 | 0/0 미해결 | seo |
| events-tracker-for-elementor | 10,000 | 9.0 (48) | 2025-04-18 (469일) | 6.8.6 | 0/0 미해결 | elementor,seo |
| wp-realtime-sitemap | 10,000 | 9.2 (25) | 2017-11-28 (3167일) | 4.8.28 | 0/0 미해결 | seo,sitemap |
| nofollow-for-external-link | 10,000 | 7.6 (36) | 2024-04-28 (824일) | 6.5.8 | 0/0 미해결 | seo |
| cf7-widget-elementor | 10,000 | 9.8 (103) | 2024-07-24 (737일) | 6.6.5 | 0/0 미해결 | contact-form,elementor |
| contact-form-7-success-page-redirects | 10,000 | 8.4 (27) | 2017-11-28 (3167일) | 4.2.39 | 0/0 미해결 | contact-form |
| slider-wd | 10,000 | 9.0 (290) | 2024-12-26 (582일) | 5.8.13 | 0/0 미해결 | slider |
| crelly-slider | 10,000 | 9.8 (112) | 2025-01-02 (575일) | 6.7.5 | 0/0 미해결 | slider |
| wp-socializer | 10,000 | 9.0 (128) | 2025-01-11 (566일) | 6.7.5 | 0/0 미해결 | social-media |
| meks-easy-instagram-widget | 10,000 | 7.6 (12) | 2023-09-11 (1054일) | 6.3.8 | 0/0 미해결 | instagram |
| youtube-embed | 10,000 | 8.4 (24) | 2025-04-18 (469일) | 6.8.6 | 0/0 미해결 | youtube |
| zopim-live-chat | 10,000 | 8.0 (27) | 2020-08-20 (2171일) | 5.5.18 | 0/0 미해결 | chat |
| wp-accessibility-helper | 10,000 | 9.4 (57) | 2025-05-29 (428일) | 6.8.6 | 2/2 미해결 | accessibility |
| theme-translation-for-polylang | 10,000 | 9.4 (35) | 2025-03-15 (503일) | 6.6.5 | 0/0 미해결 | translation |
| show-hidecollapse-expand | 10,000 | 9.2 (20) | 2023-03-19 (1230일) | 6.1.10 | 0/0 미해결 | faq |
| meks-easy-ads-widget | 10,000 | 8.2 (14) | 2024-07-25 (736일) | 6.6.5 | 0/0 미해결 | affiliate |
| meks-themeforest-smart-widget | 10,000 | 10.0 (1) | 2024-07-23 (738일) | 6.6.5 | 0/0 미해결 | affiliate,marketplace |
| subscribe-to-comments | 10,000 | 7.8 (14) | 2024-10-29 (640일) | 4.3.34 | 0/0 미해결 | subscription |
| thrive-automator | 10,000 | 10.0 (5) | 2025-04-04 (483일) | 6.7.5 | 0/0 미해결 | automation |
| acf-theme-code | 10,000 | 10.0 (42) | 2023-11-28 (976일) | 6.4.8 | 0/0 미해결 | acf,automation |
| rest-api | 10,000 | 8.4 (34) | 2017-11-28 (3167일) | 4.7.33 | 0/0 미해결 | api,rest-api |
| tutormate | 10,000 | 10.0 (1) | 2025-05-09 (448일) | 6.7.5 | 0/0 미해결 | import |
| tumblr-importer | 10,000 | 8.0 (48) | 2025-01-06 (571일) | 6.7.5 | 0/0 미해결 | import |
| wps-menu-exporter | 10,000 | 7.4 (44) | 2025-06-24 (402일) | 6.8.6 | 0/0 미해결 | export |
| pdfjs-viewer-for-elementor | 10,000 | 10.0 (3) | 2024-01-24 (919일) | 6.4.8 | 0/0 미해결 | elementor,pdf |
| kt-tinymce-color-grid | 10,000 | 9.8 (57) | 2023-08-16 (1080일) | 5.3.21 | 0/0 미해결 | gutenberg |
| accordion-blocks | 10,000 | 10.0 (36) | 2022-02-07 (1635일) | 5.9.13 | 0/0 미해결 | block,gutenberg |
| block-builder | 10,000 | 9.6 (17) | 2024-11-26 (612일) | 6.7.5 | 1/1 미해결 | block,elementor,gutenberg |
| yet-another-stars-rating | 10,000 | 9.4 (323) | 2025-04-10 (477일) | 6.8.6 | 0/0 미해결 | block |
| granular-controls-for-elementor | 10,000 | 8.4 (25) | 2018-03-29 (3046일) | 4.9.29 | 0/0 미해결 | elementor |
| custom-icons-for-elementor | 10,000 | 9.0 (33) | 2024-10-28 (641일) | 6.6.5 | 0/0 미해결 | elementor |
| nd-elements | 10,000 | 0.0 (0) | 2024-12-04 (604일) | 6.7.5 | 0/0 미해결 | elementor |
| wp-blog-post-layouts | 10,000 | 9.4 (83) | 2025-04-21 (466일) | 6.8.6 | 0/0 미해결 | elementor |
| lenix-elementor-leads-addon | 10,000 | 8.8 (25) | 2025-06-12 (414일) | 6.8.6 | 0/0 미해결 | crm |

count=127

### B. 설치수 크고 저평점 (installs>=10k, rating<=70, num_ratings>=15)
| hostinger | 3,000,000 | 7.0 (39) | 2026-07-29 (2일) | 7.0.2 | 2/1 미해결 | security |
| image-optimization | 1,000,000 | 3.4 (77) | 2026-07-07 (24일) | 7.0.2 | 2/2 미해결 | performance |
| sg-ai-studio | 1,000,000 | 2.8 (80) | 2026-07-29 (2일) | 7.0.2 | 1/1 미해결 | ai |
| woocommerce-payments | 900,000 | 6.6 (162) | 2026-06-24 (37일) | 7.0.2 | 10/0 미해결 | payment |
| google-listings-and-ads | 800,000 | 5.4 (266) | 2026-07-23 (8일) | 7.0.2 | 35/10 미해결 | woocommerce |
| woocommerce-paypal-payments | 800,000 | 5.6 (571) | 2026-07-07 (24일) | 7.0.2 | 60/32 미해결 | paypal,woocommerce |
| woocommerce-gateway-stripe | 700,000 | 6.2 (235) | 2026-07-15 (16일) | 7.0.2 | 62/10 미해결 | stripe,woocommerce |
| woocommerce-services | 500,000 | 4.0 (105) | 2026-07-27 (4일) | 7.0.2 | 2/1 미해결 | payment,tax,woocommerce |
| pojo-accessibility | 500,000 | 5.8 (161) | 2026-07-07 (24일) | 7.0.2 | 3/1 미해결 | accessibility |
| woocommerce-legacy-rest-api | 400,000 | 3.0 (29) | 2025-01-23 (554일) | False | 1/1 미해결 | rest-api,woocommerce |
| template-kit-import | 400,000 | 6.8 (16) | 2024-08-01 (729일) | 6.4.8 | 0/0 미해결 | elementor |
| pinterest-for-woocommerce | 300,000 | 4.6 (68) | 2026-06-01 (60일) | 7.0.2 | 2/0 미해결 | woocommerce |
| google-analytics-dashboard-for-wp | 300,000 | 5.0 (1547) | 2026-07-29 (2일) | 7.0.0 | 1/1 미해결 | analytics |
| cloudflare | 200,000 | 7.0 (180) | 2026-07-13 (18일) | 7.0.2 | 3/2 미해결 | seo |
| woocommerce-google-analytics-integration | 100,000 | 5.6 (119) | 2026-06-25 (36일) | 7.0.2 | 2/0 미해결 | woocommerce |
| klaviyo | 100,000 | 5.6 (24) | 2026-05-29 (63일) | 7.0.2 | 1/1 미해결 | analytics,woocommerce |
| mollie-payments-for-woocommerce | 100,000 | 7.0 (70) | 2026-07-20 (11일) | 7.0.2 | 11/8 미해결 | woocommerce |
| woo-razorpay | 100,000 | 5.0 (23) | 2026-07-15 (16일) | 6.9.5 | 2/2 미해결 | woocommerce |
| webp-uploads | 100,000 | 6.8 (25) | 2026-07-03 (28일) | 7.0.2 | 3/0 미해결 | performance |
| indexnow | 100,000 | 6.4 (47) | 2026-06-26 (35일) | 7.0.2 | 1/1 미해결 | seo |
| official-mailerlite-sign-up-forms | 100,000 | 6.0 (40) | 2026-06-26 (35일) | 6.8.6 | 1/1 미해결 | newsletter |
| wp-user-avatar | 100,000 | 6.2 (936) | 2026-07-07 (24일) | 7.0.2 | 2/1 미해결 | membership |
| woocommerce-square | 80,000 | 4.2 (121) | 2026-07-22 (9일) | 7.0.2 | 6/1 미해결 | woocommerce |
| integromat-connector | 80,000 | 5.4 (25) | 2026-02-09 (172일) | 6.9.5 | 0/0 미해결 | api,rest-api |
| woocommerce-shipping | 70,000 | 4.2 (17) | 2026-07-27 (4일) | 7.0.2 | 6/0 미해결 | shipping,woocommerce |
| facebook-messenger-customer-chat | 70,000 | 7.0 (302) | 2022-07-05 (1487일) | 5.9.13 | 0/0 미해결 | chat |
| a2-optimized-wp | 60,000 | 6.2 (43) | 2025-02-10 (536일) | 6.7.5 | 0/0 미해결 | cache |
| mailchimp | 60,000 | 5.2 (77) | 2026-06-03 (58일) | 7.0.2 | 1/1 미해결 | newsletter |
| printful-shipping-for-woocommerce | 50,000 | 5.2 (96) | 2026-01-14 (198일) | 6.9.5 | 0/0 미해결 | shipping,woocommerce |
| kliken-marketing-for-google | 50,000 | 5.4 (29) | 2026-05-20 (72일) | 7.0.2 | 0/0 미해결 | analytics |
| zapier | 50,000 | 4.4 (72) | 2025-07-24 (372일) | 6.5.8 | 0/0 미해결 | automation |
| sydney-toolbox | 50,000 | 4.6 (15) | 2024-12-17 (591일) | 6.7.5 | 0/0 미해결 | custom-fields |
| rometheme-for-elementor | 50,000 | 5.4 (16) | 2026-07-08 (23일) | 7.0.0 | 0/0 미해결 | elementor |
| bing-webmaster-tools | 40,000 | 6.6 (21) | 2026-05-21 (71일) | 7.0.2 | 0/0 미해결 | seo |
| woo-mailerlite | 30,000 | 5.6 (64) | 2026-07-29 (2일) | 6.8.6 | 1/1 미해결 | automation,woocommerce |
| woocommerce-sendinblue-newsletter-subscription | 30,000 | 6.4 (49) | 2026-06-17 (44일) | 6.9.5 | 1/0 미해결 | newsletter,woocommerce |
| klarna-payments-for-woocommerce | 30,000 | 4.6 (20) | 2026-06-22 (39일) | 7.0.2 | 1/1 미해결 | woocommerce |
| trustpilot-reviews | 30,000 | 3.6 (72) | 2026-05-20 (72일) | 6.2.9 | 1/1 미해결 | review |
| woocommerce-conversion-tracking | 20,000 | 6.0 (24) | 2026-02-05 (176일) | 6.8.6 | 1/1 미해결 | woocommerce |
| seo-image | 20,000 | 6.0 (59) | 2017-11-28 (3167일) | 4.1.42 | 0/0 미해결 | seo |
| embed-form | 20,000 | 6.4 (29) | 2025-11-21 (252일) | 6.8.6 | 1/1 미해결 | forms |
| social-networks-auto-poster-facebook-twitter-g | 20,000 | 6.6 (617) | 2026-02-26 (155일) | 6.9.5 | 0/0 미해결 | social-media |
| constant-contact-forms | 20,000 | 5.4 (102) | 2026-07-06 (25일) | 7.0.2 | 26/16 미해결 | newsletter |
| woocommerce-gateway-amazon-payments-advanced | 10,000 | 5.0 (27) | 2026-07-22 (9일) | 7.0.2 | 1/0 미해결 | woocommerce |
| printify-for-woocommerce | 10,000 | 5.6 (37) | 2026-05-27 (65일) | 7.0.2 | 0/0 미해결 | print-on-demand,woocommerce |
| yith-woocommerce-badges-management | 10,000 | 5.8 (93) | 2026-07-30 (1일) | 7.0.2 | 1/1 미해결 | woocommerce |
| custom-order-statuses-woocommerce | 10,000 | 6.6 (32) | 2026-07-28 (3일) | 7.0.2 | 2/2 미해결 | woocommerce |
| woocommerce-for-japan | 10,000 | 6.6 (21) | 2026-07-08 (23일) | 7.0.2 | 3/1 미해결 | woocommerce |
| klarna-checkout-for-woocommerce | 10,000 | 7.0 (15) | 2026-06-29 (32일) | 7.0.2 | 1/1 미해결 | woocommerce |
| sumup-payment-gateway-for-woocommerce | 10,000 | 4.4 (40) | 2026-07-06 (25일) | 7.0.2 | 8/8 미해결 | woocommerce |
| woocommerce-colors | 10,000 | 6.4 (31) | 2020-08-27 (2164일) | 5.5.18 | 0/0 미해결 | woocommerce |
| woocommerce-gateway-paypal-powered-by-braintree | 10,000 | 5.2 (50) | 2026-06-15 (46일) | 7.0.2 | 1/1 미해결 | paypal,woocommerce |
| auth0 | 10,000 | 6.2 (18) | 2024-07-12 (749일) | 6.5.8 | 0/0 미해결 | security |
| bunnycdn | 10,000 | 5.8 (21) | 2026-06-25 (36일) | 7.0.2 | 4/4 미해결 | performance |
| sharethis-share-buttons | 10,000 | 7.0 (26) | 2026-05-21 (71일) | 7.0.2 | 1/1 미해결 | social-media |
| iyzico-woocommerce | 10,000 | 3.4 (19) | 2025-12-23 (220일) | 6.9.5 | 0/0 미해결 | payment |
| subscribe2 | 10,000 | 7.0 (116) | 2026-07-27 (4일) | 6.9.5 | 2/2 미해결 | subscription |
| mailjet-for-wordpress | 10,000 | 6.4 (45) | 2026-05-21 (71일) | 6.8.6 | 0/0 미해결 | newsletter |
| optima-express | 10,000 | 6.4 (45) | 2026-06-10 (51일) | 7.0.2 | 1/1 미해결 | real-estate |

count=59

### C. 설치수 크고 지원 미해결 많음 (installs>=20k, 미해결>=10)
| events-manager | 70,000 | 8.4 (547) | 2026-07-06 (25일) | 7.0.2 | 53/35 미해결 | block,calendar |
| woocommerce-paypal-payments | 800,000 | 5.6 (571) | 2026-07-07 (24일) | 7.0.2 | 60/32 미해결 | paypal,woocommerce |
| wordfence | 5,000,000 | 9.4 (4964) | 2026-05-13 (79일) | 7.0.2 | 139/32 미해결 | firewall,security |
| contact-form-7 | 10,000,000 | 8.0 (2175) | 2026-05-15 (77일) | 7.0.2 | 47/30 미해결 | contact-form |
| tutor | 100,000 | 8.8 (584) | 2026-07-24 (7일) | 7.0.2 | 43/30 미해결 | course,education,elearning,lms |
| litespeed-cache | 7,000,000 | 9.6 (2761) | 2026-04-01 (121일) | 6.9.5 | 74/28 미해결 | performance,seo |
| complianz-gdpr | 1,000,000 | 9.4 (1645) | 2026-07-24 (7일) | 7.0.2 | 43/20 미해결 | cookie,gdpr |
| woo-stripe-payment | 100,000 | 9.6 (298) | 2026-07-17 (14일) | 7.0.2 | 45/17 미해결 | stripe |
| constant-contact-forms | 20,000 | 5.4 (102) | 2026-07-06 (25일) | 7.0.2 | 26/16 미해결 | newsletter |
| nextgen-gallery | 300,000 | 8.6 (4338) | 2026-06-30 (31일) | 7.0.2 | 26/12 미해결 | gallery |
| better-wp-security | 700,000 | 9.2 (3988) | 2026-07-27 (4일) | 7.0.2 | 19/11 미해결 | security |
| google-site-kit | 5,000,000 | 8.4 (1005) | 2026-07-27 (4일) | 7.0.2 | 39/11 미해결 | analytics |
| forminator | 600,000 | 9.6 (2105) | 2026-07-27 (4일) | 7.0.2 | 65/11 미해결 | contact-form,forms |
| polylang | 800,000 | 9.4 (2971) | 2026-07-20 (11일) | 7.0.2 | 15/11 미해결 | multilingual,translation |
| elementor | 10,000,000 | 9.0 (7287) | 2026-07-28 (3일) | 7.0.2 | 47/11 미해결 | elementor |
| mailpoet | 500,000 | 8.8 (1425) | 2026-07-28 (3일) | 7.0.2 | 80/11 미해결 | newsletter |
| woocommerce-delivery-notes | 30,000 | 8.8 (137) | 2026-06-29 (32일) | 7.0.0 | 21/11 미해결 | invoice |
| google-listings-and-ads | 800,000 | 5.4 (266) | 2026-07-23 (8일) | 7.0.2 | 35/10 미해결 | woocommerce |
| woocommerce-gateway-stripe | 700,000 | 6.2 (235) | 2026-07-15 (16일) | 7.0.2 | 62/10 미해결 | stripe,woocommerce |
| limit-login-attempts-reloaded | 1,000,000 | 9.8 (1471) | 2026-07-08 (23일) | 7.0.2 | 13/10 미해결 | firewall,security |

count=20

total unique plugins=12717

### 2-C. WordPress 데이터에서 읽히는 패턴 (해석 — 판단 근거는 위 표)

**(1) "1차 벤더 공식 플러그인인데 평점이 바닥"이 가장 선명한 신호**
설치수 상위권인데 평점이 4~6점대인 것들이 거의 전부 **WooCommerce/Google/결제사 공식 플러그인**이다:

| 플러그인 | 설치수 | 평점 | 성격 |
|---|---|---|---|
| woocommerce-services | 500,000 | **4.0** | Woo 공식 배송/세금 |
| image-optimization | 1,000,000 | **3.4** | 이미지 최적화 |
| pinterest-for-woocommerce | 300,000 | **4.6** | Woo 공식 Pinterest 연동 |
| google-listings-and-ads | 800,000 | **5.4** | Woo 공식 Google 광고 (미해결 지원스레드 10건) |
| woo-razorpay | 100,000 | **5.0** | 인도 결제 게이트웨이 |
| google-analytics-dashboard-for-wp | 300,000 | **5.0** (리뷰 1,547건) | GA 연동 |
| woocommerce-gateway-stripe | 700,000 | **6.2** | Woo 공식 Stripe (미해결 10건) |
| woocommerce-paypal-payments | 800,000 | **5.6** | Woo 공식 PayPal (미해결 **32건**) |
| woocommerce-payments | 900,000 | **6.6** | Woo 공식 결제 |

→ **수십만~백만 사용자가 이미 그 기능에 돈을 쓰고 있는데(=결제·광고·배송, 매출 직결),
공식 제공자가 만든 도구를 사용자들이 낮게 평가**하고 있다. 오디언스 크기와 불만이 동시에 확인되는 구간.
(단, "공룡이 이미 점유 중"이라는 뜻이기도 하므로 킬존 판별이 별도로 필요하다 — 이 문서 범위 밖)

**(2) 오래 방치된 대형 플러그인 = 유지보수 공백**
`installs>=10k` & `1년+ 미업데이트` 가 **127건**. 극단 사례:
- `contact-form-7-add-confirm` — 50,000 설치, **3,076일**(8년+) 미업데이트, tested 4.9
- `selfhost-google-fonts` — 30,000 설치, **2,968일** 미업데이트
- `portfolio-post-type` — 40,000 설치, **2,162일** 미업데이트
- `facebook-messenger-customer-chat` — 70,000 설치, 1,487일 미업데이트, 평점 7.0
- `limit-login-attempts` — 300,000 설치, **1,214일** 미업데이트 (보안 플러그인인데 3년 넘게 방치)
- `woocommerce-legacy-rest-api` — 400,000 설치, 평점 **3.0**, 554일 미업데이트, `tested` 값이 아예 없음

**(3) 니치 크기의 실제 분포 — "업종형"은 대부분 너무 작다**
설치수 합계 기준으로 상위는 전부 **횡단 기능**(backup 16.4M, gdpr 5.5M, migration 4.6M,
multilingual 3.9M, newsletter 3.6M, popup 2.7M)이다.
반면 **업종 특화**는 극단적으로 작다: veterinary 0, golf 60, dental 90, salon 90, school 180,
insurance 240, automotive 1,000, yoga 1,200, medical 1,490, genealogy 1,520, fitness 1,560.
→ WordPress 플러그인 시장에서 "특정 업종 전용"은 **오디언스가 실재하지 않는 수준**.
기회는 업종이 아니라 **횡단 기능 × 방치/저평점** 축에 있다는 것이 이 데이터의 결론.

**(4) 공급 밀도 대비 수요가 낮은 = 레드오션 후보 (역신호, 피해야 할 곳)**
`shipping` 591개 플러그인 / 508k 설치, `accessibility` 481개 / 969k, `popup` 427개 / 2.7M,
`calendar` 454개 / 978k → 플러그인 수는 많은데 설치수가 분산. 신규 진입 난이도 높음.
반대로 `legal` 은 26개 플러그인으로 398k 설치 (플러그인당 밀도 최고) — 공급이 얇은 구간.

**(5) AI 태그는 "붐비지만 얕다" — 설치수가 따라오지 않는 구간**
| 태그 | 플러그인 수 | 설치수 합계 | 2년+방치 |
|---|---|---|---|
| ai | 1,788 | 4,571,710 | **0** |
| chatgpt | 284 | 252,200 | **0** |
| openai | 296 | 197,230 | **0** |
| automation | 554 | 364,760 | 2 |

- `ai` 태그 설치수 상위는 `all-in-one-seo-pack`(3M) 처럼 **원래 SEO 플러그인이 ai 태그만 덧붙인 것**이라
  실제 AI 니치 규모는 `openai` 197k / `chatgpt` 252k 쪽이 더 정직한 값이다.
- 2년+ 방치가 **0건** = 전부 최근에 만들어진 신규 진입. **공급은 폭증했는데 수요(설치수)는 아직 얇다.**
- 즉 WordPress 안에서 "AI 플러그인"은 지금 **경쟁자만 많고 오디언스는 아직 안 모인** 구간.

**(6) 진짜 거대 니치는 페이지빌더/에디터 생태계**
`elementor` 1,102개 / **21.5M 설치**, `gutenberg` 1,153개 / **18.7M 설치**,
`custom-fields` 271개 / 3.6M, `acf` 324개 / 2.7M.
그리고 여기 방치 물량도 많다 — `block` 태그 **27건**, `gutenberg` **19건**, `acf` **17건**, `elementor` **15건**이
"1k+ 설치인데 2년+ 방치". 중간층(1k~50k)도 `block` 161개, `elementor` 169개로 가장 두껍다.
→ **오디언스 크기 · 방치 물량 · 중간층 두께가 동시에 가장 큰 구간은 에디터/페이지빌더 애드온 생태계다.**

### 2-D. 데이터 검증 (교차 확인)
위 표는 `action=query_plugins`(목록 API)로 모은 값이다. 값이 맞는지 **다른 엔드포인트**
`action=plugin_information`(개별 플러그인 API)로 3건을 교차 확인했다 — **전부 일치**:

| 슬러그 | 목록 API | 개별 API | 일치 |
|---|---|---|---|
| limit-login-attempts | 300,000 / 9.2 / 2023-04-04 | installs=300,000 rating=92 last_updated=2023-04-04 7:15pm GMT | ✅ |
| contact-form-7-add-confirm | 50,000 / 10.0 / 2018-02-27 | installs=50,000 rating=100 last_updated=2018-02-27 1:32am GMT | ✅ |
| woocommerce-services | 500,000 / 4.0 / 2026-07-27 | installs=500,000 rating=40 last_updated=2026-07-27 6:52am GMT | ✅ |


---

## 3. Discord (discord.me / top.gg / 대체 디렉토리)

### 🚨 discord.me 도 도메인이 통째로 다른 사이트로 바뀌었다 (frontpagemetrics 와 동일 패턴)

curl 검증 (2026-07-31, Chrome UA):
```
curl -A "<Chrome UA>" https://discord.me/servers  -> HTTP 200, 301KB
<title>## CONNECTING HEARTS! 디시인사이드입니다. ## </title>
```
- 페이지 내 "discord" 등장: **0회**
- 페이지 내 "dcinside" 등장: **2,735회**
- 본문이 디시인사이드 갤러리 링크 목록(`gall.dcinside.com/board/lists/?id=...`)
- `https://discord.me/` 는 HTTP 301 리다이렉트

### DNS 하이재킹 여부 확인 (오탐 배제)
"우리 환경의 DNS가 오염된 것 아니냐"를 배제하기 위해 로컬 resolver 와 Cloudflare DoH(1.1.1.1)를 대조:

| 도메인 | 로컬 resolver | Cloudflare DoH(1.1.1.1) | 일치 |
|---|---|---|---|
| frontpagemetrics.com | 2606:4700:3032::6815:224b (Cloudflare) | 104.21.34.75 / 172.67.156.28 (Cloudflare) | ✅ 일치 |
| discord.me | 2606:4700:20::681a:5b9 (Cloudflare) | 104.26.4.185 / 104.26.5.185 / 172.67.73.54 (Cloudflare) | ✅ 일치 |

→ **DNS 오염 아님.** 두 도메인 모두 정상적으로 Cloudflare 뒤의 진짜 origin 을 받아온 것이며,
그 origin 이 실제로 한국어 도박/포털 스팸 콘텐츠다. 즉 **도메인이 매각·재활용된 것**으로 판단.
(만료 도메인을 사서 한국어 도박·포털 SEO 스팸에 재활용하는 알려진 패턴과 일치)

### 그 외 Discord 디렉토리 접근 결과

| 사이트 | HTTP | 상세 |
|---|---|---|
| `top.gg/servers` | **403** | 봇 차단 (5,588B 차단 페이지) |
| `disboard.org/servers` | **403** | 봇 차단 (5,616B 차단 페이지) |
| `discadia.com/servers/` | 200 (실질 차단) | 800B JS 챌린지만 반환. `/.well-known/cosmic/aes.min.js` + `slowAES` 쿠키 챌린지 → curl 로 콘텐츠 수집 불가 |
| `discord.me/servers` | 200 (무의미) | 디시인사이드 콘텐츠 |

### ✅ 브라우저 MCP 로 재시도한 결과 — 403 이던 곳이 그냥 열렸다

curl 403 은 **사이트 차원 차단이 아니라 자동화 HTTP 클라이언트 차단**이었다.

| 사이트 | curl | browsermcp | 수집 결과 |
|---|---|---|---|
| disboard.org | 403 | **✅ 성공** | 서버 24개 + 태그별 서버 수 74종 |
| top.gg | 403 | **✅ 성공** | 최대 서버 10개 + 투표상위/트렌딩 13개 |
| discadia.com | JS 챌린지 | **⛔ 캡차(슬라이드 퍼즐)** | **0건 — 사용자 조치 대기** |
| discord.me | 도메인 변경 | — | 폐기 |

상세 수치는 `G3-reddit-sizes.md` 의 "보조: Discord 서버 규모" 절 참조.

**top.gg 최대 서버 (2026-07-31 실측)**: VALORANT 1.84M · Roblox(비공식) 1.68M · Socialize 1.34M ·
Dadscord 1.07M · Study Together 976K · Anime Soul 761K · ChillZone 732K

### ⛔ discadia.com 캡차 — 사용자 조치 필요 (스스로 풀지 않았음)
```
페이지 제목: "Verify to Join Home of The Orichalcos | Discadia"
화면 문구: "I'm not a robot" / "Slide to finish the puzzle"
          "Complete the verification below to continue"
```
슬라이드 퍼즐 캡차. **캡차 자가해결 금지 규칙에 따라 풀지 않았고 우회도 시도하지 않았다. 수집 0건.**
→ 필요하시면 그 탭에서 퍼즐을 직접 통과시켜 주시면, 이후 목록은 에이전트가 읽어올 수 있다.

### 📌 Discord 파트 핵심 결론 (한국 시장 제약과 직결)
- **disboard.org 한국어 인덱스 태그별 서버 수**: 친목 14K · 게임 10K · 수다 8K · 소통 5K · 발로란트 4K …
  반면 **직업/전문 카테고리는 극히 얇다 — 개발 181 · 디자인 201 · 커미션 172 · 작업 96 · 공부 199.**
- **top.gg 글로벌 상위권도 게임·애니·소셜·크립토 편중.** 회계·수의·부동산·요식업 같은
  **직업 세그먼트는 상위 목록에 전무.**
- → **Discord 는 "이미 결제하는 전문가 오디언스"의 밀집도가 Reddit 대비 현저히 낮다.**
  특히 한국어권에서는 더 심하다. 오디언스 발굴 채널로는 **Reddit·WordPress 대비 후순위**로 두는 것이 맞다.
- 단 하나의 예외 신호: **AI 계열은 규모는 작은데 투표수가 매우 높다**
  (Crow AI 3.37K 멤버에 투표 8K, UnoRouter 978 멤버에 투표 3.04K) — **규모 대비 참여 밀도가 높은 니치.**


---

## 4. 막힘·에러 로그 (전부 기록 — 조용한 스킵 없음)

| # | 대상 | 도구 | 결과 | 처리 |
|---|---|---|---|---|
| 1 | frontpagemetrics.com | curl (기본 UA) | HTTP 403 | UA 지정으로 재시도 |
| 2 | frontpagemetrics.com | curl (Chrome UA) | HTTP 200이나 **한국어 바카라 카지노 사이트** | 소스 폐기 확정 |
| 3 | frontpagemetrics.com `/top-growing-1-month`, `/top-subreddits`, `/growth` | curl | 404 | 서브레딧 앱 부재 확인 |
| 4 | www.reddit.com about.json | curl (Chrome UA / 스크립트 UA) | HTTP 403 | 브라우저 MCP 로 에스컬레이션 |
| 5 | old.reddit.com about.json | curl | HTTP 403 | 동상 |
| 6 | subredditstats.com | curl | HTTP 200이나 **사이트가 직접 "데이터 낡음/부정확" 경고** | 1차 증거 불인정 처리 |
| 7 | **www.reddit.com about.json** | **browsermcp** | **✅ HTTP 200, 정상 JSON** | **해결 — 이 경로로 수집** |
| 8 | top.gg/servers | curl (Chrome UA) | HTTP 403 (봇 차단) | **browsermcp 로 뚫림 ✅ 수집 완료** |
| 9 | disboard.org/servers | curl (Chrome UA) | HTTP 403 (봇 차단) | **browsermcp 로 뚫림 ✅ 수집 완료** |
| 10 | discadia.com/servers/ | curl: JS 챌린지 / browsermcp: **슬라이드 퍼즐 캡차** | 0건 | **자가해결 금지 준수, 사용자 조치 대기** |
| 11 | discord.me/servers | curl (Chrome UA) | HTTP 200이나 **디시인사이드 콘텐츠** | 소스 폐기 확정 |
| 12 | api.wordpress.org | curl / python urllib | ✅ HTTP 200, 차단 없음 | 130개 태그 정상 수집 |

**캡차는 discadia.com 단 1곳에서만 발생했고, 스스로 풀지 않고 중단·보고했다.**

### 이 조사에서 확인된 도구 카탈로그 변경사항 (스킬 갱신 필요)
1. **`frontpagemetrics.com` 삭제** — 도메인이 도박 사이트로 재활용됨. 더 이상 서브레딧 소스가 아니다.
   기존 지시("WebFetch로 열면 도박 사이트가 뜨니 curl 을 써라")는 **이제 틀렸다.**
   curl 로도 도박 사이트가 뜬다. DNS 대조로 오염이 아님도 확인했다.
2. **`discord.me` 삭제** — 도메인이 디시인사이드 콘텐츠로 바뀜.
3. **Reddit 규모 정본 = `reddit.com/r/<X>/about.json` + 브라우저 MCP** 로 교체.
4. **`api.wordpress.org` 는 무제한급으로 안정적** — 니치 규모 조사의 주력으로 승격할 만하다.

---

## 5. 서브레딧 수집 결과 요약 (상세는 `G3-reddit-sizes.md`)

browsermcp + `reddit.com/r/<X>/about.json` 및 `reddit.com/subreddits/search.json` 경로로 수집.

- **주제어 50개 전량 완료**, 수집 서브레딧 **1,229개** (직군·업종·취미·전문분야 횡단)
- 조회 시각 2026-07-31. 전 구간 **Reddit 공식 응답 = 1차 소스**. 차단·캡차 없음.

### 규모 분포 (1,229개)
| 구간 | 개수 |
|---|---:|
| 1,000,000+ | 232 |
| 100,000 ~ 1,000,000 | 352 |
| 10,000 ~ 100,000 | 267 |
| 1,000 ~ 10,000 | 150 |
| 1,000 미만 | 228 |

**중간 규모(1,000~200,000명) = 547개.** 지시하신 "성장 중이거나 중간 규모" 후보군의 실체가 이 구간이다.

### ⚠️ 이 데이터를 쓸 때의 주의 (중요)
Reddit 검색 엔드포인트는 **주제어와 무관한 초대형 종합 서브레딧을 상단에 섞어서 반환**한다.
실제로 `tabletop rpg`, `wedding planning`, `restaurant owner`, `small business` 4개 주제어의
"최대 서브레딧"이 전부 **r/AskReddit(59,286,6xx)** 로 잡혔고, `veterinary`·`accounting`·`beekeeping`은
**r/todayilearned(41,563,65x)** 로 잡혔다.
→ **주제어별 1위 값을 그대로 "그 니치의 규모"로 읽으면 안 된다.**
   반드시 `G3-reddit-sizes.md` 에서 **주제어와 실제로 관련된 서브레딧만 골라서** 써야 한다.
   (같은 값이 여러 주제어에 반복 등장하면 그건 노이즈라는 신호다)

### 개별 `about.json` 정밀 확인 — 수행했고, **Reddit 스키마 변경으로 활성도는 산출 불가**로 확정

이건 "못 끝냈다"가 아니라 **원인을 규명하고 종결**한 항목이다.

- `www.reddit.com/r/<X>/about.json` · `old.reddit.com/r/<X>/about.json` 둘 다 **정상 200 JSON**
  (차단·캡차·rate limit **아님**)
- 그런데 **`accounts_active` / `active_user_count` 키 자체가 응답에서 사라졌다.**
  2026-07-31 현재 비로그인 공개 응답으로는 순간 활성 사용자 수를 얻을 수 없다.
- HTML 사이드바("N users here now")도 browsermcp 접근성 트리에 잡히지 않음.

**중복성 검증으로 추가 조회가 불필요함을 확인**:
`r/freelanceWriters` 가 주제어 스윕에서 198,122 / 개별 about.json 에서 198,123 (**오차 1명**).
개별 조회로 더 얻을 수 있는 값은 `subscribers`·`created_utc` 뿐인데 둘 다 위 1,229개에 이미 있다.

→ **영향: 활성도 프록시(`accounts_active / subscribers`)만 산출 불가. 규모 데이터는 전량 확보됨.**
→ 활성도가 꼭 필요하면 **Reddit OAuth 앱 등록(무료)** 후 인증 API 로 재시도해야 한다 (계정 필요 → 사용자 결정 사항).

### Discord 서버 규모 — 3장 참조 (disboard·top.gg 확보 / discadia 캡차)
`disboard.org` 와 `top.gg` 는 browsermcp 로 확보했고, `discadia.com` 만 슬라이드 퍼즐 캡차로 0건이다.
상세는 이 문서 3장과 `G3-reddit-sizes.md` 참조.

---

## 6. 최종 정리 — 이 조사에서 실제로 확보한 것

| 소스 | 상태 | 확보량 |
|---|---|---|
| WordPress.org 플러그인 API | ✅ 완전 성공 (차단 0) | 130개 태그 / 고유 플러그인 **12,717개** |
| Reddit (browsermcp) | ✅ 성공 | 주제어 50개 / 서브레딧 **1,229개** |
| disboard.org (browsermcp) | ✅ 성공 | 서버 24개 + 한국어 태그별 서버 수 74종 |
| top.gg (browsermcp) | ✅ 성공 | 최대 서버 10개 + 투표상위/트렌딩 13개 |
| discadia.com | ⛔ 캡차 | 0건 (자가해결 금지 준수, 사용자 조치 대기) |
| frontpagemetrics.com | ⛔ 도메인 소멸 | 0건 (소스 폐기) |
| discord.me | ⛔ 도메인 소멸 | 0건 (소스 폐기) |
| subredditstats.com | ⛔ 데이터 사망 | 0건 (1차 증거 불인정) |

### 세 소스를 겹쳐 읽었을 때 나오는 한 문장
**"업종(vertical)으로 니치를 자르면 오디언스가 없고, 횡단 기능(horizontal) × 방치·저평점으로 자르면 있다."**
- WordPress: 업종 특화는 veterinary 0 / dental 90 / salon 90 수준으로 사실상 부재.
  반면 backup 16.4M · gdpr 5.5M · elementor 21.5M 처럼 횡단 기능은 거대하고, 그 안에 방치 127건·저평점 59건이 널려 있다.
- Reddit: 중간 규모(1k~200k) 서브레딧 547개가 존재 — 세그먼트 자체는 실재한다.
- Discord: 직업 카테고리 밀집도가 매우 낮다(한국어 개발 181·디자인 201). 오디언스 채널로는 후순위.

### ⚠️ 다음 단계에서 반드시 지켜야 할 것
1. `G3-reddit-sizes.md` 의 주제어별 1위를 그대로 니치 규모로 쓰면 안 된다 (r/AskReddit 노이즈 — 5장 경고 참조).
2. WordPress `active_installs` 는 절삭값이다. 절대 수치가 아니라 **상대 비교**로만 쓴다.
3. 저평점 대형 플러그인은 "기회"인 동시에 **공룡이 이미 점유 중**이라는 뜻이다. 킬존 판별을 반드시 별도로 수행한다.
