# N4 — NAICS 섹터 42/44/45/48/49 (도소매·운송) 편향제거 교차검증

**상태: 완료** (2026-07-31)

## 요약

| 항목 | 값 |
|---|---|
| 점검 코드 수 | **183 / 183 (100%)** — 423xxx 37 · 424xxx+425120 32 · 441~445xxx 23 · 449~459xxx 34 · 481~485xxx 30 · 486~493xxx 27 |
| 신규 발굴 오디언스 후보 | **18개** (강 4 · 중 8 · 약 6) |
| 기각 | 165개 |

### 주요 기각 사유 분포

| 사유 | 대략 건수 | 설명 |
|---|---|---|
| B2B 도매 관계영업 — 온라인 커뮤니티 자체가 없음 | ~62 | 섹터 42(도매) 대부분. 영업이 오프라인 관계·전화로 굴러가서 온라인에 모이지 않음 |
| 소수 대형 사업자 과점 / 자본집약 인프라 | ~40 | 항공·철도·해운·파이프라인·창고·정유. 솔로 오디언스가 물리적으로 존재 불가 |
| 기존 엔터프라이즈 ERP/DMS 잠금 | ~25 | 딜러 DMS(CDK·Reynolds), 유통 ERP. 셀프서브로 침투 불가 |
| 잔여 분류("All Other …") — 동질 오디언스 없음 | ~18 | 정의상 이질적 사업체 묶음이라 하나의 오디언스로 성립 안 함 |
| 규제 장벽 (의료·주류·담배·처방·Medicaid) | ~10 | 솔로 개발자가 감당 불가한 컴플라이언스 |
| 이미 초포화 = 킬존 | ~6 | 긱 드라이버 앱, Shopify 생태계 등 |
| 기존 스캔과 중복 / 다른 코드에 흡수 | ~9 | 459510 리셀러(마켓플레이스 스캔에서 이미 커버) 등 |

### ⭐ 신규 발굴 후보 (강도순)

**강 (4개) — 커뮤니티·지불·솔로 3조건 모두 충족**
1. **445132 자판기 오퍼레이터** — r/vending·VENDiscuss·대형 FB그룹 + VendSoft/VendingMetrics/Vendera("1대든 10대든"). **물리적 schlep(루트·수금·재고)이라 공룡이 안 옴.** slofile/마켓플레이스 스캔으로는 절대 안 잡히는 비-디지털 슬라이스 → **이번 교차검증의 최대 수확**
2. **445291 홈베이커리/코티지 푸드** — FB 홈베이커 그룹이 사실상 유통채널 + CakeBoss($49~179/월, 2010~)·Bakesy($10~18/월). 한국 적용성 높음
3. **459310 플로리스트** — Team Flower 글로벌 온라인 커뮤니티 + EveryStem($24.99/월, 꽃 원가·레시피)·FloristWare·IRIS·Floom. 페인이 "원가 계산"으로 매우 좁고 구체적
4. **425120 독립 세일즈 렙(제조사 대리인)** — MANA(1947~) + Repfabric·MRSware(40년)·Repbox·ROM. 페인이 "다중 제조사 커미션 정산"이라는 범용 CRM 사각지대

**중 (8개)**
441120 독립 중고차딜러(Frazer 19,000딜러 $119~199/월) · 459120 FLGS(BinderPOS·CrystalCommerce) · 459920 아트딜러(Artwork Archive $24/월) · 483212 차터보트 선장(커미션 탈출 수요) · 484121 오너오퍼레이터 트럭(커뮤니티 30만명이나 SaaS 지불의사 약함) · 484210 이사업체(MoveitPro $99~199/월) · 487110 투어 오퍼레이터(FareHarbor 6~8% 커미션 탈출 수요) · 488510 프레이트 브로커/에이전트(ARK TMS "solo brokers" $199/월)

**약 (6개)**
423140 자동차 해체재활용 · 423930 스크랩야드 · 459130 퀼트/원단샵 · 485320 리무진 · 488410 견인 · 493110 소형 3PL

### 교차검증 결론 (편향 진단)

기존 slofile/마켓플레이스/서브레딧 스캔이 **구조적으로 놓친 유형**이 실제로 존재했다:
- **물리적 루트 사업(자판기·견인·이사·트럭)** — 온라인에 "직군"으로 안 잡히지만 포럼·FB그룹에 강하게 모여 있고 저가 SaaS에 이미 과금 중
- **커미션형 중개업(세일즈 렙·프레이트 에이전트·투어·차터보트)** — 공통 페인이 "플랫폼/원청이 떼는 수수료 탈출". 마켓플레이스 스캔에선 플랫폼만 보이고 그 위에서 일하는 솔로가 안 보임
- **오프라인 소매의 특이 재고 단위(꽃 레시피 원가·분수 야드 원단·TCG 싱글카드)** — 범용 이커머스 도구가 못 다루는 schlep

⚠️ **한계 명시**: 신규 후보 대부분 전용 SW 공급이 이미 3~5개 이상 존재해 **킬존 판별을 다음 단계에서 반드시 수행**해야 한다. 또한 이 조사는 미국 NAICS 기준이라 **한국 시장 적용성은 후보별로 별도 검증 필요**(각 행에 메모함). 커뮤니티를 "미확인"으로 남긴 코드는 추측으로 채우지 않았다.

---


대상: NAICS 2022 6자리 코드 중 2자리 섹터 42(도매), 44·45(소매), 48·49(운송·창고) — 총 183개
목적: slofile/마켓플레이스/서브레딧 기반 오디언스 발굴이 "이미 온라인화된 직군"에 편향된 것을 역검증

판정 기준:
- **오디언스후보**: 온라인 커뮤니티가 실재 + 이미 전용 도구/서비스에 돈을 쓰는 솔로/소규모 셀프서브 오디언스로 발전 여지 있음
- **기각**: 위 조건 중 하나 이상 명백히 불충족

---

## 진행 로그

(배치별로 아래에 append)

### 배치 1 — 423xxx 내구재 도매 (37개) ✅

| NAICS | 제목 | 온라인커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 423110 | Automobile and Other Motor Vehicle Merchant Wholesalers | 미확인 | 기각 | 도매 경매/딜러 간 B2B. 관계영업 중심, 셀프서브 SaaS 구매층 아님 (딜러 자체는 441110에서 별도 판정) |
| 423120 | Motor Vehicle Supplies and New Parts Merchant Wholesalers | 미확인 | 기각 | 유통 ERP는 엔터프라이즈 영업 판매. 솔로 오디언스 없음 |
| 423130 | Tire and Tube Merchant Wholesalers | 미확인 | 기각 | 동일 (창고·물류 자본집약, 소수 대형사) |
| 423140 | **Motor Vehicle Parts (Used) Merchant Wholesalers** | **있음** (Automotive Recyclers Association, Car-Part.com 생태계, Row52) | **오디언스후보(약)** | 단일 야드 오너 대상 전용 SW 다수 존재(YardSmart, AutoRecycler.io, SalvageSoftware, Car-Part) → 지불 증거 O. 단 **공급 포화(킬존 의심)**, 토지·중장비 필요로 "솔로" 아님 |
| 423210 | Furniture Merchant Wholesalers | 미확인 | 기각 | B2B 도매, 온라인 커뮤니티 부재 |
| 423220 | Home Furnishing Merchant Wholesalers | 미확인 | 기각 | 동일 |
| 423310 | Lumber, Plywood, Millwork, and Wood Panel Merchant Wholesalers | 미확인 | 기각 | 야드·자본집약 B2B, 셀프서브 아님 |
| 423320 | Brick, Stone, and Related Construction Material Merchant Wholesalers | 미확인 | 기각 | 동일 |
| 423330 | Roofing, Siding, and Insulation Material Merchant Wholesalers | 미확인 | 기각 | 동일 |
| 423390 | Other Construction Material Merchant Wholesalers | 미확인 | 기각 | 동일 |
| 423410 | Photographic Equipment and Supplies Merchant Wholesalers | 미확인 | 기각 | 사양 업종, 사업체 수 극소 |
| 423420 | Office Equipment Merchant Wholesalers | 미확인 | 기각 | B2B 딜러, 기존 ERP 잠금 |
| 423430 | Computer and Computer Peripheral Equipment and Software Merchant Wholesalers | 미확인 | 기각 | VAR/MSP 유통. MSP는 이미 SaaS 초포화 시장(킬존) |
| 423440 | Other Commercial Equipment Merchant Wholesalers | 미확인 | 기각 | B2B, 커뮤니티 없음 |
| 423450 | Medical, Dental, and Hospital Equipment and Supplies Merchant Wholesalers | 미확인 | 기각 | 규제·엔터프라이즈 영업. 솔로 셀프서브 불가 |
| 423460 | Ophthalmic Goods Merchant Wholesalers | 미확인 | 기각 | 소수 대형 랩 과점 |
| 423490 | Other Professional Equipment and Supplies Merchant Wholesalers | 미확인 | 기각 | 잔여 분류, 동질 오디언스 없음 |
| 423510 | Metal Service Centers and Other Metal Merchant Wholesalers | 미확인 | 기각 | 자본집약, 기존 ERP |
| 423520 | Coal and Other Mineral and Ore Merchant Wholesalers | 미확인 | 기각 | 사업체 극소, B2B 계약 |
| 423610 | Electrical Apparatus, Wiring Supplies Merchant Wholesalers | 미확인 | 기각 | 대형 유통사 과점 |
| 423620 | Household Appliances, Electric Housewares, Consumer Electronics Merchant Wholesalers | 미확인 | 기각 | 동일 |
| 423690 | Other Electronic Parts and Equipment Merchant Wholesalers | 미확인 | 기각 | 동일 |
| 423710 | Hardware Merchant Wholesalers | 미확인 | 기각 | B2B 도매 |
| 423720 | Plumbing and Heating Equipment and Supplies Merchant Wholesalers | 미확인 | 기각 | 동일 |
| 423730 | Warm Air Heating and Air-Conditioning Equipment Merchant Wholesalers | 미확인 | 기각 | 동일 (설치업자는 섹터 23 소관) |
| 423740 | Refrigeration Equipment and Supplies Merchant Wholesalers | 미확인 | 기각 | 동일 |
| 423810 | Construction and Mining Machinery and Equipment Merchant Wholesalers | 미확인 | 기각 | 딜러 DMS는 엔터프라이즈 영업 |
| 423820 | Farm and Garden Machinery and Equipment Merchant Wholesalers | 미확인 | 기각 | 딜러 DMS(Charter/Ideal) 기존 잠금, 사업체 수 적고 셀프서브 아님 |
| 423830 | Industrial Machinery and Equipment Merchant Wholesalers | 미확인 | 기각 | B2B 관계영업 |
| 423840 | Industrial Supplies Merchant Wholesalers | 미확인 | 기각 | 동일 |
| 423850 | Service Establishment Equipment and Supplies Merchant Wholesalers | 미확인 | 기각 | 잔여 분류 |
| 423860 | Transportation Equipment and Supplies (except Motor Vehicle) Merchant Wholesalers | 미확인 | 기각 | 사업체 극소 |
| 423910 | Sporting and Recreational Goods and Supplies Merchant Wholesalers | 미확인 | 기각 | B2B 도매 (소매 459110에서 별도 판정) |
| 423920 | Toy and Hobby Goods and Supplies Merchant Wholesalers | 미확인 | 기각 | 도매 단계엔 커뮤니티 없음. **소매(459120)가 진짜 오디언스** |
| 423930 | **Recyclable Material Merchant Wholesalers** | **있음** (scrapmetalforum.com — "세계 1위 스크랩 커뮤니티") | **오디언스후보(약)** | 단일 야드용 SW 다수(iScrapRight, ScrapRight, ScrapDragon 26년, ScrapIT 30년, ReMatter, Scaleit 45년) → 지불 O. 단 **공급 초포화 = 킬존 강하게 의심**, 한국 적용성 낮음 |
| 423940 | Jewelry, Watch, Precious Stone, Precious Metal Merchant Wholesalers | 있음 (Ganoksin Orchid 포럼 — 단 제작자 중심) | 기각 | 커뮤니티·SW는 **소매 주얼러(458310)** 쪽. 도매 단계는 관계영업 |
| 423990 | Other Miscellaneous Durable Goods Merchant Wholesalers | 미확인 | 기각 | 잔여 분류, 동질 오디언스 없음 |

**배치 1 요약**: 37개 중 신규 후보 2개(423140 자동차 해체재활용, 423930 스크랩야드) — 둘 다 커뮤니티·지불 증거는 확인됐으나 전용 SW 공급이 이미 과포화(킬존 의심) + 자본집약이라 "솔로 셀프서브"와 거리가 있음.

출처: https://www.a-r-a.org/news/ · https://products.car-part.com/ · https://yardsmartapp.com/ · https://autorecycler.io/ · https://www.scrapmetalforum.com/scrap-metal-questions-answers/34982-scrap-metal-yard-software-buying-metals-ewaste.html · https://scrapright.com/ · https://www.rematter.com/ · https://orchid.ganoksin.com/t/what-software-do-you-use/68814

---

### 배치 2 — 424xxx 비내구재 도매 + 425120 (32개) ✅

| NAICS | 제목 | 온라인커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 424110 | Printing and Writing Paper Merchant Wholesalers | 미확인 | 기각 | 사양 B2B, 대형사 과점 |
| 424120 | Stationery and Office Supplies Merchant Wholesalers | 미확인 | 기각 | 동일 |
| 424130 | Industrial and Personal Service Paper Merchant Wholesalers | 미확인 | 기각 | 동일 |
| 424210 | Drugs and Druggists' Sundries Merchant Wholesalers | 미확인 | 기각 | 3대 도매상 과점 + 강규제. 셀프서브 불가 |
| 424310 | Piece Goods, Notions, and Other Dry Goods Merchant Wholesalers | 미확인 | 기각 | B2B 도매. 커뮤니티는 소매/취미(459130) 쪽 |
| 424340 | Footwear Merchant Wholesalers | 미확인 | 기각 | B2B, 브랜드 직영화 |
| 424350 | Clothing and Clothing Accessories Merchant Wholesalers | 미확인 | 기각 | B2B 쇼룸 영업 (FashionGo 등 마켓플레이스 존재하나 도구 지불 오디언스 미형성) |
| 424410 | General Line Grocery Merchant Wholesalers | 미확인 | 기각 | 초대형 유통 과점 |
| 424420 | Packaged Frozen Food Merchant Wholesalers | 미확인 | 기각 | 동일 |
| 424430 | Dairy Product Merchant Wholesalers | 미확인 | 기각 | 동일 |
| 424440 | Poultry and Poultry Product Merchant Wholesalers | 미확인 | 기각 | 동일 |
| 424450 | Confectionery Merchant Wholesalers | 미확인 | 기각 | 동일 |
| 424460 | Fish and Seafood Merchant Wholesalers | 미확인 | 기각 | 오프라인 경매·관계영업 중심 |
| 424470 | Meat and Meat Product Merchant Wholesalers | 미확인 | 기각 | 동일 |
| 424480 | Fresh Fruit and Vegetable Merchant Wholesalers | 미확인 | 기각 | 동일 (농산물 도매는 기존 전용 ERP 잠금) |
| 424490 | Other Grocery and Related Products Merchant Wholesalers | 미확인 | 기각 | 잔여 분류, 동질 오디언스 없음 |
| 424510 | Grain and Field Bean Merchant Wholesalers | 미확인 | 기각 | 상품거래·엘리베이터 자본집약 |
| 424520 | Livestock Merchant Wholesalers | 미확인 | 기각 | 경매장 중심, 사업체 극소 |
| 424590 | Other Farm Product Raw Material Merchant Wholesalers | 미확인 | 기각 | 동일 |
| 424610 | Plastics Materials and Basic Forms and Shapes Merchant Wholesalers | 미확인 | 기각 | B2B 화학 유통 |
| 424690 | Other Chemical and Allied Products Merchant Wholesalers | 미확인 | 기각 | 동일 + 규제 |
| 424710 | Petroleum Bulk Stations and Terminals | 미확인 | 기각 | 시설 자본집약, 사업체 소수 |
| 424720 | Petroleum and Petroleum Products Merchant Wholesalers | 미확인 | 기각 | 동일 |
| 424810 | Beer and Ale Merchant Wholesalers | 미확인 | 기각 | 미국 3-tier 규제로 소수 대형 유통사 과점. 한국 적용 불가 |
| 424820 | Wine and Distilled Alcoholic Beverage Merchant Wholesalers | 미확인 | 기각 | 동일. 소규모 수입사는 존재하나 사업체 수·규제 장벽으로 셀프서브 시장 미형성 |
| 424910 | Farm Supplies Merchant Wholesalers | 미확인 | 기각 | 협동조합·대형 유통 |
| 424920 | Book, Periodical, and Newspaper Merchant Wholesalers | 미확인 | 기각 | 사양 산업, 사업체 급감 |
| 424930 | Flower, Nursery Stock, and Florists' Supplies Merchant Wholesalers | 미확인 | 기각 | 커뮤니티·도구 지불은 **소매 플로리스트(459310)** 쪽. 도매는 경매·관계영업 |
| 424940 | Tobacco Product and Electronic Cigarette Merchant Wholesalers | 미확인 | 기각 | 규제 강화·광고 제약. 도구 시장 진입 리스크 큼 |
| 424950 | Paint, Varnish, and Supplies Merchant Wholesalers | 미확인 | 기각 | B2B 도매 |
| 424990 | Other Miscellaneous Nondurable Goods Merchant Wholesalers | 미확인 | 기각 | 잔여 분류 |
| 425120 | **Wholesale Trade Agents and Brokers** (독립 판매대리인·제조사 대리점) | **있음** (MANA — Manufacturers' Agents National Association, 1947년~, 회원 디렉터리·커뮤니티) | **오디언스후보(강)** ⭐ | **1~5인 멀티라인 독립 세일즈 렙 = 진짜 솔로 오디언스.** 전용 CRM에 이미 지불: Repfabric(AI CRM), MRSware(40년), Repbox, Rep Order Management. 핵심 페인은 "여러 제조사 커미션 정산·다중 라인 매출 취합" — 범용 CRM이 못 푸는 schlep. 단 한국엔 MANA 상당 조직 없음(한국 적용성 검증 필요) |

**배치 2 요약**: 32개 중 신규 후보 1개(**425120 독립 세일즈 렙**) — 배치 1·2 통틀어 가장 "솔로 셀프서브 + 지불 증거 + 명확한 schlep" 조건에 맞음.

출처: https://www.manaonline.org/reps · https://repfabric.com/ · https://mrsware.com/ · https://www.repbox.co/ · https://www.repordermanagement.com/

---

### 배치 3 — 441xxx 자동차·444xxx 건자재·445xxx 식품 소매 (23개) ✅

| NAICS | 제목 | 온라인커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 441110 | New Car Dealers | 있음 (DealerRefresh 등) | 기각 | 프랜차이즈 딜러 = CDK/Reynolds 엔터프라이즈 DMS 잠금. 셀프서브 진입 불가(킬존) |
| 441120 | **Used Car Dealers** (독립 중고차 딜러) | **있음** (DealerRefresh 포럼, G2/Capterra 리뷰 활발) | **오디언스후보(중)** | Frazer 단독으로 **19,000 독립딜러 / $119~199월** 지불 확인 = 지불 증거 매우 강함. DealerCenter 등 경쟁. 단 **공급 포화 + BHPH 규제·금융 연동** 필요로 솔로 개발자 진입 난도 높음 |
| 441210 | Recreational Vehicle Dealers | 미확인 | 기각 | 사업체 수 적고 기존 딜러 DMS 잠금 |
| 441222 | Boat Dealers | 미확인 | 기각 | 동일 (계절성 + 소수 사업체) |
| 441227 | Motorcycle, ATV, and All Other Motor Vehicle Dealers | 미확인 | 기각 | 동일 |
| 441330 | Automotive Parts and Accessories Retailers | 미확인 | 기각 | 대형 체인(AutoZone 등) 과점, 독립점은 도구 지불 여력 낮음 |
| 441340 | Tire Dealers | 미확인 | 기각 | 기존 타이어숍 SW(Tire Guru 등) 존재하나 커뮤니티 미형성 |
| 444110 | Home Centers | 미확인 | 기각 | 대형 체인 과점 |
| 444120 | Paint and Wallpaper Retailers | 미확인 | 기각 | 브랜드 직영 중심, 사업체 급감 |
| 444140 | Hardware Retailers | 미확인 | 기각 | 협동조합(Ace/True Value) POS 잠금 |
| 444180 | Other Building Material Dealers | 미확인 | 기각 | B2B, 커뮤니티 없음 |
| 444230 | Outdoor Power Equipment Retailers | 미확인 | 기각 | 딜러 수 적음, 기존 딜러 SW |
| 444240 | Nursery, Garden Center, and Farm Supply Retailers | 있음(약) — Garden Centers of America(협회), Garden Center Mag, Garden Outfitters 네트워크 | 기각 | 커뮤니티가 **협회·오프라인 버스투어 중심**이고 온라인 셀프서브 논의체 아님. 전용 SW 지불 증거 미확인 → 조건 불충족 |
| 445110 | Supermarkets and Other Grocery Retailers | 미확인 | 기각 | 체인 과점, 엔터프라이즈 |
| 445131 | Convenience Retailers | 미확인 | 기각 | 프랜차이즈 POS 잠금 |
| 445132 | **Vending Machine Operators** | **있음(강)** — r/vending, VENDiscuss 포럼, "Vending Machine Business Owners Tips & Discussion" FB 그룹(대형·일일 활동 활발), 주 단위 오퍼레이터 네트워크 | **오디언스후보(강)** ⭐ | **기계 1대짜리 1인 오퍼레이터가 실제 타깃인 SaaS가 이미 존재·과금**: VendSoft("1대든 10대든"), VendingMetrics, Vendera. 페인이 물리적 schlep(재고·수금·루트 최적화)이라 공룡이 안 옴. slofile/마켓플레이스 스캔으로는 절대 안 잡히는 **비-디지털 슬라이스** |
| 445230 | Fruit and Vegetable Retailers | 미확인 | 기각 | 영세·저마진, 도구 지불 여력 없음 |
| 445240 | Meat Retailers | 미확인 | 기각 | 동일 (정육점 전용 SW 시장 미형성) |
| 445250 | Fish and Seafood Retailers | 미확인 | 기각 | 동일 |
| 445291 | **Baked Goods Retailers** (홈베이커리·코티지 푸드 포함) | **있음(강)** — Facebook 홈베이커 그룹 생태계가 사실상 표준 유통채널 | **오디언스후보(강)** ⭐ | 지불 증거 명확: **CakeBoss 2010년~ $49/$99/$179월**, **Bakesy $10~18월**, BakeOnyx 등. 1인 홈베이커가 직접 결제하는 셀프서브 시장이 이미 성립. 한국에도 홈베이킹·주문제작 케이크 공방 커뮤니티 존재 → **한국 적용성 높음** |
| 445292 | Confectionery and Nut Retailers | 미확인 | 기각 | 사업체 수 적고 445291 오디언스에 흡수 |
| 445298 | All Other Specialty Food Retailers | 미확인 | 기각 | 잔여 분류, 동질 오디언스 없음 |
| 445320 | Beer, Wine, and Liquor Retailers | 미확인 | 기각 | 미국 주류 규제 특수성 + 한국은 온라인 판매 금지 → 적용 불가 |

**배치 3 요약**: 23개 중 신규 후보 3개 — **445132 자판기 오퍼레이터(강)**, **445291 홈베이커리(강)**, 441120 독립 중고차딜러(중, 킬존 의심).

출처(배치3): https://www.thevendingclub.net/blog/your-guide-to-the-best-vending-communities-online · https://www.vendsoft.com/ · https://alternativeto.net/software/vendingmetrics · https://www.bakeonyx.ai/best/best-bakery-software-for-home-bakers · https://www.bakesy.app/ · https://www.bakingsubs.com/blog/best-order-management-app-for-home-bakers · https://forum.dealerrefresh.com/threads/anyone-using-frazer-dealer-management-software-used-cars.4490/ · https://www.frazer.com/frazer-pricing · https://www.gardencentermag.com/ · https://en.wikipedia.org/wiki/Garden_Centers_of_America

---

### 배치 4 — 449xxx~459xxx 일반·전문 소매 (34개) ✅

| NAICS | 제목 | 온라인커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 449110 | Furniture Retailers | 미확인 | 기각 | 체인·기존 소매 ERP. 독립점 커뮤니티 미형성 |
| 449121 | Floor Covering Retailers | 미확인 | 기각 | 시공업 성격이나 전용 SW는 기존 벤더 잠금, 온라인 커뮤니티 미확인 |
| 449122 | Window Treatment Retailers | 미확인 | 기각 | 사업체 수 소규모, 셀프서브 시장 미형성 |
| 449129 | All Other Home Furnishings Retailers | 미확인 | 기각 | 잔여 분류 |
| 449210 | Electronics and Appliance Retailers | 미확인 | 기각 | 대형 체인 과점 |
| 455110 | Department Stores | 미확인 | 기각 | 엔터프라이즈 |
| 455211 | Warehouse Clubs and Supercenters | 미확인 | 기각 | 초대형 소수 사업자 |
| 455219 | All Other General Merchandise Retailers | 미확인 | 기각 | 잔여 분류 |
| 456110 | Pharmacies and Drug Retailers | 미확인 | 기각 | 독립약국 커뮤니티는 있으나 규제(HIPAA/처방 연동)로 솔로 개발자 진입 불가 |
| 456120 | Cosmetics, Beauty Supplies, and Perfume Retailers | 미확인 | 기각 | 커뮤니티·도구 지불은 서비스업(미용실, 섹터 81) 쪽 |
| 456130 | Optical Goods Retailers | 미확인 | 기각 | 검안 진료연동 = 의료 규제. 기존 practice management 잠금 |
| 456191 | Food (Health) Supplement Retailers | 미확인 | 기각 | 이커머스 일반 도구로 충족 |
| 456199 | All Other Health and Personal Care Retailers | 미확인 | 기각 | 잔여 분류 |
| 457110 | Gasoline Stations with Convenience Stores | 미확인 | 기각 | 정유사 브랜드·POS 잠금 |
| 457120 | Other Gasoline Stations | 미확인 | 기각 | 동일 |
| 457210 | Fuel Dealers (프로판·난방유 배달) | 미확인 | 기각 | 전용 SW(ADD Systems 등) 기존 잠금, 온라인 커뮤니티 미확인, 한국 적용성 낮음 |
| 458110 | Clothing and Clothing Accessories Retailers | 있음 | 기각 | Shopify 생태계로 이미 초포화(킬존). 차별화 여지 없음 |
| 458210 | Shoe Retailers | 미확인 | 기각 | 동일 (스니커 리셀은 459510에 흡수) |
| 458310 | Jewelry Retailers | 있음 (Ganoksin Orchid 포럼 — SW 논의 스레드 실재) | 기각(경계) | 지불 증거 O(Jewel360 "500+ 독립 주얼러", WJewel, The EDGE, JCS)이나 **전용 POS 공급 과포화 + 수리·메모·레이어웨이 등 복잡 워크플로 = 솔로 진입 난도 높음**. 후순위 |
| 458320 | Luggage and Leather Goods Retailers | 미확인 | 기각 | 사업체 수 극소 |
| 459110 | Sporting Goods Retailers | 미확인 | 기각 | 체인 과점, 독립점 커뮤니티 미형성 |
| 459120 | **Hobby, Toy, and Game Retailers** (FLGS) | **있음** — TCGplayer 셀러 생태계, BinderPOS "긴밀한 커뮤니티", FLGS 문화 | **오디언스후보(중)** | 지불 증거 O: BinderPOS(유료 TCG 전용 POS), CrystalCommerce, TCGplayer POS Plug-In. 페인이 **싱글 카드 재고/가격 동기화**라는 특이 schlep. 단 **이미 3사 이상 공급 = 킬존 의심**, 한국 TCG 소매 규모 작음 |
| 459130 | **Sewing, Needlework, and Piece Goods Retailers** (퀼트·원단샵) | 있음(약) — NAQFM(전국 퀼트·원단 상인 협회). 온라인 상시 논의체는 미확인 | **오디언스후보(약)** | 지불 증거는 매우 강함: Like Sew, Rain POS, PayGo(14년+), POSIM, CheckIn POS **5개 이상 전용 POS 경쟁**. 페인이 "분수 야드·볼트 재고·수업 관리"라는 명백한 특이 schlep. 단 **공급 포화 + 오너 고령·저기술 성향**으로 셀프서브 온보딩 난도 높음 |
| 459140 | Musical Instrument and Supplies Retailers | 미확인 | 기각 | 사업체 수 감소, 기존 POS(AIMsi 등) 잠금 |
| 459210 | Book Retailers and News Dealers | 미확인 | 기각 | 사양 + 기존 SW(IBS/Basil) 잠금 |
| 459310 | **Florists** | **있음(강)** — Team Flower Community("전 세계 플로럴 프로 온라인 네트워킹 커뮤니티") | **오디언스후보(강)** ⭐ | 지불 증거 명확: **EveryStem $24.99/월(레시피·원가 계산)**, FloristWare, IRIS, BloomNation, Floom(시드 $2.5M). 1인 스튜디오 플로리스트가 직접 결제하는 셀프서브 시장 성립. **페인이 "꽃 원가 계산·레시피 마진"이라는 좁고 구체적인 schlep** → 제3의 문 후보로 유망. 한국에도 1인 꽃집·플라워클래스 시장 존재 |
| 459410 | Office Supplies and Stationery Retailers | 미확인 | 기각 | 대형 체인 과점 |
| 459420 | Gift, Novelty, and Souvenir Retailers | 미확인 | 기각 | 범용 이커머스 도구로 충족 |
| 459510 | Used Merchandise Retailers (리셀러·빈티지·중고) | 있음(강) — r/Flipping 등 | 기각(중복) | 커뮤니티·지불(List Perfectly, Vendoo 등) 모두 강하나 **G2-marketplace 스캔에서 이미 커버된 오디언스**. NAICS 교차검증의 "신규 발굴"에는 해당 없음 |
| 459910 | Pet and Pet Supplies Retailers | 미확인 | 기각 | 커뮤니티·도구 지불은 서비스업(그루밍·펫시팅, 섹터 81) 쪽 |
| 459920 | **Art Dealers** (갤러리·아트딜러) | 있음(약) — TheAbundantArtist 등 아티스트 커뮤니티 중심 | **오디언스후보(중)** | 지불 증거 명확: **Artwork Archive $24/사용자/월**, ArtCloud($29~99/월), ArtBase. 페인이 "작품 프로비넌스·전시 이력·위탁 정산"이라는 특이 schlep. 단 커뮤니티가 **딜러가 아니라 작가 쪽**에 몰려 있어 오디언스 정의 재검토 필요. 한국 갤러리 시장 협소 |
| 459930 | Manufactured (Mobile) Home Dealers | 미확인 | 기각 | 사업체 극소, 한국 시장 부재 |
| 459991 | Tobacco, E-Cigarette, and Other Smoking Supplies Retailers | 미확인 | 기각 | 규제·결제사(PSP) 거절 리스크 |
| 459999 | All Other Miscellaneous Retailers | 미확인 | 기각 | 잔여 분류 |

**배치 4 요약**: 34개 중 신규 후보 4개 — **459310 플로리스트(강)**, 459120 FLGS(중), 459920 아트딜러(중), 459130 퀼트/원단샵(약). 459510(리셀러)은 기존 스캔과 중복이라 신규 집계 제외.

출처(배치4): https://www.crystalcommerce.com/local-game-stores/ · https://medium.com/@michaelbertiaux/binderpos-review-ultimate-gaming-point-of-sales-software-3432e7d64dea · https://seller.tcgplayer.com/blog/point-of-sale-lgs · https://education.teamflower.org/learn/business/florist-software · https://www.everystem.com/ · https://www.floristware.com/ · https://www.onlyiris.com/ · https://techcrunch.com/2018/12/02/floom/ · https://www.artworkarchive.com/ · https://www.capterra.com/p/139779/artcloud/ · https://likesew.com/ · https://www.rainpos.com/quilt-and-fabric-store-pos/ · https://paygopos.com/quilt-shop-pos/ · https://www.checkinpos.com/quilt-shop-pos · https://jewel360.com/

---

### 배치 5 — 481xxx~485xxx 항공·철도·수운·트럭·여객운송 (30개) ✅

| NAICS | 제목 | 온라인커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 481111 | Scheduled Passenger Air Transportation | 미확인 | 기각 | 항공사 = 초대형 규제 산업 |
| 481112 | Scheduled Freight Air Transportation | 미확인 | 기각 | 동일 |
| 481211 | Nonscheduled Chartered Passenger Air Transportation | 미확인 | 기각 | Part 135 운항증명 필요, 사업체 소수. 기존 Avianis/FL3XX 잠금 |
| 481212 | Nonscheduled Chartered Freight Air Transportation | 미확인 | 기각 | 동일 |
| 481219 | Other Nonscheduled Air Transportation | 미확인 | 기각 | 잔여 분류, 사업체 극소 |
| 482111 | Line-Haul Railroads | 미확인 | 기각 | 초대형 인프라 사업자 |
| 482112 | Short Line Railroads | 미확인 | 기각 | 사업체 수 수백, 엔터프라이즈 조달 |
| 483111 | Deep Sea Freight Transportation | 미확인 | 기각 | 글로벌 선사, 엔터프라이즈 |
| 483112 | Deep Sea Passenger Transportation | 미확인 | 기각 | 크루즈 대형사 과점 |
| 483113 | Coastal and Great Lakes Freight Transportation | 미확인 | 기각 | 자본집약 |
| 483114 | Coastal and Great Lakes Passenger Transportation | 미확인 | 기각 | 페리 = 공공/대형 사업자 |
| 483211 | Inland Water Freight Transportation | 미확인 | 기각 | 바지선 사업자, 자본집약 |
| 483212 | **Inland Water Passenger Transportation** (낚시·유람 차터보트) | **있음** — The Hull Truth 포럼(선장들이 예약 SW 직접 토론하는 스레드 실재) | **오디언스후보(중)** | 1인 선장 대상 예약 SaaS 다수: CaptainBook, WaveRez(월 구독+거래 수수료), Roverd, FareHarbor, Reservety. **불만이 구체적**("FishingBooker/GetMyBoat는 커미션이 계속 올라 비싸진다") → 커미션 탈출 수요라는 명확한 페인. 한국에도 낚시어선 예약 시장 존재 → 적용성 있음 |
| 484110 | General Freight Trucking, Local | 있음 (TruckersReport) | 기각(흡수) | 484121/122 오디언스와 동일 집단, 중복 계상 방지 |
| 484121 | **General Freight Trucking, Long-Distance, Truckload** (오너오퍼레이터) | **있음(매우 강)** — TruckersReport 포럼 **회원 30만+ / 게시물 800만+**, Truckstop 커뮤니티 25만 액티브, ExpeditersOnline | **오디언스후보(중)** | 커뮤니티 규모는 조사 대상 중 최상위. 단 **1대 차주는 "디스패치 SW 필요 없다, 로드보드+폰이면 된다"가 포럼 컨센서스** → 셀프서브 SaaS 지불 의사가 오히려 약하고, 대신 매출 2~5% 떼는 **디스패치 대행 서비스**로 돈이 흐름. 지불은 있으나 SaaS형 지불 증거는 약함 |
| 484122 | General Freight Trucking, Long-Distance, LTL | 있음 | 기각(흡수) | 위와 동일 오디언스 |
| 484210 | **Used Household and Office Goods Moving** (이사업체) | 있음 — MoveitPro 유저 커뮤니티, SmartMoving 피어 네트워크 | **오디언스후보(중)** | 지불 증거 명확: MoveitPro **$99~199/월(20년 업력)**, SmartMoving **$299~399/월**, QuoteIQ, Movegistics, Chariot. 타깃이 **트럭 1~15대 로컬 업체**로 소규모. 단 **5개 이상 벤더 경쟁 = 킬존 의심** |
| 484220 | Specialized Freight (except Used Goods) Trucking, Local | 미확인 | 기각 | 484121 오디언스에 흡수 |
| 484230 | Specialized Freight (except Used Goods) Trucking, Long-Distance | 미확인 | 기각 | 동일 |
| 485111 | Mixed Mode Transit Systems | 미확인 | 기각 | 공공기관 조달 |
| 485112 | Commuter Rail Systems | 미확인 | 기각 | 동일 |
| 485113 | Bus and Other Motor Vehicle Transit Systems | 미확인 | 기각 | 동일 |
| 485119 | Other Urban Transit Systems | 미확인 | 기각 | 동일 |
| 485210 | Interurban and Rural Bus Transportation | 미확인 | 기각 | 면허 사업자 소수 |
| 485310 | Taxi and Ridesharing Services | 있음(강) — r/uberdrivers 등 | 기각(포화) | 긱 드라이버 도구(Gridwise, Stride, Solo 등) **이미 초포화 = 명백한 킬존**. 한국은 플랫폼 규제로 시장 협소 |
| 485320 | **Limousine Service** (의전·블랙카) | 있음(약) — Limo Anywhere 유저 커뮤니티 | **오디언스후보(약)** | 지불 증거 O: **Limo Anywhere 60개국 5,400 오퍼레이터, $79/월~ (트립수 기반 과금)**. 소규모 오퍼레이터용 Core 플랜 존재. 단 **사실상 단일 지배 벤더 존재 + 한국 의전차량 시장 협소** |
| 485410 | School and Employee Bus Transportation | 미확인 | 기각 | 계약·공공 조달, 대형 사업자 |
| 485510 | Charter Bus Industry | 미확인 | 기각 | 면허·차량 자본집약, 기존 SW(Busify 등) 잠금 |
| 485991 | Special Needs Transportation (NEMT) | 미확인 | 기각(보류) | 미국 Medicaid 청구 연동 = 규제 복잡. 한국 적용 불가 |
| 485999 | All Other Transit and Ground Passenger Transportation | 미확인 | 기각 | 잔여 분류 |

**배치 5 요약**: 30개 중 신규 후보 4개 — 483212 차터보트 선장(중), 484121 오너오퍼레이터(중, SaaS 지불 의사 약함), 484210 이사업체(중, 킬존 의심), 485320 리무진(약).

출처(배치5): https://www.thetruckersreport.com/truckingindustryforum/ · https://www.thetruckersreport.com/truckingindustryforum/threads/best-dispatch-software-for-one-truck.327164/ · https://www.thetruckersreport.com/truckingindustryforum/threads/small-carriers-what-are-your-favorite-software-web-app-or-mobile-apps.300393/ · https://truckstop.com/blog/trucker-forums/ · https://blog.moveitpro.com/best-moving-company-software-in-2025-features-pricing-and-comparisons · https://virtualestimate.ai/blog/smartmoving-software-review-features-pricing-2026 · https://www.limoanywhere.com/pricing/ · https://www.softwaresuggest.com/limo-anywhere · https://www.thehulltruth.com/sportfishing-charters-forum/1306148-chartering-software.html · https://www.captainbook.io/blog/boat-tour-booking-software-7-platforms-compared-(2026) · https://www.waverez.com/solutions/fishing-charters/

---

### 배치 6 — 486xxx~493xxx 파이프라인·관광운송·운송지원·우편·창고 (27개) ✅

| NAICS | 제목 | 온라인커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 486110 | Pipeline Transportation of Crude Oil | 미확인 | 기각 | 초대형 인프라 |
| 486210 | Pipeline Transportation of Natural Gas | 미확인 | 기각 | 동일 |
| 486910 | Pipeline Transportation of Refined Petroleum Products | 미확인 | 기각 | 동일 |
| 486990 | All Other Pipeline Transportation | 미확인 | 기각 | 사업체 극소 |
| 487110 | **Scenic and Sightseeing Transportation, Land** (투어·관광가이드) | 있음(약) — Arival 등 업계 미디어 중심 | **오디언스후보(중)** | 지불 증거 명확 + **페인이 매우 구체적**: FareHarbor/Peek **부킹 수수료 6~8%**, Xola ~6% → "직판인데 커미션 뜯긴다"는 마진 압박. 솔로용 대안 존재(Bookeo **$14.95/월**, AtlasPerk = 1인 가이드 전용). **"커미션 탈출 + 저가 정액"** 이라는 좁은 문이 실재 |
| 487210 | Scenic and Sightseeing Transportation, Water | 있음 (The Hull Truth) | 기각(흡수) | 483212 차터보트 오디언스와 동일 집단 |
| 487990 | Scenic and Sightseeing Transportation, Other | 미확인 | 기각(흡수) | 487110에 흡수 |
| 488111 | Air Traffic Control | 미확인 | 기각 | 공공/규제 |
| 488119 | Other Airport Operations | 미확인 | 기각 | 공항 운영사, 엔터프라이즈 |
| 488190 | Other Support Activities for Air Transportation | 미확인 | 기각 | FBO·정비 = 규제·기존 SW 잠금 |
| 488210 | Support Activities for Rail Transportation | 미확인 | 기각 | 사업체 소수 |
| 488310 | Port and Harbor Operations | 미확인 | 기각 | 공공/대형 |
| 488320 | Marine Cargo Handling | 미확인 | 기각 | 자본집약 |
| 488330 | Navigational Services to Shipping | 미확인 | 기각 | 도선사 = 면허 소수 |
| 488390 | Other Support Activities for Water Transportation | 미확인 | 기각 | 잔여 분류 |
| 488410 | **Motor Vehicle Towing** (견인) | 미확인 (포럼 확인 실패 — SW 벤더 페이지만 검색됨) | **오디언스후보(약)** | 지불 증거 O: **Towbook $49/월~(월 250콜, 1~2대 차주가 표준 선택)**, TOPS, Octopuspro. 단 **Towbook 사실상 단독 지배 = 킬존**, 온라인 커뮤니티 미확인. 한국 견인업은 보험사 계약 구조라 적용성 낮음 |
| 488490 | Other Support Activities for Road Transportation | 미확인 | 기각 | 잔여 분류 |
| 488510 | **Freight Transportation Arrangement** (화물 주선·프레이트 브로커/에이전트) | 미확인 (전용 포럼 미확인 — 재검증 필요) | **오디언스후보(중)** | **1인 프레이트 브로커를 명시 타깃으로 하는 SaaS가 실재·과금**: ARK TMS **"TMS for solo freight brokers" $199/월(셋업비·계약 없음)**, Ascend TMS(솔로~1-3인). 커미션 70~80% 받는 독립 에이전트 = 전형적 솔로 오디언스. 한국 화물주선업(주선면허)도 유사 구조 존재 |
| 488991 | Packing and Crating | 미확인 | 기각 | 사업체 소수 |
| 488999 | All Other Support Activities for Transportation | 미확인 | 기각 | 잔여 분류 |
| 491110 | Postal Service | — | 기각 | 정부기관 |
| 492110 | Couriers and Express Delivery Services | 미확인 | 기각 | 대형 사업자(FedEx/UPS급) 과점 |
| 492210 | Local Messengers and Local Delivery | 미확인 | 기각(보류) | 라스트마일 1인 배송기사 커뮤니티는 존재 가능성 있으나 **도구 시장이 이미 긱 앱(485310)에 포화** |
| 493110 | **General Warehousing and Storage** (소형 3PL) | 미확인 (커뮤니티 확인 실패) | **오디언스후보(약)** | 지불 증거 O·가격 공개형 셀프서브: Zenventory **$499/월~**, PackemWMS **$449~1,149/월(구현비 $0, 고객사 1~10개 스타트업 3PL 타깃)**. 단 **월 $450+ 가격대 = 솔로 셀프서브라기보다 소기업**, 물리적 창고 필요 |
| 493120 | Refrigerated Warehousing and Storage | 미확인 | 기각 | 자본집약·소수 사업자 |
| 493130 | Farm Product Warehousing and Storage | 미확인 | 기각 | 동일 |
| 493190 | Other Warehousing and Storage | 미확인 | 기각 | 잔여 분류 |

**배치 6 요약**: 27개 중 신규 후보 4개 — 487110 투어 오퍼레이터(중), 488510 프레이트 브로커/에이전트(중), 488410 견인(약), 493110 소형 3PL(약).

출처(배치6): https://www.capterra.com/p/94188/Towbook-Management-Software/ · https://heyjodie.com/en-us/guides/best-towing-software/ · https://arktms.com/tms-for-solo-brokers · https://arktms.com/blog/best-tms-platforms-freight-brokers-2026 · https://www.bokun.io/tour-and-activity-booking-system-pricing · https://arival.travel/article/arival-guide-to-res-system-pricing/ · https://atlasperk.com/booking-software-solo-tour-guides/ · https://www.bookingterminal.com/blog/best-booking-software-2026 · https://www.zenventory.com/blog/best-wms-for-small-3pls-2026-real-pricing-no-per-user-fees · https://packemwms.com/3pl-software-small-business/

