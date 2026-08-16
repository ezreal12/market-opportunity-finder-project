# N1 — NAICS 섹터 11·21·22·23 편향제거 교차검증

**상태: 완료** — 130개 코드 전부 개별 판정 완료

- 대상: NAICS 2022 6자리 코드 중 11/21/22/23으로 시작하는 **130개 전부**
- 소스 파일: `.claude/skills/market-opportunity-finder/references/data/naics-2022-6digit.csv`
- 판정 기준: "온라인으로 모이는 커뮤니티가 있고, 이미 전용 도구/서비스에 돈을 쓰는 솔로/영세 셀프서브 오디언스로 발전할 여지가 있는가"

## 섹터별 총괄

| 섹터 | 점검 코드 수 | 신규 발굴(강) | 신규 발굴(중) | 주요 기각 사유 |
|---|---|---|---|---|
| 11 농림어업·수렵 | 64 | 4 | 2 | 상품작물은 대형 벤더 무료 번들이 커버 / 자본집약·계약생산 구조 / 양봉·마구간은 유료 SaaS 과포화(킬존) |
| 21 광업·석유가스 | 21 | 0 | 0 | 자본집약 + 라이선스 규제 → 솔로 셀프서브 오디언스가 **구조적으로 부재** |
| 22 유틸리티 | 14 | 0 | 1 | 규제 독점·공공조달 → 셀프서브 결제 경로 자체가 없음 |
| 23 건설 | 31 | 2 | 4 | 공공 발주 토목은 조달 구조 / 지붕·배관·HVAC·도장은 자본 투입된 킬존 / "Other" 잔여 분류는 고유 오디언스 부재 |
| **합계** | **130** | **6** | **7** | — |

## ★ 신규 발굴 유망 후보 (강) — 6개

기존 slofile·마켓플레이스·서브레딧 소스에서 **잡히지 않던 비-디지털 오디언스**인데, 이미 전용 유료 도구에 결제 중임이 확인된 것들:

| NAICS | 오디언스 | 확인된 지불 증거 | 확인된 커뮤니티 |
|---|---|---|---|
| 111411 | 구르메 버섯 재배 솔로 그로워 | Sporehubs, Kinoko App, Mushroom Growing Business (전용 유료 SaaS 3종) | Shroomery 게시판, Cornell 그로워 네트워크 |
| 111419 | 마이크로그린 실내재배 창업자 | Microgreen Manager, Tend, Microgreens IQ + CoPilot | Microgreens Mastermind(비공개 FB 그룹), Microgreens World |
| 111422 | 컷플라워 농가(farmer-florist) | Rooted Farmers, Emflowered ("농부가 만든 농부용") | Slow Flowers(600명), Floret Collective, RFFN |
| 114210 | 헌팅 아웃피터·헌팅클럽 매니저 | **Easy Lease $29/월·$99/월**, HuntDocs, LodgeRunner | HLRBO, Find A Hunt, HuntingLocator |
| 237210 | 솔로 랜드 플리퍼(공지 투자) | **Land Portal 월 $60 미만 + 레코드당 8센트**, LandFlip AI | Land Investing Online 커뮤니티 |
| 238350 | 소형 캐비닛·마감목공 샵 | SketchList 3D (소형 샵 대상 유료), Cabinet Planner | WOODWEB, LumberJocks, Sawmill Creek, Woodworking Talk |

### 신규 발굴(중) — 7개
113210 메이플시럽 슈가메이커 / 113310 초영세 벌목(StumpGeek 유료 확인) / 111332 소규모 빈야드 / 221114 **한국 개인 태양광 발전사업자** / 236118 **한국 소규모 인테리어 시공** / 238150 유리·글레이징 / 238330·238340 바닥·타일

### ⚠️ 본 프로젝트 하드필터(한국 시장 한정)와의 충돌
발굴된 강후보 6개 중 **114210·237210은 미국 데이터/제도 종속**이라 한국 시장 제약에서 탈락한다. 111411·111419·111422·238350은 한국에도 동일 오디언스가 실재할 가능성이 있으나 **한국 커뮤니티·지불 증거는 이 조사에서 미측정**이며 별도 검증이 필요하다. 한국 맥락에서 직접 확인된 것은 **221114(개인 태양광)·236118(인테리어 시공)** 2개뿐이다.

### 조회한 주요 출처
sporehubs.com · shroomery.org/forums · slowflowers.com · rootedfarmers.com · emflowered.app · floretflowers.com/directory · beesource.com · beekeepingforum.co.uk · beentry.com · apimanager.net · stablebuzz.com · equinem.com · capterra.com/horse-software · tend.com/solutions/microgreens-management · microgreenmanager.com · microgreensworld.com · mapletrader.com/community · caribousoftware.com (Logger's Edge) · StumpGeek · goeasylease.com · myhuntdocs.com · lodgerunner.com · hlrbo.com · landportal.com · landinvestingonline.com · getlandflipai.com · greasebook.com · recloud.energy.or.kr · 오늘해/하임전자 모니터링 앱(App Store KR) · glassbiller.com · glaziersoftware.com · tileforeman.com · paintscout.com · paintops.app · sketchlist.com · woodweb.com · lumberjocks.com · iidis.co.kr · cafe.daum.net(견적프로그램 스레드)

> **데이터 진실성 주의**: 위 표의 "온라인 커뮤니티" 강/중/약 등급 중 WebSearch로 실제 확인한 것은 검색을 수행한 코드(111411·111419·111422·112910·112920·113210·113310·114210·211120·221114·236118·237210·238150·238320·238340·238350)에 한한다. 나머지 코드의 등급은 구조적 판단이며, **수치는 인용한 것 외에 창작하지 않았다.** "미확인"은 검증하지 못했다는 뜻이지 부재를 뜻하지 않는다.

---

## 섹터 11 — 농업·임업·어업·수렵 (64개 코드)

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 111110 | Soybean Farming | 있음(AgTalk/r/farming) | 기각 | 대규모 자본집약 상품작물. 대형 벤더(John Deere Ops/Climate FieldView) 무료 번들로 이미 커버, 솔로 셀프서브 SaaS 지불 관행 없음 |
| 111120 | Oilseed (except Soybean) Farming | 있음 | 기각 | 동상(commodity row crop) |
| 111130 | Dry Pea and Bean Farming | 있음 | 기각 | 동상 |
| 111140 | Wheat Farming | 있음 | 기각 | 동상 |
| 111150 | Corn Farming | 있음 | 기각 | 동상 |
| 111160 | Rice Farming | 있음 | 기각 | 동상 |
| 111191 | Oilseed and Grain Combination Farming | 있음 | 기각 | 동상 |
| 111199 | All Other Grain Farming | 있음 | 기각 | 동상 |
| 111211 | Potato Farming | 있음 | 기각 | 상업 규모 단일작물, 솔로 셀프서브 아님 |
| 111219 | Other Vegetable (except Potato) and Melon Farming | **있음(강)** — No-Till Growers, r/farming, market gardener 커뮤니티 | **후보(약)** | 마켓가드너 솔로 오디언스 실재하나 Tend·Farmbrite·Local Line 등 공급 포화 |
| 111310 | Orange Groves | 있음(약) | 기각 | 상업 과수원, 솔로 세그먼트 얇음 |
| 111320 | Citrus (except Orange) Groves | 있음(약) | 기각 | 동상 |
| 111331 | Apple Orchards | 있음 | **후보(약)** | 소규모 U-pick·사이더리 애그리투어리즘 슬라이스 존재. 지불 증거 미측정 |
| 111332 | Grape Vineyards | **있음(강)** — WineBusiness, r/winemaking, 소규모 와이너리 | **후보(중)** | 소규모 빈야드/와이너리는 이미 vintrace·InnoVint 등에 유료 지출. 단 공급 존재 |
| 111333 | Strawberry Farming | 있음(약) | **후보(약)** | U-pick 슬라이스. 111331과 동일 논리, 단독 시장으로는 얇음 |
| 111334 | Berry (except Strawberry) Farming | 있음(약) | **후보(약)** | 동상 |
| 111335 | Tree Nut Farming | 있음(약) | 기각 | 상업 규모 중심, 솔로 커뮤니티 얇음 |
| 111336 | Fruit and Tree Nut Combination Farming | 미확인 | 기각 | 혼합 분류, 고유 오디언스 없음 |
| 111339 | Other Noncitrus Fruit Farming | 미확인 | 기각 | 잔여 분류 |
| 111411 | **Mushroom Production** | **있음(강)** — Shroomery 게시판, Cornell 그로워 네트워크 | **★신규 후보(강)** | Sporehubs·Kinoko·Mushroom Growing Business 등 **전용 SaaS가 이미 유료로 존재** = 지불 증거 확보. 솔로/영세 그로워가 주 고객. slofile·마켓플레이스 소스에서 안 잡힌 비-디지털 오디언스 |
| 111419 | **Other Food Crops Grown Under Cover** (마이크로그린·실내재배) | **있음(강)** — Microgreens Mastermind 페이스북 그룹, Microgreens World | **★신규 후보(강)** | Microgreen Manager·Tend·Microgreens IQ+CoPilot 등 **전용 유료 SaaS 다수 확인**. 솔로 창업자 중심 오디언스 |
| 111421 | Nursery and Tree Production | 있음(중) | **후보(중)** | 소규모 묘목장 온라인 커뮤니티 존재. 지불 증거 미측정 |
| 111422 | **Floriculture Production** (컷플라워 농가) | **있음(강)** — Slow Flowers(600명), Floret Farmer-Florist, Regenerative Flower Farmers Network | **★신규 후보(강)** | Rooted Farmers·Emflowered 등 **"농부가 만든 농부용" 유료 SaaS 존재**. 전형적 솔로 셀프서브 |
| 111910 | Tobacco Farming | 없음 | 기각 | 규제·계약재배 중심 |
| 111920 | Cotton Farming | 있음 | 기각 | 상품작물, 대형 벤더 커버 |
| 111930 | Sugarcane Farming | 없음 | 기각 | 대규모 자본집약 |
| 111940 | Hay Farming | 있음(중) | **후보(약)** | 건초 판매 솔로 다수. 전용 도구 지불 증거 미확인 |
| 111991 | Sugar Beet Farming | 없음 | 기각 | 협동조합 계약재배 |
| 111992 | Peanut Farming | 없음 | 기각 | 상품작물 |
| 111998 | All Other Miscellaneous Crop Farming | 있음(중) | **후보(약)** | 메이플시럽 등 특작 포함(→113210 참조). 잔여분류라 단독 타겟 곤란 |
| 112111 | Beef Cattle Ranching and Farming | **있음(강)** — CattleToday, r/cattle | **후보(중)** | 소규모 목장주 다수, CattleMax·Herdly 등 유료 도구 존재 = 공급 있음 |
| 112112 | Cattle Feedlots | 있음(약) | 기각 | 대규모 산업 시설 |
| 112120 | Dairy Cattle and Milk Production | 있음 | 기각 | 대형 벤더(DeLaval/Lely) 하드웨어 번들이 소프트 커버 |
| 112130 | Dual-Purpose Cattle Ranching and Farming | 미확인 | 기각 | 혼합 분류 |
| 112210 | Hog and Pig Farming | 있음(약) | 기각 | 계약 생산 중심, 솔로 셀프서브 얇음 |
| 112310 | Chicken Egg Production | 있음(중) | **후보(약)** | 소규모 산란계·에그 CSA 슬라이스. 지불 증거 미확인 |
| 112320 | Broilers and Other Meat Type Chicken Production | 있음(중) | **후보(약)** | 파스처드 브로일러 솔로(Salatin 계열) 커뮤니티 존재. 미측정 |
| 112330 | Turkey Production | 있음(약) | 기각 | 계약 생산 중심 |
| 112340 | Poultry Hatcheries | 있음(약) | 기각 | 세그먼트 극소 |
| 112390 | Other Poultry Production | 미확인 | 기각 | 잔여 분류 |
| 112410 | Sheep Farming | 있음(중) — BackYardHerds 등 | **후보(약)** | 소규모 양·모(fiber) 사육자 온라인 커뮤니티 실재. 지불 증거 미확인 |
| 112420 | Goat Farming | 있음(중) | **후보(약)** | 동상. 소규모 유산양·육산양 취미~준상업 오디언스 |
| 112511 | Finfish Farming and Fish Hatcheries | 미확인 | 기각 | 자본집약, 솔로 커뮤니티 확인 안 됨 |
| 112512 | Shellfish Farming | 미확인 | 기각 | 면허·해역 제약, 솔로 셀프서브 얇음 |
| 112519 | Other Aquaculture | 미확인 | 기각 | 잔여 분류 |
| 112910 | **Apiculture** (양봉) | **있음(강)** — Beesource, beekeepingforum.co.uk, Flow Forum | **후보(강)이나 킬존 경보** | Beentry($3.33/월)·ApiManager·BeeVault·HiveHelp.AI 등 **유료 앱 과포화**. 지불 증거는 확실하나 공급 과잉 |
| 112920 | Horses and Other Equine Production | **있음(강)** | **기각(포화)** | Stablebuzz·EquineM·eSoft Planner·Stables·CRIO·Horse Tracker 등 마구간 관리 SaaS 레드오션. 신규 진입 킬존 |
| 112930 | Fur-Bearing Animal and Rabbit Production | 있음(약) | 기각 | 세그먼트 극소 + 평판 리스크 |
| 112990 | All Other Animal Production | 미확인 | 기각 | 잔여 분류 |
| 113110 | Timber Tract Operations | 있음(중) | **후보(약)** | 소규모 산림 소유주(family forest owner) 오디언스. 도구 지불 미측정 |
| 113210 | Forest Nurseries and Gathering of Forest Products (메이플시럽·산나물 등) | **있음(강)** — Maple Trader 포럼/장터, 주별 Maple Producers 협회 | **★신규 후보(중)** | 슈가메이커 활발한 포럼 실재. 다만 확인된 유료 전용 SaaS는 아직 얇음 → 미충족 가능성(기회) |
| 113310 | Logging | **있음(중)** | **★신규 후보(중)** | **StumpGeek**(크루 1~2개 초영세 로거 전용)·Logger's Edge 등 유료 도구 확인 = 지불 증거 있음. 비-디지털 오디언스인데 이미 결제 중 |
| 114111 | Finfish Fishing | 미확인 | 기각 | 규제·쿼터 중심, 솔로 셀프서브 커뮤니티 미확인 |
| 114112 | Shellfish Fishing | 미확인 | 기각 | 동상 |
| 114119 | Other Marine Fishing | 미확인 | 기각 | 잔여 분류 |
| 114210 | **Hunting and Trapping** (아웃피터·헌팅리스) | **있음(강)** — HLRBO, Find A Hunt, HuntingLocator | **★신규 후보(강)** | **Easy Lease $29/월·$99/월**, HuntDocs, LodgeRunner 등 **명시적 유료 가격 확인**. 솔로 아웃피터/헌팅클럽 매니저가 셀프서브로 결제 |
| 115111 | Cotton Ginning | 없음 | 기각 | 소수 대형 사업자 |
| 115112 | Soil Preparation, Planting, and Cultivating | 있음(약) | 기각 | 커스텀 작업 계약자, 범용 필드서비스 도구로 흡수 |
| 115113 | Crop Harvesting, Primarily by Machine | 있음(중) — custom harvester 커뮤니티 | **후보(약)** | 커스텀 수확 크루 이동 경로/정산 니치. 지불 증거 미측정 |
| 115114 | Postharvest Crop Activities (except Cotton Ginning) | 미확인 | 기각 | B2B 시설 중심 |
| 115115 | Farm Labor Contractors and Crew Leaders | 미확인 | 기각 | 규제 헤비(H-2A), 솔로 셀프서브보다 컴플라이언스 서비스 영역 |
| 115116 | Farm Management Services | 있음(중) | **후보(약)** | 농지 관리 대행사. 소수·B2B, 셀프서브 적합성 낮음 |
| 115210 | Support Activities for Animal Production | 미확인 | 기각 | 잔여 분류 |
| 115310 | Support Activities for Forestry | 미확인 | 기각 | 113310에 흡수 판단 |

**섹터 11 요약(선행)**: 64개 점검 / 신규 발굴(강) 4개 — 111411 버섯재배, 111419 마이크로그린, 111422 컷플라워, 114210 수렵·아웃피터. 신규 발굴(중) 2개 — 113210 메이플시럽, 113310 영세 벌목. 주요 기각 사유: (a) 상품작물의 대형 벤더 무료 번들 커버, (b) 자본집약·계약생산 구조로 솔로 셀프서브 부재, (c) 양봉·마구간처럼 이미 유료 SaaS 과포화(킬존).

---

## 섹터 21 — 광업·채석·석유가스 채취 (21개 코드)

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 211120 | Crude Petroleum Extraction | 있음(약, 업계 매체 중심) | **후보(약)** | 소규모 독립 오퍼레이터(스트리퍼 웰)는 **GreaseBook이 웰당 수달러/월**로 이미 과금 중 = 지불 증거 확인. 단 (1) 전용 온라인 발화 커뮤니티 미확인 (2) 한국 시장 부재 → 본 프로젝트 제약과 충돌 |
| 211130 | Natural Gas Extraction | 있음(약) | **후보(약)** | 211120과 동일 논리·동일 제약 |
| 212114 | Surface Coal Mining | 없음 | 기각 | 소수 대형 사업자, 규제 헤비, 솔로 없음 |
| 212115 | Underground Coal Mining | 없음 | 기각 | 동상 |
| 212210 | Iron Ore Mining | 없음 | 기각 | 초대형 자본집약 |
| 212220 | Gold Ore and Silver Ore Mining | 있음(중) — 소규모 광구·플레이서 채굴 취미 커뮤니티 | 기각 | 커뮤니티는 취미(prospecting) 성격이고 상업 사업자 세그먼트가 아님. 한국 시장 부재 |
| 212230 | Copper, Nickel, Lead, and Zinc Mining | 없음 | 기각 | 초대형 자본집약 |
| 212290 | Other Metal Ore Mining | 없음 | 기각 | 잔여 분류, 대형 |
| 212311 | Dimension Stone Mining and Quarrying | 없음 | 기각 | B2B 소수 사업자 |
| 212312 | Crushed and Broken Limestone Mining and Quarrying | 없음 | 기각 | 동상 |
| 212313 | Crushed and Broken Granite Mining and Quarrying | 없음 | 기각 | 동상 |
| 212319 | Other Crushed and Broken Stone Mining and Quarrying | 없음 | 기각 | 잔여 분류 |
| 212321 | Construction Sand and Gravel Mining | 없음 | 기각 | 지역 독점 B2B, 셀프서브 부재 |
| 212322 | Industrial Sand Mining | 없음 | 기각 | 동상 |
| 212323 | Kaolin, Clay, and Ceramic and Refractory Minerals Mining | 없음 | 기각 | 극소 세그먼트 |
| 212390 | Other Nonmetallic Mineral Mining and Quarrying | 없음 | 기각 | 잔여 분류 |
| 213111 | Drilling Oil and Gas Wells | 없음(중장비 계약) | 기각 | 자본집약 계약사, 셀프서브 부재 |
| 213112 | Support Activities for Oil and Gas Operations | 있음(약) | 기각 | 유전 서비스 계약사. 범용 필드서비스 도구로 흡수, 고유 니치 불명 |
| 213113 | Support Activities for Coal Mining | 없음 | 기각 | 극소 세그먼트 |
| 213114 | Support Activities for Metal Mining | 없음 | 기각 | 동상 |
| 213115 | Support Activities for Nonmetallic Minerals (except Fuels) Mining | 없음 | 기각 | 동상 |

**섹터 21 요약**: 21개 점검 / 신규 발굴(강) 0개, 신규 발굴(약) 2개(211120·211130 — 단 한국 시장 부재로 본 프로젝트 하드필터 탈락). 주요 기각 사유: 자본집약·라이선스 규제 산업이라 솔로 셀프서브 오디언스 자체가 구조적으로 존재하지 않음. **편향으로 놓친 오디언스 없음이 확인된 섹터.**

---

## 섹터 22 — 유틸리티 (14개 코드)

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 221111 | Hydroelectric Power Generation | 있음(약) — 마이크로수력 취미 | 기각 | 상업 사업자 세그먼트 극소 |
| 221112 | Fossil Fuel Electric Power Generation | 없음 | 기각 | 대형 발전사, 셀프서브 부재 |
| 221113 | Nuclear Electric Power Generation | 없음 | 기각 | 동상 |
| 221114 | **Solar Electric Power Generation** | **미확인(한국 네이버 카페 존재 추정, 미검증)** | **★신규 후보(중)** | 한국에 **개인 소규모 태양광 발전사업자**가 다수 실재하고 `오늘해`·`하임전자 태양광발전모니터링` 등 **개인 대상 모니터링 앱이 이미 존재**. 한국 시장 제약과도 부합. 단 발화 커뮤니티·지불 의사는 미측정 → 후속 검증 필요 |
| 221115 | Wind Electric Power Generation | 없음 | 기각 | 자본집약, 개인 사업자 슬라이스 극소 |
| 221116 | Geothermal Electric Power Generation | 없음 | 기각 | 동상 |
| 221117 | Biomass Electric Power Generation | 없음 | 기각 | 동상 |
| 221118 | Other Electric Power Generation | 없음 | 기각 | 잔여 분류 |
| 221121 | Electric Bulk Power Transmission and Control | 없음 | 기각 | 규제 독점 |
| 221122 | Electric Power Distribution | 없음 | 기각 | 동상 |
| 221210 | Natural Gas Distribution | 없음 | 기각 | 동상 |
| 221310 | Water Supply and Irrigation Systems | 있음(약) — 소규모 수도사업자 운영자 | 기각 | 미국 한정 공공/조합 조직, 조달 기반 구매. 셀프서브 부적합 |
| 221320 | Sewage Treatment Facilities | 없음 | 기각 | 공공 조달 |
| 221330 | Steam and Air-Conditioning Supply | 없음 | 기각 | 극소 세그먼트 |

**섹터 22 요약**: 14개 점검 / 신규 발굴(중) 1개 — **221114 태양광 개인 발전사업자(한국)**. 주요 기각 사유: 규제 독점·공공조달 구조로 셀프서브 결제 경로 자체가 없음.

---

## 섹터 23 — 건설 (31개 코드)

> 공통 배경: 미국 전문건설 트레이드는 **범용 필드서비스 SaaS(Jobber·Housecall Pro·ServiceTitan·Contractor+·Werx)** 가 이미 전 트레이드를 덮고 있고, 그 위에 **트레이드 전용 도구**(PaintScout $79~99/user/월, GlassBiller, TileForeman, SketchList 3D 등)가 얹혀 있다. 즉 "지불 증거"는 거의 모든 코드에서 확인되지만 동시에 **킬존**이다. 반면 **한국 시장은 이디스·InMag·스케치인 라이트 정도로 공급이 훨씬 얇다** — 본 프로젝트의 한국 시장 제약과 결합하면 여기가 실제 갭이다.

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 236115 | New Single-Family Housing Construction (except For-Sale Builders) | 있음(중) | 기각(포화) | Buildertrend·CoConstruct 등 홈빌더 SaaS 레드오션 |
| 236116 | New Multifamily Housing Construction (except For-Sale Builders) | 있음(약) | 기각 | 대형 시공사 중심, 솔로 셀프서브 아님 |
| 236117 | New Housing For-Sale Builders | 있음(중) | 기각(포화) | 236115와 동일 공급 |
| 236118 | **Residential Remodelers** | **있음(강)** — r/Construction, r/Contractor, 한국은 네이버/다음 인테리어 카페 | **★신규 후보(중, 한국 한정)** | 미국은 포화. 그러나 **한국 소규모 인테리어 시공업체**는 이디스·InMag 등 구형 데스크톱 견적 프로그램과 엑셀에 머물러 있고, 다음 카페에서 견적프로그램 단가 논의가 실제로 오감 = 발화 존재. 한국 슬라이스는 미충족 |
| 236210 | Industrial Building Construction | 없음 | 기각 | 대형 EPC, 조달 기반 |
| 236220 | Commercial and Institutional Building Construction | 있음(약) | 기각 | 동상 |
| 237110 | Water and Sewer Line and Related Structures Construction | 없음 | 기각 | 공공 발주 토목, 셀프서브 부재 |
| 237120 | Oil and Gas Pipeline and Related Structures Construction | 없음 | 기각 | 동상 |
| 237130 | Power and Communication Line and Related Structures Construction | 없음 | 기각 | 동상 |
| 237210 | **Land Subdivision** (택지 개발·랜드 투자) | **있음(강)** — Land Investing Online 커뮤니티, r/landflipping 계열 | **★신규 후보(강, 단 미국 한정)** | **Land Portal(월 $60 미만 + 레코드당 8센트), LandFlip AI, PRYCD** 등 유료 데이터 도구가 실제 결제되고 있음 = 명확한 지불 증거. 솔로 랜드플리퍼가 핵심 오디언스. **단 미국 카운티 데이터 종속 → 한국 시장 제약과 충돌** |
| 237310 | Highway, Street, and Bridge Construction | 없음 | 기각 | 공공 발주 |
| 237990 | Other Heavy and Civil Engineering Construction | 없음 | 기각 | 잔여 분류, 공공 발주 |
| 238110 | Poured Concrete Foundation and Structure Contractors | 있음(중) | 기각(포화) | 범용 필드서비스 SaaS로 흡수 |
| 238120 | Structural Steel and Precast Concrete Contractors | 있음(약) | 기각 | B2B 하청, 셀프서브 얇음 |
| 238130 | Framing Contractors | 있음(중) | 기각(포화) | 동상 |
| 238140 | Masonry Contractors | 있음(중) | **후보(약)** | 벽돌·석공 견적(면적→자재 환산) 니치. 전용 도구 확인 안 됨 → 미충족 가능성 있으나 시장 크기 미측정 |
| 238150 | Glass and Glazing Contractors | **있음(중)** | **후보(중)** | **GlassBiller·Glazier·GlassManager** 등 유리 전용 SaaS가 월 구독으로 실재 = 지불 증거 확실. 단 오토글래스 쪽은 이미 포화 |
| 238160 | Roofing Contractors | **있음(강)** | **기각(킬존)** | AccuLynx·JobNimbus·EagleView 등 자본 투입된 레드오션 |
| 238170 | Siding Contractors | 있음(중) | 기각(포화) | 지붕/외장 SaaS에 흡수 |
| 238190 | Other Foundation, Structure, and Building Exterior Contractors | 미확인 | 기각 | 잔여 분류 |
| 238210 | Electrical Contractors and Other Wiring Installation Contractors | **있음(강)** | 기각(포화) | 범용 + 전기 전용(ServiceTitan 등) 과포화 |
| 238220 | Plumbing, Heating, and Air-Conditioning Contractors | **있음(강)** | **기각(킬존)** | HVAC/배관은 SaaS 격전지 중 최상위 |
| 238290 | Other Building Equipment Contractors | 미확인 | 기각 | 잔여 분류 |
| 238310 | Drywall and Insulation Contractors | 있음(중) | **후보(약)** | 석고보드 물량 산출 니치. 전용 도구 얇음. 시장 크기 미측정 |
| 238320 | Painting and Wall Covering Contractors | **있음(강)** — Painting Contractors Association, "Price. Sell. Paint." 팟캐스트 | **기각(킬존)** | **PaintScout $79~99/user/월**(2025년말 Bolster 인수) + PaintOps·QuoteIQ 등. 지불 증거는 최상급이나 공급도 최상급 |
| 238330 | Flooring Contractors | **있음(중)** | **후보(중)** | Conx·Houzz Pro 등 takeoff 도구 존재하나 **솔로 대상 저가 셀프서브 슬라이스는 상대적으로 얇음**. 한국 시장은 사실상 공백 |
| 238340 | Tile and Terrazzo Contractors | **있음(중)** | **후보(중)** | TileForeman·QuoteIQ 등 타일 전용 견적 도구 실재 = 지불 증거. 미국은 경쟁 시작 단계, 한국은 공백 |
| 238350 | **Finish Carpentry Contractors** (캐비닛·조작 목공) | **있음(강)** — WOODWEB, LumberJocks, Sawmill Creek, Woodworking Talk, FineWoodworking | **★신규 후보(강)** | **SketchList 3D**(소형 샵 대상 유료), Mozaik/Cabinet Vision(고가·복잡, 소형 샵엔 과함), Cabinet Planner 등. 포럼에서 **"소형 샵용 적정 가격 도구가 없다"는 발화가 반복** = 전형적 언더서브드. 비-디지털 오디언스인데 이미 결제 중 |
| 238390 | Other Building Finishing Contractors | 미확인 | 기각 | 잔여 분류 |
| 238910 | Site Preparation Contractors | 있음(중) | 기각(포화) | 굴착/토공은 범용 장비·필드서비스 SaaS로 흡수 |
| 238990 | All Other Specialty Trade Contractors | 미확인 | 기각 | 잔여 분류 |

**섹터 23 요약**: 31개 점검 / 신규 발굴(강) 2개 — 237210 랜드 투자(미국 한정), 238350 마감목공·캐비닛 샵. 신규 발굴(중) 4개 — 236118 한국 인테리어 시공, 238150 유리·글레이징, 238330 바닥, 238340 타일. 주요 기각 사유: (a) 공공 발주/조달 구조라 셀프서브 결제 경로 없음, (b) 지붕·배관·HVAC·도장처럼 자본이 투입된 킬존, (c) 잔여("Other/All Other") 분류라 고유 오디언스 부재.
