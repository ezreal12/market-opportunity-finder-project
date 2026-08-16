# N3 — NAICS 섹터 33 (제조업) 편향제거 교차검증

**상태: 완료**
**대상: 2자리 코드 33으로 시작하는 6자리 NAICS 2022 코드 181개 전부 (누락 없음)**
**작성일: 2026-07-31**

판정 기준: "이 업종에 온라인으로 모이는 커뮤니티가 있고, 이미 전용 도구/서비스에 돈을 쓰는 솔로 셀프서브 오디언스로 발전할 여지가 있는가?"

## 요약

| 항목 | 값 |
|---|---|
| 점검한 코드 수 | **181 / 181 (100%)** |
| 오디언스 후보 판정 | **17개 코드** (중복 오디언스 통합 시 **실질 11개 세그먼트**) |
| 그중 지불 증거까지 확인된 최상위 | **4개** — 339116 치과기공소, 339950 간판제작, 332710 기계가공 shop, 336991 커스텀 자전거 프레임빌더 |
| 기각 | 164개 |
| WebSearch 실측 수행 | 6회 (각 상위 후보군 검증) |

**주요 기각 사유 분포**

| 기각 사유 | 해당 코드 수(개략) | 설명 |
|---|---|---|
| 자본집약 → 솔로 사업자 자체가 부재 | 약 70 | 제철·제련·주조·반도체·조선·철도 등. 최소 설비 투자가 수십억 이상 |
| B2B 자본재 → 조달팀 구매, 셀프서브 결제 불성립 | 약 55 | 산업기계 333 계열 대부분, 밸브·펌프·컨베이어 등 |
| 커뮤니티는 있으나 **제조사가 아닌 사용자·시공·수리 오디언스** (섹터 오분류) | 약 15 | 용접(333992→238), 승강기(333921), HVAC(333415), 가전수리(335220), PLC 자동화(334513), 인디 레이블(334610) |
| 인증·규제 장벽(KC/UL, 의료기기 인허가, 방산, 총기) | 약 15 | 335 전기장비 전반, 334510/336414-419/332992-994 |
| "All Other / Miscellaneous" 잡화 코드 → 세그먼트 정의 불가 | 8 | 332999, 333248, 333998, 334419, 334519, 335999, 336999, 339999 |
| 상위 후보 오디언스에 **흡수**(독립 커뮤니티 없음) | 약 8 | 금형·치공구(333511/514/515) → Practical Machinist로 흡수, 332721 등 |
| 한국 시장 하드필터 위반(총기·방산·시장 부재) | 6 | 332992, 332993, 332994, 336414, 336415, 336992 |

**⚠️ 이 슬라이스가 드러낸 구조적 편향**
기존 오디언스 발굴(slofile·마켓플레이스·서브레딧)은 **자체 도메인 포럼(vBulletin/XenForo/Discourse)에 모여 있고 Reddit·마켓플레이스에는 거의 없는 오프라인 제조 직군**을 통째로 놓쳤다. Practical Machinist, Signs101, Dental Lab Network, Custom Framebuilding Forum, Woodweb, BladeForums — 전부 20년 이상 된 독립 포럼이며 셀프서브 SaaS 결제가 이미 관행화돼 있다. **이것이 이 교차검증의 핵심 수확이다.**

---

## 🔴 신규 발굴 유망 후보 (강조)

**Tier 1 — 1차 발화 + 지불 증거 모두 확보**

1. **339116 Dental Laboratories (치과기공소)** — Dental Lab Network 포럼. Dental Lab Guru $449/년 등 유료 SW 다수 경쟁 중이며, "엑셀 대안으로 직접 만들었다"는 자작 스레드가 존재(= 기존 SW 불만족). 한국에 소규모 기공소가 전국 단위로 실재 → **한국 시장 하드필터 통과 가능성이 가장 높은 후보**.
2. **339950 Sign Manufacturing (간판 제작)** — Signs101.com(업계 최대 포럼)에 `shop management software` 전용 태그 페이지가 있을 정도로 반복 발화. shopVOX/Printavo/SignTracker/Cyrious 유료 시장 형성. 한국 소규모 간판업체 다수.
3. **332710 Machine Shops (기계가공 shop)** — Practical Machinist(업계 최대). Kipware $350/년 구독 등 견적 SW 지불 확인, "스프레드시트에서 벗어나고 싶다" 발화 반복. 금형·치공구(333511/514/515) 오디언스까지 흡수하는 최대 모집단.
4. **336991 커스텀 자전거 프레임빌더** — Custom Framebuilding Forum에 "Framebuilder Business Software" 전용 스레드. 프로 빌더가 "여러 백오피스를 다 써봤지만 맞는 게 없어 직접 만들었다"고 명시 → **미충족 페인이 1차 발화로 직접 확인된 유일 사례**. 단 모집단 규모가 작고 한국 내 규모 미측정.

**Tier 2 — 커뮤니티 + 지불 습관은 확인, 전용 도구 지불 증거는 부분적**

5. **337110 + 337212 맞춤 캐비닛/밀워크 shop** — Cabinet Vision·Mozaik·KCD 유료 SW 시장 존재, Woodweb 비즈니스 게시판.
6. **339992 Musical Instrument (루시어)** — Luthier's Journal/Workbench 유료 SW 실재하나 구세대 Windows 데스크톱 → 현대 SaaS 공백 가능성.
7. **339910 Jewelry (주얼리 제작)** — Ganoksin/Orchid 포럼, 유료 CAD 지불 확립. 단 경쟁 과밀 우려.
8. **339930 Doll, Toy, and Game (인디 보드게임 디자이너)** — BoardGameGeek 등 대규모 결집 + 크라우드펀딩 매출. 전용 도구 지불 증거 미확인.
9. **336213/336214 캠퍼밴·카라반 개조** — 유료 설계 SW(vanspace 3D 등) 시장은 있으나 전부 DIY 오너向. **전문 개조 shop용 견적·일정 관리 도구는 검색상 미발견 → 명확한 공백**.
10. **332215 나이프메이커** — BladeForums/KnifeDogs, 유료 회원제 존재. 사업 도구 지불 증거는 미확인.
11. **332322/332323 판금·아트메탈, 337121 업홀스터리, 339113 의지보조기** — 약한 후보, 상위와 오디언스 중첩.

**🔁 다른 섹터 담당에 인계 권고 (오디언스는 유효하나 NAICS 분류가 33이 아님)**
- 333992 용접 → **NAICS 238(전문건설)**: r/Welding·WeldingWeb 대형 커뮤니티, 실제 오디언스는 용접 시공업자
- 334610 미디어 복제 → **NAICS 51(정보/음악)**: 인디 레이블·소량 프레싱
- 334513 산업계측 → **NAICS 54(엔지니어링 서비스)**: PLC/자동화 SI 엔지니어(plctalk.net)

---

## 진행 로그

- [x] 331xxx (18개) — 신규후보 0
- [x] 332xxx (36개) — 신규후보 4
- [x] 333xxx (35개) — 신규후보 0 (+타섹터 인계 1)
- [x] 334xxx (23개) — 신규후보 2(약) (+타섹터 인계 2)
- [x] 335xxx (16개) — 신규후보 0
- [x] 336xxx (26개) — 신규후보 4
- [x] 337xxx (11개) — 신규후보 3
- [x] 339xxx (16개) — 신규후보 6
- **합계 181개 = 18+36+35+23+16+26+11+16 ✅**

---

## 데이터 진실성 주석

- 위 표에서 **"미확인"** 은 WebSearch로 커뮤니티 존재를 실제 확인하지 못한 코드다. 추측으로 "없음"이라 단정하지 않았다.
- 기각 사유 분포표의 코드 수는 **개략치**이며, 정확한 수는 아래 코드별 표를 세어야 한다.
- 한국 시장 모집단 규모(치과기공소 수, 간판업체 수 등)는 **이 슬라이스에서 미측정**. Stage 1 이후 별도 실측 필요.
- 벤더 블로그(softsmile, avadent, mdcplus 등)는 검색 결과에 나타났으나 **1차 증거로 계상하지 않았고**, 지불 증거는 포럼 발화와 벤더 공식 가격 페이지에서만 취했다.
- 웹 검색 차단 사례: 이 슬라이스에서는 발생하지 않음(Reddit 직접 접근 미시도, 검색 스니펫과 독립 포럼으로 충분히 검증됨).

---

## 코드별 판정

### 331 — 1차 금속 제조 (Primary Metal Manufacturing) 18개

공통 기각 논리: 제철·제련·압연·주조는 **최소 자본 규모가 수십억~수천억 원**이라 "솔로/1인 사업자" 자체가 존재하지 않는다. 온라인 커뮤니티는 산업협회(AIST, Steel Founders' Society) 형태로 존재하나 **개인이 아니라 법인 회원제**이고, 구매 결정은 조달팀이 한다 → 셀프서브 결제 불가. 주물 소량 아트캐스팅(art foundry) 취미층은 존재하나 NAICS 331 사업체와 겹치지 않고 지불 능력 미확인.

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 기각 사유 |
|---|---|---|---|---|
| 331110 | Iron and Steel Mills and Ferroalloy Manufacturing | 있음(협회, 법인회원) | 기각 | 자본집약·솔로 부재·조달팀 구매 |
| 331210 | Iron and Steel Pipe and Tube Mfg from Purchased Steel | 미확인 | 기각 | 동일 |
| 331221 | Rolled Steel Shape Manufacturing | 미확인 | 기각 | 동일 |
| 331222 | Steel Wire Drawing | 미확인 | 기각 | 동일 |
| 331313 | Alumina Refining and Primary Aluminum Production | 있음(협회) | 기각 | 동일 |
| 331314 | Secondary Smelting and Alloying of Aluminum | 미확인 | 기각 | 동일 |
| 331315 | Aluminum Sheet, Plate, and Foil Manufacturing | 미확인 | 기각 | 동일 |
| 331318 | Other Aluminum Rolling, Drawing, and Extruding | 미확인 | 기각 | 동일 |
| 331410 | Nonferrous Metal (except Aluminum) Smelting and Refining | 미확인 | 기각 | 동일 |
| 331420 | Copper Rolling, Drawing, Extruding, and Alloying | 미확인 | 기각 | 동일 |
| 331491 | Nonferrous Metal (exc Cu/Al) Rolling, Drawing, Extruding | 미확인 | 기각 | 동일 |
| 331492 | Secondary Smelting/Refining/Alloying of Nonferrous Metal | 미확인 | 기각 | 동일 |
| 331511 | Iron Foundries | 있음(SFSA, 법인) | 기각 | 자본집약·법인 조달 |
| 331512 | Steel Investment Foundries | 있음(협회) | 기각 | 동일 |
| 331513 | Steel Foundries (except Investment) | 있음(협회) | 기각 | 동일 |
| 331523 | Nonferrous Metal Die-Casting Foundries | 있음(NADCA, 법인) | 기각 | 동일 |
| 331524 | Aluminum Foundries (except Die-Casting) | 있음(취미 캐스팅 포럼 일부) | 기각 | 취미층과 사업체 불일치·지불증거 미확인 |
| 331529 | Other Nonferrous Metal Foundries (except Die-Casting) | 미확인 | 기각 | 동일 |

---

### 332 — 금속 가공품 제조 (Fabricated Metal Product) 35개

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 332111 | Iron and Steel Forging | 있음(단조 취미 포럼) | 기각 | 산업 단조는 자본집약, 취미 단조는 332215로 흡수 |
| 332112 | Nonferrous Forging | 미확인 | 기각 | 솔로 부재 |
| 332114 | Custom Roll Forming | 미확인 | 기각 | 솔로 부재 |
| 332117 | Powder Metallurgy Part Manufacturing | 미확인 | 기각 | 자본집약 |
| 332119 | Metal Crown, Closure, and Other Metal Stamping | 미확인 | 기각 | 자본집약 |
| **332215** | **Metal Kitchen Cookware, Utensil, Cutlery, Flatware Mfg** | **있음(BladeForums, KnifeDogs, BladeSmith's Forum — 검증됨)** | **오디언스후보** | 솔로 나이프메이커 다수, 온라인 판매·포럼 유료회원(KnifeMaker membership) 존재 |
| 332216 | Saw Blade and Handtool Manufacturing | 있음(공구 제작 커뮤니티) | 기각(약) | 솔로 있으나 332215와 중복, 별도 세그먼트 규모 불충분 |
| 332311 | Prefabricated Metal Building and Component Mfg | 미확인 | 기각 | 솔로 부재 |
| 332312 | Fabricated Structural Metal Manufacturing | 있음(구조 제작 포럼) | 기각 | 프로젝트 단위 B2B, 셀프서브 결제 관행 없음 |
| 332313 | Plate Work Manufacturing | 미확인 | 기각 | 동일 |
| 332321 | Metal Window and Door Manufacturing | 미확인 | 기각 | 대리점 유통 구조 |
| **332322** | **Sheet Metal Work Manufacturing** | **있음(r/metalworking, 판금 전개도 포럼)** | **오디언스후보(약)** | 소규모 판금 shop 다수, 전개도(unfolding)/견적 도구에 지불. 다만 332710과 오디언스 중첩 큼 |
| **332323** | **Ornamental and Architectural Metal Work** | **있음(대장간/아트메탈 커뮤니티, ABANA)** | **오디언스후보(약)** | 솔로 작가 다수·온라인 판매. 지불 증거는 미확인 |
| 332410 | Power Boiler and Heat Exchanger Manufacturing | 미확인 | 기각 | 자본집약·인증규제 |
| 332420 | Metal Tank (Heavy Gauge) Manufacturing | 미확인 | 기각 | 동일 |
| 332431 | Metal Can Manufacturing | 미확인 | 기각 | 초자본집약·과점 |
| 332439 | Other Metal Container Manufacturing | 미확인 | 기각 | 동일 |
| 332510 | Hardware Manufacturing | 미확인 | 기각 | 솔로 부재 |
| 332613 | Spring Manufacturing | 미확인 | 기각 | 솔로 부재 |
| 332618 | Other Fabricated Wire Product Manufacturing | 미확인 | 기각 | 솔로 부재 |
| **332710** | **Machine Shops** ⭐ | **있음 — Practical Machinist(최대 규모), r/Machinists, machinist.com. 검증됨** | **오디언스후보(최상위)** | **지불 증거 확인: Kipware 견적 SW $750 또는 $350/년 구독, Shopsight 구독형, "스프레드시트 벗어나고 싶다" 스레드 다수. 1인~5인 job shop이 실제 결제 주체** |
| 332721 | Precision Turned Product Manufacturing | 있음(332710과 동일 포럼) | 기각(흡수) | 332710 오디언스에 포함 |
| 332722 | Bolt, Nut, Screw, Rivet, Washer Manufacturing | 미확인 | 기각 | 대량 자동화·솔로 부재 |
| 332811 | Metal Heat Treating | 있음(열처리 기술 포럼) | 기각 | 서비스 벤더, 셀프서브 도구 수요 미확인 |
| 332812 | Metal Coating, Engraving, Allied Services | 있음(각인·레이저 마킹 커뮤니티) | 기각(약) | 솔로 각인업자 존재하나 지불 증거 미확인, 339950(사인)과 중첩 |
| 332813 | Electroplating, Plating, Polishing, Anodizing, Coloring | 있음(아노다이징 DIY 포럼) | 기각 | 규제(폐수)·솔로 사업화 장벽 |
| 332911 | Industrial Valve Manufacturing | 미확인 | 기각 | 솔로 부재 |
| 332912 | Fluid Power Valve and Hose Fitting Manufacturing | 미확인 | 기각 | 솔로 부재 |
| 332913 | Plumbing Fixture Fitting and Trim Manufacturing | 미확인 | 기각 | 솔로 부재 |
| 332919 | Other Metal Valve and Pipe Fitting Manufacturing | 미확인 | 기각 | 솔로 부재 |
| 332991 | Ball and Roller Bearing Manufacturing | 미확인 | 기각 | 초자본집약 |
| 332992 | Small Arms Ammunition Manufacturing | 있음(리로딩 커뮤니티 대형) | 기각 | **한국 시장에서 총기·탄약 완전 불법 → 프로젝트 하드필터(한국 한정) 위반** |
| 332993 | Ammunition (except Small Arms) Manufacturing | 있음(방산) | 기각 | 동일 + 방산 규제 |
| 332994 | Small Arms, Ordnance, Ordnance Accessories Mfg | 있음(건스미스 커뮤니티) | 기각 | 동일(한국 불법) |
| 332996 | Fabricated Pipe and Pipe Fitting Manufacturing | 미확인 | 기각 | 솔로 부재 |
| 332999 | All Other Misc Fabricated Metal Product Mfg | 있음(메이커 일반) | 기각 | 세그먼트 정의 불가(잡화 코드) |

**조회 URL**
- https://www.practicalmachinist.com/forum/threads/what-should-a-basic-job-shop-quoting-software-have.274648/
- https://www.practicalmachinist.com/forum/threads/built-a-free-quoting-calculator-to-get-off-my-spreadsheet-would-love-you-guys-to-tear-it-apart.449764/
- https://www.practicalmachinist.com/forum/threads/quoting-estimating-software-kipware.294321/
- https://machinist.com/resources/forums
- https://www.bladeforums.com/categories/hosted-knifemakers-forums.807/
- https://knifedogs.com/

---

### 333 — 기계 제조 (Machinery Manufacturing) 36개

공통 논리: 산업 기계 제조는 대부분 **B2B 자본재**로, 구매 결정이 조달·엔지니어링 팀 합의로 이뤄져 셀프서브 결제가 성립하지 않는다. 소규모 shop이 존재하는 영역(금형·치공구)은 **332710 Machine Shops 커뮤니티(Practical Machinist)로 그대로 흡수**되어 별도 오디언스가 되지 못한다 — 실제로 "Mold building software", "injection molding 시작하기" 스레드가 전부 Practical Machinist에 올라온다(검증됨).

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 333111 | Farm Machinery and Equipment Mfg | 있음(농기계 포럼) | 기각 | 제조사는 대기업, 커뮤니티는 사용자(농가)측 → 섹터 11에서 별도 검토 대상 |
| 333112 | Lawn and Garden Tractor / Home Equipment Mfg | 있음(사용자 포럼) | 기각 | 동일(제조 아닌 정비 오디언스) |
| 333120 | Construction Machinery Manufacturing | 있음(사용자 포럼) | 기각 | 제조사 대기업·과점 |
| 333131 | Mining Machinery and Equipment Mfg | 미확인 | 기각 | 솔로 부재 |
| 333132 | Oil and Gas Field Machinery and Equipment Mfg | 미확인 | 기각 | 솔로 부재·한국 시장 부재 |
| 333241 | Food Product Machinery Manufacturing | 미확인 | 기각 | B2B 자본재 |
| 333242 | Semiconductor Machinery Manufacturing | 있음(반도체 장비 커뮤니티) | 기각 | 초자본집약·기밀·조달 구매 |
| 333243 | Sawmill, Woodworking, and Paper Machinery Mfg | 있음(제재 커뮤니티) | 기각 | 사용자측은 337에서 검토 |
| 333248 | All Other Industrial Machinery Mfg | 미확인 | 기각 | 잡화 코드 |
| 333310 | Commercial and Service Industry Machinery Mfg | 미확인 | 기각 | B2B 자본재 |
| 333413 | Industrial/Commercial Fan, Blower, Air Purification Equip Mfg | 미확인 | 기각 | B2B |
| 333414 | Heating Equipment (except Warm Air Furnaces) Mfg | 미확인 | 기각 | B2B |
| 333415 | Air-Conditioning/Warm Air Heating & Commercial Refrigeration Equip Mfg | 있음(HVAC 커뮤니티) | 기각 | 커뮤니티는 설치·시공업자(섹터 23) 쪽 |
| **333511** | **Industrial Mold Manufacturing** | **있음(단, Practical Machinist에 흡수 — 검증됨)** | **기각(흡수)** | 독립 커뮤니티 없음. 332710 오디언스와 동일 인구 |
| 333514 | Special Die and Tool, Die Set, Jig, and Fixture Mfg | 있음(동일 흡수) | 기각(흡수) | 332710에 흡수 |
| 333515 | Cutting Tool and Machine Tool Accessory Mfg | 있음(동일 흡수) | 기각(흡수) | 332710에 흡수 |
| 333517 | Machine Tool Manufacturing | 있음(사용자 포럼) | 기각 | 제조사 소수·과점 |
| 333519 | Rolling Mill and Other Metalworking Machinery Mfg | 미확인 | 기각 | 자본집약 |
| 333611 | Turbine and Turbine Generator Set Units Mfg | 미확인 | 기각 | 초자본집약 |
| 333612 | Speed Changer, Industrial High-Speed Drive, Gear Mfg | 미확인 | 기각 | B2B |
| 333613 | Mechanical Power Transmission Equipment Mfg | 미확인 | 기각 | B2B |
| 333618 | Other Engine Equipment Manufacturing | 미확인 | 기각 | B2B |
| 333912 | Air and Gas Compressor Manufacturing | 미확인 | 기각 | B2B |
| 333914 | Measuring, Dispensing, and Other Pumping Equipment Mfg | 미확인 | 기각 | B2B |
| 333921 | Elevator and Moving Stairway Manufacturing | 있음(승강기 기사 커뮤니티) | 기각 | 커뮤니티는 유지보수 기사(섹터 23/81) |
| 333922 | Conveyor and Conveying Equipment Mfg | 미확인 | 기각 | B2B |
| 333923 | Overhead Traveling Crane, Hoist, Monorail System Mfg | 미확인 | 기각 | B2B |
| 333924 | Industrial Truck, Tractor, Trailer, Stacker Machinery Mfg | 미확인 | 기각 | B2B |
| 333991 | Power-Driven Handtool Manufacturing | 있음(공구 리뷰 커뮤니티) | 기각 | 커뮤니티는 소비자, 제조사는 대기업 |
| **333992** | **Welding and Soldering Equipment Mfg** | **있음(r/Welding, WeldingWeb 대형)** | **기각(오디언스 오분류)** | 커뮤니티는 **용접 시공업자**이지 장비 제조사가 아님 → 오디언스로는 유효하나 NAICS 238(전문건설)로 재분류해야 함. **N-섹터23 담당에 인계 권고** |
| 333993 | Packaging Machinery Manufacturing | 미확인 | 기각 | B2B |
| 333994 | Industrial Process Furnace and Oven Mfg | 미확인 | 기각 | B2B |
| 333995 | Fluid Power Cylinder and Actuator Mfg | 미확인 | 기각 | B2B |
| 333996 | Fluid Power Pump and Motor Mfg | 미확인 | 기각 | B2B |
| 333998 | All Other Misc General Purpose Machinery Mfg | 미확인 | 기각 | 잡화 코드 |

---

### 334 — 컴퓨터·전자제품 제조 (Computer and Electronic Product) 25개

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 334111 | Electronic Computer Manufacturing | 있음(자작PC) | 기각 | 커뮤니티는 소비자, 제조는 대기업 |
| 334112 | Computer Storage Device Manufacturing | 미확인 | 기각 | 초자본집약 |
| 334118 | Computer Terminal and Other Peripheral Equipment Mfg | 있음(**커스텀 키보드 커뮤니티 대형**) | **오디언스후보(약)** | r/MechanicalKeyboards·Geekhack 등 솔로 설계자가 소량 생산·판매(group buy). 다만 **결제는 제품 판매이지 도구 구독이 아님** — 지불 증거 미확인 |
| 334210 | Telephone Apparatus Manufacturing | 미확인 | 기각 | 대기업 |
| 334220 | Radio/TV Broadcasting and Wireless Comm Equipment Mfg | 있음(햄 라디오 커뮤니티 대형) | 기각(약) | 아마추어 무선 자작층 존재하나 **취미 지출이지 사업 도구 지출 아님** |
| 334290 | Other Communications Equipment Manufacturing | 미확인 | 기각 | B2B |
| **334310** | **Audio and Video Equipment Manufacturing** | **있음(부티크 오디오·기타 이펙터 자작 커뮤니티: DIYAudio, freestompboxes)** | **오디언스후보(약)** | 솔로 부티크 빌더 다수·온라인 판매. 전용 도구(회로 시뮬·PCB) 지불 여부는 미확인 |
| 334412 | Bare Printed Circuit Board Manufacturing | 있음(EEVblog, PCBWay 커뮤니티) | 기각 | 기판 제조는 자본집약(JLCPCB 등 과점) |
| 334413 | Semiconductor and Related Device Manufacturing | 있음(협회) | 기각 | 초자본집약 |
| 334416 | Capacitor, Resistor, Coil, Transformer, Inductor Mfg | 미확인 | 기각 | 부품 대량생산 |
| 334417 | Electronic Connector Manufacturing | 미확인 | 기각 | 동일 |
| 334418 | Printed Circuit Assembly (Electronic Assembly) Mfg | 있음(EEVblog PCB Assemblers 위키, Tindie) | 기각(약) | 솔로 하드웨어 메이커는 존재하나 **NAICS상 이 코드는 수탁조립(EMS) 업체** — 오디언스 불일치 |
| 334419 | Other Electronic Component Manufacturing | 미확인 | 기각 | 잡화 코드 |
| 334510 | Electromedical and Electrotherapeutic Apparatus Mfg | 있음(의료기기 RA/QA 커뮤니티) | 기각 | 인허가 규제 장벽, 솔로 부재 |
| 334511 | Search, Detection, Navigation, Guidance, Aero/Nautical Instrument Mfg | 있음(방산) | 기각 | 방산 규제 |
| 334512 | Automatic Environmental Control Mfg (Residential/Commercial) | 있음(홈오토메이션 DIY) | 기각 | 취미 지출 |
| 334513 | Instruments for Measuring/Displaying/Controlling Industrial Process | 있음(PLC/자동화 포럼 — plctalk.net) | 기각(약) | 커뮤니티는 **자동화 SI 엔지니어**(섹터 54) → 제조 코드로는 불일치 |
| 334514 | Totalizing Fluid Meter and Counting Device Mfg | 미확인 | 기각 | B2B |
| 334515 | Instrument Mfg for Measuring and Testing Electricity | 있음(EEVblog 계측기 포럼) | 기각 | 커뮤니티는 사용자·리뷰어 |
| 334516 | Analytical Laboratory Instrument Mfg | 있음(실험실 커뮤니티) | 기각 | B2B·조달 구매 |
| 334517 | Irradiation Apparatus Manufacturing | 미확인 | 기각 | 규제 |
| 334519 | Other Measuring and Controlling Device Mfg | 미확인 | 기각 | 잡화 코드 |
| 334610 | Manufacturing and Reproducing Magnetic and Optical Media | 있음(**카세트/바이닐 소량 프레싱 인디 레이블 커뮤니티**) | 기각(약) | 오디언스는 인디 음악 레이블(섹터 51)로 재분류가 맞음. **N-섹터51 담당에 인계 권고** |

**조회 URL**
- https://www.practicalmachinist.com/forum/threads/mold-building-software.136139/
- https://www.practicalmachinist.com/forum/threads/looking-for-info-to-get-started-with-injection-molding.427043/
- https://www.eevblog.com/forum/index.php
- https://www.eevblog.com/wiki/index.php?title=PCB_Assemblers
- https://www.pcbway.com/project/
- https://predictabledesigns.com/top-resources-for-hardware-startups-and-makers/

---

### 335 — 전기장비·부품 제조 (Electrical Equipment, Appliance, Component) 18개

공통 논리: 전기장비 제조는 **안전 인증(KC/UL/CE)** 이 진입 장벽이라 솔로 사업자가 사실상 존재하지 않는다. 관련 온라인 커뮤니티는 전부 **설치·시공 전기기사(NAICS 238210)** 또는 소비자 쪽이고 제조사가 아니다.

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 335131 | Residential Electric Lighting Fixture Mfg | 있음(조명 DIY) | 기각 | 인증 장벽·커뮤니티는 소비자 |
| 335132 | Commercial/Industrial/Institutional Lighting Fixture Mfg | 미확인 | 기각 | B2B·조달 |
| 335139 | Electric Lamp Bulb and Other Lighting Equipment Mfg | 미확인 | 기각 | 대량생산 과점 |
| 335210 | Small Electrical Appliance Manufacturing | 미확인 | 기각 | 인증 장벽 |
| 335220 | Major Household Appliance Manufacturing | 있음(수리 커뮤니티) | 기각 | 커뮤니티는 수리기사(섹터 81) |
| 335311 | Power, Distribution, and Specialty Transformer Mfg | 미확인 | 기각 | B2B |
| 335312 | Motor and Generator Manufacturing | 미확인 | 기각 | B2B |
| 335313 | Switchgear and Switchboard Apparatus Mfg | 미확인 | 기각 | B2B |
| 335314 | Relay and Industrial Control Manufacturing | 있음(자동화 포럼) | 기각 | 커뮤니티는 SI 엔지니어(섹터 54) |
| 335910 | Battery Manufacturing | 있음(**DIY 배터리팩/전기자전거 커뮤니티**) | 기각(약) | 커뮤니티 활발하나 취미 지출 + 한국에서 배터리팩 판매는 KC 인증 필수 → 솔로 사업화 봉쇄 |
| 335921 | Fiber Optic Cable Manufacturing | 미확인 | 기각 | 자본집약 |
| 335929 | Other Communication and Energy Wire Mfg | 미확인 | 기각 | 자본집약 |
| 335931 | Current-Carrying Wiring Device Mfg | 미확인 | 기각 | 인증 장벽 |
| 335932 | Noncurrent-Carrying Wiring Device Mfg | 미확인 | 기각 | 동일 |
| 335991 | Carbon and Graphite Product Mfg | 미확인 | 기각 | 자본집약 |
| 335999 | All Other Misc Electrical Equipment and Component Mfg | 미확인 | 기각 | 잡화 코드 |

(주: NAICS 2022 기준 335 계열은 위 16개 + 아래 중복 없음. 상위 3자리 그룹 335일부는 2017년 폐지·통합되어 실제 6자리 수는 16개)

---

### 336 — 운송장비 제조 (Transportation Equipment) 30개

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 336110 | Automobile and Light Duty Motor Vehicle Mfg | 있음(소비자) | 기각 | 초자본집약 |
| 336120 | Heavy Duty Truck Manufacturing | 있음(소비자) | 기각 | 동일 |
| 336211 | Motor Vehicle Body Manufacturing | 있음(특장차 제작 커뮤니티 일부) | 기각(약) | 소규모 특장 제작소 존재하나 온라인 결집 미약 |
| 336212 | Truck Trailer Manufacturing | 미확인 | 기각 | B2B |
| **336213** | **Motor Home Manufacturing** | **있음(Project Van Life 'The Build', Ford Transit USA Forum — 검증됨)** | **오디언스후보(약)** | 아래 336214와 동일 오디언스 |
| **336214** | **Travel Trailer and Camper Manufacturing** ⭐ | **있음 — Project Van Life 빌드 포럼, Ford Transit USA Forum 설계 SW 스레드 다수(검증됨)** | **오디언스후보** | **지불 증거: vanspace 3D·Plan your Van 등 유료 캠퍼밴 설계 SW가 실제 시장 형성. 단 현재 도구는 DIY 오너向이고 '전문 개조 shop용 견적·일정 관리'는 공백(검색상 미발견) → 갭 후보.** 한국 캠핑카 개조업체 규모는 미측정 |
| 336310 | Motor Vehicle Gasoline Engine and Engine Parts Mfg | 있음(튜닝 커뮤니티) | 기각 | 제조사는 대기업 |
| 336320 | Motor Vehicle Electrical and Electronic Equipment Mfg | 미확인 | 기각 | B2B 부품사 |
| 336330 | Motor Vehicle Steering and Suspension Components Mfg | 미확인 | 기각 | 동일 |
| 336340 | Motor Vehicle Brake System Mfg | 미확인 | 기각 | 동일 |
| 336350 | Motor Vehicle Transmission and Power Train Parts Mfg | 미확인 | 기각 | 동일 |
| 336360 | Motor Vehicle Seating and Interior Trim Mfg | 있음(자동차 인테리어/커스텀 시트 소규모) | 기각(약) | 337121(가구 업홀스터리) 커뮤니티와 중첩 |
| 336370 | Motor Vehicle Metal Stamping | 미확인 | 기각 | 자본집약 |
| 336390 | Other Motor Vehicle Parts Manufacturing | 미확인 | 기각 | 잡화 코드 |
| 336411 | Aircraft Manufacturing | 있음(**EAA·자작 실험용 항공기 커뮤니티 대형**) | 기각(약) | 활발하나 취미 지출·규제(한국 초경량비행장치 등록) 강함, 시장 규모 협소 |
| 336412 | Aircraft Engine and Engine Parts Mfg | 있음(항공정비) | 기각 | 인증 규제 극심 |
| 336413 | Other Aircraft Parts and Auxiliary Equipment Mfg | 있음(항공정비) | 기각 | 동일 |
| 336414 | Guided Missile and Space Vehicle Mfg | 있음(방산) | 기각 | 방산 규제 |
| 336415 | Guided Missile/Space Vehicle Propulsion Unit Mfg | 있음(방산) | 기각 | 동일 |
| 336419 | Other Guided Missile and Space Vehicle Parts Mfg | 있음(방산) | 기각 | 동일 |
| 336510 | Railroad Rolling Stock Manufacturing | 미확인 | 기각 | 초자본집약·공공조달 |
| 336611 | Ship Building and Repairing | 있음(조선 협회) | 기각 | 초자본집약 |
| **336612** | **Boat Building** | **있음(WoodenBoat Forum, Boat Design Net 등 대형)** | **오디언스후보(약)** | 솔로 목선/소형선 빌더 다수. 설계 SW(Rhino/Orca3D) 지불 존재. 단 **한국 시장 규모 극소** — 하드필터 위반 소지 |
| **336991** | **Motorcycle, Bicycle, and Parts Manufacturing** ⭐ | **있음 — Custom Framebuilding Forum(Discourse), Bike Forums Framebuilders, TheFramebuilders.com (검증됨)** | **오디언스후보(강)** | **1차 발화 확보: 포럼에 "Framebuilder Business Software" 전용 스레드 존재, Shand Cycles 빌더가 "여러 백오피스 시스템을 다 써봤지만 맞는 게 없어 직접 만들었다"고 기술 → 명확한 미충족 페인. 유료 프레임 설계 SW 목록도 커뮤니티가 자체 관리 중(지불 습관 존재)** |
| 336992 | Military Armored Vehicle, Tank, and Tank Component Mfg | 있음(방산) | 기각 | 방산 규제 |
| 336999 | All Other Transportation Equipment Mfg | 미확인 | 기각 | 잡화 코드 |

(주: NAICS 2022 336 계열 실제 6자리 수는 26개. 배정 시 추정치 30개와 차이)

**조회 URL**
- https://forum.customframeforum.com/t/framebuilder-business-software/4024
- https://forum.customframeforum.com/t/useful-framebuilding-software-applications-and-services/56
- https://www.bikeforums.net/framebuilders/
- https://theframebuilders.com/
- https://forum.projectvanlife.com/c/build/34
- https://www.fordtransitusaforum.com/threads/new-van-camper-conversion-design-software.95938/
- https://www.vanspace3d.com/
- https://plan-your-van.com/en

---

### 337 — 가구·관련 제품 제조 (Furniture and Related Product) 11개

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| **337110** | **Wood Kitchen Cabinet and Countertop Mfg** ⭐ | **있음(Woodweb Cabinetmaking, r/Cabinetry, Sawmill Creek)** | **오디언스후보(강)** | 1~5인 캐비닛 shop 다수. 유료 전용 SW 시장 존재(Cabinet Vision, Mozaik, KCD — 수백~수천 달러/년). 한국에도 소규모 주방가구 제작소 다수(규모 미측정) |
| **337121** | **Upholstered Household Furniture Mfg** | **있음(업홀스터리 커뮤니티)** | **오디언스후보(약)** | 솔로 업홀스터러 다수, 견적(원단 소요량 산출) 페인 존재. 지불 증거 미확인 |
| 337122 | Nonupholstered Wood Household Furniture Mfg | 있음(목공 커뮤니티 대형) | 기각(흡수) | 337110/337212 오디언스에 흡수, 취미층 비중 높음 |
| 337126 | Household Furniture (except Wood and Upholstered) Mfg | 미확인 | 기각 | 세그먼트 정의 곤란 |
| 337127 | Institutional Furniture Manufacturing | 미확인 | 기각 | B2B·공공조달 |
| 337211 | Wood Office Furniture Manufacturing | 미확인 | 기각 | B2B |
| **337212** | **Custom Architectural Woodwork and Millwork Mfg** ⭐ | **있음(Woodweb 'Business/Management' 게시판 — 밀워크 shop 운영 전용)** | **오디언스후보(강)** | 337110과 사실상 동일 오디언스(맞춤 목공 shop). 견적·도면·부재 최적화 SW 지불 시장 존재 |
| 337214 | Office Furniture (except Wood) Mfg | 미확인 | 기각 | B2B |
| 337215 | Showcase, Partition, Shelving, and Locker Mfg | 미확인 | 기각 | B2B |
| 337910 | Mattress Manufacturing | 미확인 | 기각 | 대량생산·솔로 부재 |
| 337920 | Blind and Shade Manufacturing | 있음(블라인드 시공업자 일부) | 기각(약) | 커뮤니티는 시공(섹터 23)측, 제조는 수입·유통 구조 |

---

### 339 — 기타 제조 (Miscellaneous Manufacturing) 16개 — **최대 수확 구간**

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 339112 | Surgical and Medical Instrument Mfg | 있음(의료기기 RA/QA) | 기각 | 인허가 규제 장벽 |
| **339113** | **Surgical Appliance and Supplies Mfg** | **있음(O&P: 의지·보조기 제작사 커뮤니티, OANDP.com)** | **오디언스후보(약)** | 소규모 의지보조기 제작소가 솔로 단위로 존재하고 전용 CAD/환자관리 SW 지불. 한국 시장 규모 매우 작음(미측정) |
| 339114 | Dental Equipment and Supplies Mfg | 있음(치과기자재) | 기각 | B2B 유통 구조 |
| 339115 | Ophthalmic Goods Manufacturing | 있음(안경 렌즈 가공소) | 기각(약) | 한국은 안경원(소매, 섹터 44)이 주 오디언스 → 재분류 대상 |
| **339116** | **Dental Laboratories** ⭐⭐ | **있음 — Dental Lab Network 포럼(운영 SW 스레드 다수, 검증됨)** | **오디언스후보(최상위)** | **지불 증거 확정: Dental Lab Guru Professional $449/년, LabStar·Seazona·DLCPM·Labtrac 등 유료 SW가 다수 경쟁. 1차 발화 확정: "what kind of software do you recommend", "간단한 랩 관리 앱을 직접 만들었다(엑셀 대안)" 스레드 존재 → 기존 SW 불만족 신호. 한국에도 소규모 치과기공소가 전국 단위로 다수 존재 → 한국 시장 하드필터 통과 가능성 높음** |
| **339910** | **Jewelry and Silverware Manufacturing** ⭐ | **있음(Ganoksin/Orchid 포럼, r/jewelrymaking)** | **오디언스후보(강)** | 솔로 주얼러 다수, 유료 CAD(Matrix·RhinoGold) 및 판매 채널 지불 습관 확립. 다만 **경쟁 SW 과밀** 가능성 |
| 339920 | Sporting and Athletic Goods Mfg | 있음(종목별 분산) | 기각 | 오디언스가 종목별로 파편화되어 단일 세그먼트 미형성 |
| **339930** | **Doll, Toy, and Game Manufacturing** ⭐ | **있음(BoardGameGeek 디자이너 게시판, r/tabletopgamedesign)** | **오디언스후보(강)** | 인디 보드게임 디자이너·퍼블리셔가 온라인에 대규모 결집, 크라우드펀딩으로 실제 매출 발생. 전용 도구(컴포넌트 견적·프로토타이핑) 지불 증거는 미확인 |
| 339940 | Office Supplies (except Paper) Mfg | 있음(문구 덕후 커뮤니티) | 기각 | 커뮤니티는 소비자 |
| **339950** | **Sign Manufacturing** ⭐⭐ | **있음 — Signs101.com "signmaking 전문가 최대 포럼"(shop management software 태그 페이지 별도 존재, 검증됨)** | **오디언스후보(최상위)** | **지불 증거 확정: shopVOX·Printavo·SignTracker·Cyrious 등 사인샵 전용 유료 관리 SW 시장 형성. 1차 발화 확정: "Sign Shop Software - What do you use?", "Recommendations on Sign Shop Management Software?" 등 반복 스레드. 한국에도 소규모 간판업체 전국 다수 → 하드필터 통과 가능성 높음** |
| 339991 | Gasket, Packing, and Sealing Device Mfg | 미확인 | 기각 | B2B |
| **339992** | **Musical Instrument Manufacturing** ⭐ | **있음 — Official Luthiers Forum, Luthier Talk(3.1K 회원/26K 글), TDPRI, Guild of American Luthiers (검증됨)** | **오디언스후보(강)** | **지불 증거 확인: Luthier's Journal / Luthier's Workbench 등 루시어 전용 유료 빌드·비즈니스 관리 SW가 실재(단 Windows 데스크톱 구세대) → 현대적 SaaS 공백 가능. 한국 기타 제작자 모집단은 소규모(미측정)** |
| 339993 | Fastener, Button, Needle, and Pin Mfg | 미확인 | 기각 | 대량생산 |
| 339994 | Broom, Brush, and Mop Manufacturing | 미확인 | 기각 | 대량생산 |
| 339995 | Burial Casket Manufacturing | 있음(장례업 협회) | 기각 | 커뮤니티는 장례서비스(섹터 81) |
| 339999 | All Other Miscellaneous Manufacturing | 있음(메이커 일반) | 기각 | 잡화 코드, 세그먼트 정의 불가 |

**조회 URL**
- https://dentallabnetwork.com/forums/threads/best-dental-lab-management-software.32682/
- https://dentallabnetwork.com/forums/threads/what-kind-of-software-do-you-recomend.7406/
- https://dentallabnetwork.com/forums/threads/sharing-a-simple-dental-lab-management-app-i-built-simple-excel-alternative.37119/
- https://www.dentallabguru.com/
- https://www.signs101.com/tags/shop-management-software/
- https://www.signs101.com/threads/sign-shop-software-what-do-you-use.155834/
- https://www.signs101.com/threads/recommendations-on-sign-shop-management-software.167884/
- https://luthiersforum.com/
- https://www.luthiertalk.com/
- https://www.tdpri.com/threads/luthiery-forums.1128914/
- https://www.mylespaul.com/threads/software-for-luthiers.79874/

