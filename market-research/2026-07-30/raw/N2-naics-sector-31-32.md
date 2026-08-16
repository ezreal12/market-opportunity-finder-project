# N2 — NAICS 섹터 31·32 (제조업) 편향제거 교차검증

**상태: 완료**
작성일: 2026-07-31
대상: NAICS 2022 6자리 코드 중 31xxxx·32xxxx 전부 = **165개**
소스 파일: `.claude/skills/market-opportunity-finder/references/data/naics-2022-6digit.csv`

판정 기준: "이 업종에 **온라인으로 모이는 커뮤니티**가 있고, **이미 전용 도구/서비스에 돈을 쓰는** 솔로 셀프서브 오디언스로 발전할 여지가 있는가?"

---

## 총괄 요약

| 배치 | 범위 | 점검 코드 | 오디언스 후보 | 기각 |
|---|---|---|---|---|
| 1 | 311 식품 | 42 | 8 (강4 / 약4) | 34 |
| 2 | 312 음료·담배 + 313~316 섬유·의류·가죽 | 27 | 13 (강5 / 중2 / 약6) | 14 |
| 3 | 321 목재 + 322 종이 + 323 인쇄 + 324 석유 | 32 | 7 (강3 / 약4) | 25 |
| 4 | 325 화학 | 30 | 3 (강2 / 약1) | 27 |
| 5 | 326 플라스틱·고무 + 327 비금속광물 | 34 | 4 (강3 / 중1) | 30 |
| **합계** | **31·32 전체** | **165** | **35 (강17 / 중3 / 약15)** | **130** |

### 주요 기각 사유 분포 (130개)
| 사유 | 개수 |
|---|---|
| 공장형·장치 산업 — 솔로/1인 사업자 자체가 존재 불가 | 96 |
| 커뮤니티는 있으나 **전용 유료도구 지불 증거 미확인** | 18 |
| 규제 진입장벽 극단(제약·폭발물·담배·농약 등) | 8 |
| 잔여("All Other") 분류로 오디언스 특정 불가 | 8 |

---

## ★ 신규 발굴 유망 후보 (강 판정 17개 — 지불 증거 확인됨)

지불 증거가 **구체적 제품명 + 가격**으로 확인된 것만 강 판정.

| NAICS | 오디언스 | 확인된 지불 증거 | 비고 |
|---|---|---|---|
| 311811 | 홈베이커·코티지 베이커리 | CakeBoss $15~25/월, Bakesy, My Custom Bakes | CakeCentral 포럼 |
| 311920 | 커피 마이크로 로스터 | Cropster £50~/월, CAFE €39/월, Firescope(한·일·아시아 소형 로스터 3,000곳) | **한국 시장 실재 확인** |
| 311941 | 핫소스·소스 소상공 | ReciPal, KitchenSync $14.99/월, FoodLabelMaker | FDA 영양성분 라벨 schlep |
| 311999 | 코티지푸드 제작자 전반 | 위와 동일 | 주별 상이 규제 |
| 312120 | 나노브루어리·홈브루어 | Brewfather $2/월, Ekos, TTB Tamer(600+사) | HomebrewTalk |
| 312130 | 소형 와이너리 | InnoVint(2,000+ 브랜드, 셋업 $500+), ShipCompliant | 가격 비공개=세일즈형 |
| 312140 | 크래프트 증류소 | Ekos, Barrel Clarity, TTB Tamer | ACSA 협회 |
| 313220 | 머신자수 디지타이저 | Hatch $1.50/일 구독, Embrilliance, Embird | FB 그룹 수천명 |
| 315250 | 인디 의류 브랜드 | Techpacker, Rechain $49/user/월 | 테크팩·PLM |
| 321918 | 소형 목공소·밀워크 | Mozaik $95~295/월, CabinetSense 월구독 | WOODWEB |
| 323111 | 소형 상업 인쇄소 | Printavo 월구독 | — |
| 323113 | 스크린프린팅 샵 | Printavo(창업자가 스크린프린터) | 킬존 의심 |
| 325611 | 인디 비누 제작자 | SoapMaker 3, Craftybase, FormulaLedger $19/월(+MoCRA $39) | Modern Soapmaking |
| 325620 | 인디 스킨케어·뷰티 브랜드 | Cosmetri, Ardent Seller, Formulator Online, CosmaComply | **MoCRA(2022) 신규 규제 = 신선한 schlep** |
| **326199** | **3D 프린팅 프린트팜 운영자** | **AutoFarm3D(3DQue) 정액 구독, Printago** | **가장 온라인 결집도 높은 신규 발굴** |
| 327110 | 스튜디오 도예가 | Insight-Live(Digitalfire 유료), GlazeSimulator, PotterPal | Glazy 커뮤니티 |
| 327991 | 카운터탑 가공업체 | Moraware $200~400+/월(북미 2,600샵), Slabsmith $100~300/월 | 킬존 의심(과점) |

### 편향제거 관점 핵심 소견
1. **제조업이라고 전부 오프라인이 아니다.** 165개 중 35개(21%)에서 온라인 결집 오디언스가 확인됐고, 17개는 이미 유료 SaaS를 쓰고 있다. slofile·마켓플레이스 기반 발굴이 놓치기 쉬운 층(주류 3종·도예·카운터탑·목공)이 실제로 존재.
2. **규제 준수(compliance)가 반복 페인 패턴이다.** TTB(주류 3코드), FDA 영양성분(311941/311999), MoCRA(325611/325620) — 규제가 신설·복잡할수록 지불 의사가 높다. **325620의 MoCRA는 2022년 신설로 가장 신선함.**
3. **한국 시장 적합성은 대부분 낮다.** 강 판정 17개 중 다수가 미국 연방규제(TTB·FDA·MoCRA) 의존이라 한국 한정 프로젝트에는 부적합. **한국 시장 근거가 확인된 것은 311920(커피 로스터, Firescope가 한·일·아시아 소형 로스터 3,000곳 서빙)이 유일.**
4. **범위 밖 인계 필요**: 321918 조사 중 **337110(Wood Kitchen Cabinet Mfg, 섹터 33)** 이 캐비닛 SW 지불층의 핵심 코드로 확인됨. 섹터 33 담당에게 전달 필요. 양초 제작자(FormulaLedger·Craftybase 지불층)도 325998 또는 **339999(섹터 33)** 로 분류될 수 있어 확인 필요.

---

## 배치 1 — 311xxx 식품 제조 (42개)

| NAICS | 제목 | 온라인커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 311111 | Dog and Cat Food Manufacturing | 미확인 | 기각 | 코티지 펫트릿 제작자 세그먼트 존재 가능하나 전용 도구 지불 증거 미확인 |
| 311119 | Other Animal Food Manufacturing | 없음 | 기각 | 사료 공장 설비 산업, 솔로 오디언스 없음 |
| 311211 | Flour Milling | 없음 | 기각 | 대규모 제분 설비 산업 |
| 311212 | Rice Milling | 없음 | 기각 | 대규모 설비 산업 |
| 311213 | Malt Manufacturing | 없음 | 기각 | B2B 원료 공급, 소수 대형 사업자 |
| 311221 | Wet Corn Milling and Starch Mfg | 없음 | 기각 | 장치 산업 |
| 311224 | Soybean and Other Oilseed Processing | 없음 | 기각 | 장치 산업 |
| 311225 | Fats and Oils Refining and Blending | 없음 | 기각 | 장치 산업 |
| 311230 | Breakfast Cereal Manufacturing | 없음 | 기각 | 대기업 과점 |
| 311313 | Beet Sugar Manufacturing | 없음 | 기각 | 장치 산업 |
| 311314 | Cane Sugar Manufacturing | 없음 | 기각 | 장치 산업 |
| 311340 | Nonchocolate Confectionery Mfg | 미확인 | 기각 | 코티지 캔디 제작자 존재하나 전용 SW 지불 증거 미확인 (라벨링은 311999로 통합 판단) |
| 311351 | Chocolate/Confectionery from Cacao Beans | 있음 | **오디언스후보(약)** | bean-to-bar 마이크로 초콜릿 제작자 커뮤니티 존재. 단 전용 유료도구 미확인 |
| 311352 | Confectionery Mfg from Purchased Chocolate | 있음 | **오디언스후보(약)** | 쇼콜라티에·커스텀 초콜릿 소상공. 주문관리는 311811 베이커리 도구와 중첩 |
| 311411 | Frozen Fruit, Juice, Vegetable Mfg | 없음 | 기각 | 콜드체인 설비 필요, 솔로 불가 |
| 311412 | Frozen Specialty Food Mfg | 없음 | 기각 | 설비 산업 |
| 311421 | Fruit and Vegetable Canning | 미확인 | 기각 | 홈캐닝 커뮤니티는 취미(비사업). 상업 캐닝은 설비·FDA 규제 장벽 |
| 311422 | Specialty Canning | 미확인 | 기각 | 위와 동일 |
| 311423 | Dried and Dehydrated Food Mfg | 미확인 | 기각 | 소규모 육포·건조과일 제작자 존재하나 전용 도구 지불 증거 미확인 |
| 311511 | Fluid Milk Manufacturing | 없음 | 기각 | 낙농 설비 산업 |
| 311512 | Creamery Butter Manufacturing | 없음 | 기각 | 설비 산업 |
| 311513 | Cheese Manufacturing | 있음 | **오디언스후보(약)** | 아티산 치즈메이커 온라인 포럼 존재. 배치·숙성 기록 니즈 있으나 유료도구 미확인 |
| 311514 | Dry, Condensed, Evaporated Dairy | 없음 | 기각 | 장치 산업 |
| 311520 | Ice Cream and Frozen Dessert Mfg | 미확인 | 기각 | 소형 젤라또 가게는 소매(722)에 가까움 |
| 311611 | Animal (except Poultry) Slaughtering | 없음 | 기각 | 규제·설비 중심 B2B |
| 311612 | Meat Processed from Carcasses | 미확인 | 기각 | 소형 정육·샤퀴테리 존재하나 온라인 셀프서브 지불 증거 미확인 |
| 311613 | Rendering and Meat Byproduct | 없음 | 기각 | 장치 산업 |
| 311615 | Poultry Processing | 없음 | 기각 | 장치 산업 |
| 311710 | Seafood Product Preparation | 없음 | 기각 | 항만·설비 기반, 온라인 커뮤니티 미형성 |
| **311811** | **Retail Bakeries** | **있음(강)** | **★오디언스후보(강)** | CakeCentral 포럼 활발. **CakeBoss $15~25/월, Bakesy, My Custom Bakes** 등 홈베이커 전용 유료 SaaS 다수 = 지불 증거 확인 |
| 311812 | Commercial Bakeries | 없음 | 기각 | 공장형 B2B |
| 311813 | Frozen Cakes/Pies/Pastries Mfg | 없음 | 기각 | 공장형 B2B |
| 311821 | Cookie and Cracker Manufacturing | 없음 | 기각 | 공장형 B2B (소규모는 311811에 흡수) |
| 311824 | Dry Pasta, Dough, Flour Mixes | 미확인 | 기각 | 소형 생파스타 제조 존재하나 전용 도구 미확인 |
| 311830 | Tortilla Manufacturing | 없음 | 기각 | 설비형 B2B |
| 311911 | Roasted Nuts and Peanut Butter Mfg | 미확인 | 기각 | 소형 너트버터 브랜드는 311999 라벨링 니즈에 흡수 |
| 311919 | Other Snack Food Manufacturing | 미확인 | 기각 | 위와 동일 |
| **311920** | **Coffee and Tea Manufacturing** | **있음(강)** | **★오디언스후보(강)** | 마이크로 로스터 대형 커뮤니티. **Cropster(월 £50~, CAFE €39/월/머신), Artisan, Firescope(한·일·아시아 소형 로스터 3,000곳)** = 지불 증거 확인. **한국 시장 존재 명시됨** |
| 311930 | Flavoring Syrup and Concentrate Mfg | 미확인 | 기각 | B2B 원료 공급 중심 |
| **311941** | **Mayonnaise, Dressing, Prepared Sauce Mfg** | **있음(강)** | **★오디언스후보(강)** | 핫소스 소상공 커뮤니티(TheHotPepper 포럼). **ReciPal, KitchenSync($14.99/월), FoodLabelMaker** = FDA 영양성분 라벨/원가계산 유료 SaaS 지불 증거 확인 |
| 311942 | Spice and Extract Manufacturing | 있음 | **오디언스후보(약)** | 소형 스파이스 블렌더. 라벨링 니즈는 311941/311999와 동일 도구로 커버 |
| **311999** | **All Other Miscellaneous Food Mfg** | **있음(강)** | **★오디언스후보(강)** | 코티지푸드(주별 상이한 규제) 제작자 전반. 위 라벨링·원가 SaaS의 실질 타겟 |

**배치 1 소계**: 42개 점검 / 후보 8개(강 4 + 약 4) / 주요 기각 사유 = 장치·공장 산업으로 솔로 사업자 부재(24개), 커뮤니티는 있으나 전용 유료도구 지불 증거 미확인(10개)

---

## 배치 2 — 312xxx 음료·담배 (8개) + 313~316 섬유·의류·가죽 (19개) = 27개

| NAICS | 제목 | 온라인커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 312111 | Soft Drink Manufacturing | 미확인 | 기각 | 소형 크래프트 소다·콤부차 존재하나 전용 유료도구 미확인 |
| 312112 | Bottled Water Manufacturing | 없음 | 기각 | 설비·유통 산업 |
| 312113 | Ice Manufacturing | 없음 | 기각 | 설비·지역 유통 |
| **312120** | **Breweries** | **있음(강)** | **★오디언스후보(강)** | HomebrewTalk·The Homebrew Forum 등 대형 포럼. **Brewfather(월 $2 구독), Ekos, TTB Tamer(600+ 크래프트 주류 업체)** = 지불 증거 확인. 홈브루어→나노브루어리 전환 경로 명확 |
| **312130** | **Wineries** | **있음** | **★오디언스후보(강)** | **InnoVint(2,000+ 와인 브랜드, 소기업 리뷰 100%, 셋업비 $500+), Sovos ShipCompliant, TTB Tamer** = 지불 증거 확인. 단 가격 비공개=엔터프라이즈 세일즈형(셀프서브 아님) |
| **312140** | **Distilleries** | **있음** | **★오디언스후보(강)** | ACSA(미국크래프트증류협회) + **Ekos, Barrel Clarity, TTB Tamer** = TTB 규제보고 schlep에 이미 지불. 크래프트 증류소는 소규모 다수 |
| 312230 | Tobacco Manufacturing | 없음 | 기각 | 규제 진입장벽 극단, 대기업 과점 |
| 313110 | Fiber, Yarn, and Thread Mills | 있음 | **오디언스후보(약)** | 인디 염색사·핸드스피너 커뮤니티(Ravelry) 존재. 전용 사업도구는 315120과 중첩 |
| **313210** | **Broadwoven Fabric Mills** | **있음** | **오디언스후보(중)** | 핸드위버 길드(HGA)·School of Weaving 포럼. **Fiberworks PCW(유료), Handweaving.net(구독)** = 지불 증거. 단 취미/직업 경계 모호 |
| **313220** | **Narrow Fabric Mills and Schiffli Machine Embroidery** | **있음(강)** | **★오디언스후보(강)** | 머신자수 디지타이징 대형 커뮤니티(Hatch Academy, FB 그룹 수천명). **Hatch(일 $1.50 구독), Embrilliance, Embird** = 지불 증거 확인 |
| 313230 | Nonwoven Fabric Mills | 없음 | 기각 | 장치 산업 |
| 313240 | Knit Fabric Mills | 미확인 | 기각 | 소형 니트 밀은 315120에 흡수 판단 |
| 313310 | Textile and Fabric Finishing Mills | 미확인 | 기각 | 천연염색 커뮤니티는 있으나 사업형 유료도구 미확인 |
| 313320 | Fabric Coating Mills | 없음 | 기각 | B2B 장치 산업 |
| 314110 | Carpet and Rug Mills | 있음 | **오디언스후보(약)** | 터프팅 붐(TikTok 기반, tuftinggun.com 매출 600%↑), Tuft the World 등 커뮤니티 허브 존재. 단 전용 SaaS 지불 증거 미확인 |
| 314120 | Curtain and Linen Mills | 미확인 | 기각 | 커스텀 드레이퍼리 워크룸 세그먼트 존재 가능하나 미확인 |
| 314910 | Textile Bag and Canvas Mills | 미확인 | 기각 | 소형 가방 제작자는 315990/316990과 중첩 |
| 314994 | Rope, Cordage, Twine, Tire Cord Mills | 없음 | 기각 | B2B 장치 산업 |
| 314999 | All Other Misc Textile Product Mills | 미확인 | 기각 | 잔여 분류, 특정 오디언스 불명확 |
| **315120** | **Apparel Knitting Mills** | **있음(강)** | **오디언스후보(중)** | Ravelry = 세계 최대 섬유공예 커뮤니티. 니트 패턴 디자이너가 사업자로 활동. 단 "밀(공장)"보다 패턴 판매업에 가까워 코드 정합성 낮음 |
| 315210 | Cut and Sew Apparel Contractors | 있음 | **오디언스후보(약)** | 봉제 하청. 온라인 결집도는 브랜드측(315250)이 높음 |
| **315250** | **Cut and Sew Apparel Mfg (except Contractors)** | **있음(강)** | **★오디언스후보(강)** | 인디 의류 브랜드 커뮤니티. **Techpacker, Rechain($49/user/월)** 등 테크팩·PLM 유료 SaaS = 지불 증거 확인 |
| 315990 | Apparel Accessories and Other Apparel Mfg | 있음 | **오디언스후보(약)** | 소품 제작 인디 브랜드. 도구 니즈는 315250에 흡수 |
| 316110 | Leather and Hide Tanning and Finishing | 없음 | 기각 | 화학·설비 산업, 환경규제 |
| 316210 | Footwear Manufacturing | 있음 | **오디언스후보(약)** | 수제화 제작 커뮤니티 존재하나 규모 작고 유료도구 미확인 |
| 316990 | Other Leather and Allied Product Mfg | 있음 | **오디언스후보(약)** | 레더크래프트 커뮤니티 대형(취미 다수). 사업형 전용도구 미확인 |

**배치 2 소계**: 27개 점검 / 후보 13개(강 5 + 중 2 + 약 6) / 주요 기각 사유 = 장치 산업(9개), 커뮤니티 미확인 또는 상위 코드에 흡수(5개)

---

## 배치 3 — 321 목재(13) + 322 종이(10) + 323 인쇄(4) + 324 석유·석탄(5) = 32개

| NAICS | 제목 | 온라인커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 321113 | Sawmills | 있음(강) | **오디언스후보(약)** | ForestryForum·SawmillCreek 등 활발한 포럼, 포터블 제재소 1인 사업자 다수. 단 **전용 SW 지불 증거 확인 실패**("소프트웨어 정보 없음") |
| 321114 | Wood Preservation | 없음 | 기각 | 화학처리 설비 산업 |
| 321211 | Hardwood Veneer and Plywood Mfg | 없음 | 기각 | 공장형 B2B |
| 321212 | Softwood Veneer and Plywood Mfg | 없음 | 기각 | 공장형 B2B |
| 321215 | Engineered Wood Member Mfg | 없음 | 기각 | 공장형 B2B |
| 321219 | Reconstituted Wood Product Mfg | 없음 | 기각 | 장치 산업 |
| 321911 | Wood Window and Door Manufacturing | 있음 | **오디언스후보(약)** | WOODWEB 포럼 존재. 도구 니즈는 321918/337110과 중첩 |
| 321912 | Cut Stock, Resawing Lumber, and Planing | 미확인 | 기각 | B2B 중간가공 |
| **321918** | **Other Millwork (including Flooring)** | **있음(강)** | **★오디언스후보(강)** | WOODWEB 캐비닛메이킹 포럼·SawmillCreek·CAMheads. **Mozaik(월 $95~295 구독), CabinetSense(월 구독)** = 소형 목공소의 명확한 지불 증거. ※핵심 코드 337110(Wood Kitchen Cabinet)은 섹터 33이라 본 조사 범위 밖 — **33 담당에게 인계 필요** |
| 321920 | Wood Container and Pallet Mfg | 없음 | 기각 | 저마진 B2B 물류자재 |
| 321991 | Manufactured (Mobile) Home Mfg | 없음 | 기각 | 대형 설비·인허가 산업 |
| 321992 | Prefabricated Wood Building Mfg | 있음 | **오디언스후보(약)** | 타이니하우스·셰드 빌더 커뮤니티 존재 추정. 전용 유료도구 미확인 |
| 321999 | All Other Misc Wood Product Mfg | 미확인 | 기각 | 잔여 분류 |
| 322110 | Pulp Mills | 없음 | 기각 | 초대형 장치 산업 |
| 322120 | Paper Mills | 없음 | 기각 | 초대형 장치 산업 |
| 322130 | Paperboard Mills | 없음 | 기각 | 초대형 장치 산업 |
| 322211 | Corrugated and Solid Fiber Box Mfg | 없음 | 기각 | 공장형 B2B |
| 322212 | Folding Paperboard Box Mfg | 없음 | 기각 | 공장형 B2B |
| 322219 | Other Paperboard Container Mfg | 없음 | 기각 | 공장형 B2B |
| 322220 | Paper Bag and Coated/Treated Paper Mfg | 없음 | 기각 | 공장형 B2B |
| 322230 | Stationery Product Manufacturing | 있음 | **오디언스후보(약)** | 인디 문구·플래너 스티커 제작자 Etsy 대량 존재(STICKII 등 구독 박스). 단 **제작자용 유료 SW는 확인 실패** — 지불은 소비자측 구독뿐 |
| 322291 | Sanitary Paper Product Mfg | 없음 | 기각 | 대기업 과점 |
| 322299 | All Other Converted Paper Product Mfg | 미확인 | 기각 | 잔여 분류 |
| **323111** | **Commercial Printing (except Screen and Books)** | **있음** | **★오디언스후보(강)** | 소형 인쇄소 대상 **Printavo(월 구독제, 스크린프린터 창업자가 개발)**, DecoNetwork 등 = 지불 증거 |
| **323113** | **Commercial Screen Printing** | **있음(강)** | **★오디언스후보(강)** | 스크린프린팅 소형샵 = Printavo의 핵심 타겟(견적·스케줄·승인·결제). 자수·DTG·사인샵까지 동일 오디언스. **이미 잘 서빙됨=킬존 가능성 높음** |
| 323117 | Books Printing | 없음 | 기각 | 공장형 B2B (자가출판 오디언스는 출판업 511로 분류) |
| 323120 | Support Activities for Printing | 미확인 | 기각 | 하청 서비스, 결집 커뮤니티 불명확 |
| 324110 | Petroleum Refineries | 없음 | 기각 | 초대형 장치 산업 |
| 324121 | Asphalt Paving Mixture and Block Mfg | 없음 | 기각 | 장치 산업 |
| 324122 | Asphalt Shingle and Coating Materials Mfg | 없음 | 기각 | 장치 산업 |
| 324191 | Petroleum Lubricating Oil and Grease Mfg | 없음 | 기각 | 장치 산업 |
| 324199 | All Other Petroleum and Coal Products Mfg | 없음 | 기각 | 장치 산업 |

**배치 3 소계**: 32개 점검 / 후보 7개(강 3 + 약 4) / 주요 기각 사유 = 장치·공장 산업(20개), 잔여분류·커뮤니티 미확인(5개)

---

## 배치 4 — 325xxx 화학 (30개)

| NAICS | 제목 | 온라인커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 325110 | Petrochemical Manufacturing | 없음 | 기각 | 초대형 장치 산업 |
| 325120 | Industrial Gas Manufacturing | 없음 | 기각 | 장치 산업 |
| 325130 | Synthetic Dye and Pigment Mfg | 없음 | 기각 | B2B 화학. (천연염색 소상공은 313310에서 이미 검토) |
| 325180 | Other Basic Inorganic Chemical Mfg | 없음 | 기각 | 장치 산업 |
| 325193 | Ethyl Alcohol Manufacturing | 없음 | 기각 | 연료용 에탄올 대형 플랜트 (크래프트 증류는 312140) |
| 325194 | Cyclic Crude, Intermediate, Gum/Wood Chemical | 없음 | 기각 | 장치 산업 |
| 325199 | All Other Basic Organic Chemical Mfg | 없음 | 기각 | 장치 산업 |
| 325211 | Plastics Material and Resin Mfg | 없음 | 기각 | 장치 산업 |
| 325212 | Synthetic Rubber Manufacturing | 없음 | 기각 | 장치 산업 |
| 325220 | Artificial and Synthetic Fibers/Filaments | 없음 | 기각 | 장치 산업 |
| 325311 | Nitrogenous Fertilizer Mfg | 없음 | 기각 | 장치 산업 |
| 325312 | Phosphatic Fertilizer Mfg | 없음 | 기각 | 장치 산업 |
| 325314 | Fertilizer (Mixing Only) Mfg | 없음 | 기각 | B2B 배합업 |
| 325315 | Compost Manufacturing | 미확인 | 기각 | 소규모 퇴비 사업자 커뮤니티 미확인 |
| 325320 | Pesticide and Other Agricultural Chemical Mfg | 없음 | 기각 | 등록규제 진입장벽 극단 |
| 325411 | Medicinal and Botanical Manufacturing | 있음 | **오디언스후보(약)** | 허벌리스트·소형 보충제 브랜드 존재. 규제도구는 325620 계열과 중첩 |
| 325412 | Pharmaceutical Preparation Mfg | 없음 | 기각 | GMP·FDA 승인 진입장벽 극단 |
| 325413 | In-Vitro Diagnostic Substance Mfg | 없음 | 기각 | 규제 진입장벽 극단 |
| 325414 | Biological Product (except Diagnostic) Mfg | 없음 | 기각 | 규제 진입장벽 극단 |
| 325510 | Paint and Coating Manufacturing | 미확인 | 기각 | 소형 아티스트 물감 브랜드 존재 가능하나 미확인 |
| 325520 | Adhesive Manufacturing | 없음 | 기각 | B2B 화학 |
| **325611** | **Soap and Other Detergent Manufacturing** | **있음(강)** | **★오디언스후보(강)** | 인디 비누 제작자 대형 커뮤니티(Modern Soapmaking, Making Soap Cosmetics & Candles 매거진 27년). **SoapMaker 3, Craftybase, FormulaLedger(월 $19~, MoCRA 모듈 +$39), Formulator Online, Ardent Seller** = 지불 증거 다수 |
| 325612 | Polish and Other Sanitation Good Mfg | 미확인 | 기각 | 소형 클리닝 제품 브랜드 미확인 |
| 325613 | Surface Active Agent Manufacturing | 없음 | 기각 | B2B 화학 원료 |
| **325620** | **Toilet Preparation Manufacturing** | **있음(강)** | **★오디언스후보(강)** | 인디 뷰티/스킨케어 브랜드. **MoCRA(2022) 규제 신설 = 신선한 schlep**. Cosmetri, Ardent Seller, Formulator Online, FormulaLedger, CosmaComply 등 이미 지불. Beauty Independent 등 업계 매체 = 결집 채널 |
| 325910 | Printing Ink Manufacturing | 없음 | 기각 | B2B 화학 |
| 325920 | Explosives Manufacturing | 없음 | 기각 | 규제·라이선스 극단 |
| 325991 | Custom Compounding of Purchased Resins | 없음 | 기각 | B2B 수탁가공 |
| 325992 | Photographic Film/Paper/Chemical/Toner Mfg | 미확인 | 기각 | 아날로그 사진 부흥 커뮤니티는 있으나 제조업체는 소수 대기업 |
| 325998 | All Other Misc Chemical Product Mfg | 미확인 | 기각 | 잔여 분류. **양초 제작자(FormulaLedger·Craftybase 지불층)가 여기 또는 339999로 분류될 수 있음 — 별도 확인 필요** |

**배치 4 소계**: 30개 점검 / 후보 3개(강 2 + 약 1) / 주요 기각 사유 = 장치 산업(17개), 규제 진입장벽 극단(5개), 커뮤니티 미확인(5개)

---

## 배치 5 — 326 플라스틱·고무 (16개) + 327 비금속광물 (18개) = 34개

| NAICS | 제목 | 온라인커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 326111 | Plastics Bag and Pouch Mfg | 없음 | 기각 | 공장형 B2B |
| 326112 | Plastics Packaging Film and Sheet Mfg | 없음 | 기각 | 공장형 B2B |
| 326113 | Unlaminated Plastics Film and Sheet Mfg | 없음 | 기각 | 공장형 B2B |
| 326121 | Unlaminated Plastics Profile Shape Mfg | 없음 | 기각 | 공장형 B2B |
| 326122 | Plastics Pipe and Pipe Fitting Mfg | 없음 | 기각 | 공장형 B2B |
| 326130 | Laminated Plastics Plate/Sheet/Shape Mfg | 없음 | 기각 | 공장형 B2B |
| 326140 | Polystyrene Foam Product Mfg | 없음 | 기각 | 공장형 B2B |
| 326150 | Urethane and Other Foam Product Mfg | 없음 | 기각 | 공장형 B2B |
| 326160 | Plastics Bottle Manufacturing | 없음 | 기각 | 공장형 B2B |
| 326191 | Plastics Plumbing Fixture Mfg | 없음 | 기각 | 공장형 B2B |
| **326199** | **All Other Plastics Product Manufacturing** | **있음(강)** | **★오디언스후보(강) — 신규 발굴** | **3D 프린팅 프린트팜 운영자**(Etsy 셀러·부업 → 서비스뷰로). **AutoFarm3D(3DQue) 정액 구독, Printago(클라우드 슬라이싱·주문 자동화)** = 지불 증거 확인. 온라인 결집도 최상급(Reddit·Discord·Etsy). ※NAICS 코드 정합성은 다소 느슨(일부는 서비스업 분류) |
| 326211 | Tire Manufacturing (except Retreading) | 없음 | 기각 | 초대형 장치 산업 |
| 326212 | Tire Retreading | 없음 | 기각 | 지역 설비 서비스업 |
| 326220 | Rubber and Plastics Hoses and Belting Mfg | 없음 | 기각 | 공장형 B2B |
| 326291 | Rubber Product Mfg for Mechanical Use | 없음 | 기각 | 공장형 B2B |
| 326299 | All Other Rubber Product Mfg | 미확인 | 기각 | 잔여 분류 |
| **327110** | **Pottery, Ceramics, and Plumbing Fixture Mfg** | **있음(강)** | **★오디언스후보(강)** | 스튜디오 도예가. Glazy·ClayArtists.org·cone6pots 등 커뮤니티 다수. **Insight-Live(Digitalfire 유료 멤버십), GlazeSimulator, PotterPal** = 유약 계산·가마 기록 유료도구 지불 증거 |
| 327120 | Clay Building Material and Refractories Mfg | 없음 | 기각 | 공장형 B2B |
| 327211 | Flat Glass Manufacturing | 없음 | 기각 | 초대형 장치 산업 |
| **327212** | **Other Pressed and Blown Glass and Glassware Mfg** | **있음(강)** | **오디언스후보(중)** | 램프워크·핫글라스 커뮤니티 다수(ISGB, LampworkEtc, WetCanvas, Warm Glass). 판매 사업 논의 활발. 단 **전용 유료 SW 지불 증거 미확인** — 페인은 판매채널·가격책정 쪽 |
| 327213 | Glass Container Manufacturing | 없음 | 기각 | 공장형 B2B |
| 327215 | Glass Product Mfg Made of Purchased Glass | 미확인 | 기각 | 스테인드글라스 공방 존재 가능하나 유료도구 미확인 |
| 327310 | Cement Manufacturing | 없음 | 기각 | 초대형 장치 산업 |
| 327320 | Ready-Mix Concrete Manufacturing | 없음 | 기각 | 지역 설비·물류 산업 |
| 327331 | Concrete Block and Brick Mfg | 없음 | 기각 | 공장형 B2B |
| 327332 | Concrete Pipe Manufacturing | 없음 | 기각 | 공장형 B2B |
| 327390 | Other Concrete Product Mfg | 미확인 | 기각 | 소형 콘크리트 가구·데코 제작자 존재 가능하나 미확인 |
| 327410 | Lime Manufacturing | 없음 | 기각 | 장치 산업 |
| 327420 | Gypsum Product Manufacturing | 없음 | 기각 | 장치 산업 |
| 327910 | Abrasive Product Manufacturing | 없음 | 기각 | B2B 장치 산업 |
| **327991** | **Cut Stone and Stone Product Manufacturing** | **있음** | **★오디언스후보(강)** | 카운터탑 가공업체(3인 소형샵 포함). **Moraware(월 $200~400+, 북미 2,600+ 샵), Slabsmith(월 $100~300 추가)** = 강력한 지불 증거. 다만 **이미 과점 서빙 = 킬존 가능성 높음** |
| 327992 | Ground or Treated Mineral and Earth Mfg | 없음 | 기각 | B2B 장치 산업 |
| 327993 | Mineral Wool Manufacturing | 없음 | 기각 | 장치 산업 |
| 327999 | All Other Misc Nonmetallic Mineral Product Mfg | 미확인 | 기각 | 잔여 분류 |

**배치 5 소계**: 34개 점검 / 후보 4개(강 3 + 중 1) / 주요 기각 사유 = 공장형 B2B·장치 산업(26개), 잔여분류·미확인(4개)

