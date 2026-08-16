# N6 — NAICS 섹터 61/62/71/72/81/92 편향제거 교차검증

**상태: 완료** (2026-07-31)

담당 범위: NAICS 2022 6자리 코드 중 2자리 섹터 61(교육), 62(의료·사회복지), 71(예술·엔터·레크리에이션), 72(숙박·요식), 81(기타서비스), 92(공공행정) — 총 **169개 코드**

판정 기준: "이 업종/직군에 **온라인으로 모이는 커뮤니티**가 있고, **이미 전용 도구/서비스에 돈을 쓰는** 솔로 셀프서브 오디언스로 발전할 여지가 있는가?"

---

## 요약

| 항목 | 값 |
|---|---|
| 점검 코드 수 | **169 / 169 (전수)** — 61:17, 62:39, 71:25, 72:15, 81:44, 92:29 |
| 오디언스후보(강한 판정) | **17개 코드** |
| 조건부후보 | **24개 코드** |
| 기각 | **128개 코드** |
| 온라인 커뮤니티 "미확인" | **48개 코드** (추측으로 채우지 않음. 대부분 커뮤니티 여부와 무관하게 구조적 기각) |
| **신규 발굴 유망 후보** | **10개** (기존 편향 소스에서 구조적으로 미포착된 오프라인 업종) |

**주요 기각 사유 분포**

| 기각 사유 | 코드 수(개략) | 설명 |
|---|---|---|
| 기관·정부 조달 (솔로 셀프서브 불성립) | 약 62 | 섹터 92 전체 + 병원·요양시설·학교·비영리. 개인이 카드로 결제하는 구조 자체가 없음 |
| 규제 schlep이 1인 개발 범위 초과 | 약 18 | HIPAA/EHR·보험청구·EVV·CJIS 등. 페인은 크지만 솔로가 감당 불가 |
| 킬존 (기성 벤더 과점·무료화) | 약 22 | 식당 POS, 미용실 예약, 호텔 PMS, 코스 플랫폼, 유소년스포츠(GameChanger 무료) |
| NAICS 정의가 "잡탕"이라 오디언스 특정 불가 | 약 15 | "All Other Miscellaneous ~" 계열 |
| 기존 편향 소스와 중복(신규성 없음) | 약 6 | 독립 아티스트·뮤지션·퍼스널트레이너 등 이미 포착된 크리에이터군 |
| 업종 소멸·규모 부족 | 약 5 | 사진현상소, 비서학원 등 |

**핵심 결론**: NAICS 전수 역검증 결과, 편향 소스가 놓친 실제 수확은 **"오프라인 소상공인이면서 규제/기록 관리 schlep이 크고, 기성 벤더가 아직 얇은" 영역**에 집중돼 있었다. 특히 **묘지 관리(812220)와 리업홀스터리(811420)** 는 산업 규모 대비 SW 공급이 현저히 얇고, 온라인 커뮤니티·유료 제품·공개 가격이 모두 확인된 1순위 신규 후보다.

---

## 코드별 판정

### 섹터 61 — 교육 서비스 (17개)

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 611110 | Elementary and Secondary Schools | 있음(교사 커뮤니티) | 기각 | 구매 주체가 학교/교육청 = 기관 조달. 솔로 셀프서브 아님 |
| 611210 | Junior Colleges | 있음 | 기각 | 동일. 기관 조달 |
| 611310 | Colleges, Universities, and Professional Schools | 있음 | 기각 | 동일. 기관 조달 + 조달 사이클 장기 |
| 611410 | Business and Secretarial Schools | 미확인 | 기각 | 업종 자체가 축소·사멸 중. 오디언스 규모 부족 |
| 611420 | Computer Training | 있음 | 기각 | 이미 온라인화 극단 포화(Udemy/Teachable). 기존 후보와 중복 |
| 611430 | Professional and Management Development Training | 있음 | 기각 | 위와 동일 코스 플랫폼 킬존 |
| 611511 | Cosmetology and Barber Schools | 미확인 | 기각 | 학교 단위 기관 조달. 812111/812112와 오디언스 중복 |
| 611512 | Flight Training | **있음** (PPRuNe 교관 포럼, NAFI MentorLIVE 월례 방송) | **오디언스후보** | 솔로 CFI(독립 비행교관)가 개인 명의로 유료툴 결제 확인: FlightCircle $114/년·훈련모듈 $300/년, ForeFlight, Instructeeze, wifiCFI. 규제(FAA 기록 보존)라는 schlep 존재 |
| 611513 | Apprenticeship Training | 미확인 | 기각 | 노조·기관 주도. 개인 결제 주체 없음 |
| 611519 | Other Technical and Trade Schools | 미확인 | 기각 | 기관 조달 |
| 611610 | Fine Arts Schools | 있음(음악강사) | 보류→후보 | 개인 음악·미술 강사가 My Music Staff·Duet 등 개인 결제. 단 611691과 툴 시장 동일(Teachworks 계열) |
| 611620 | Sports and Recreation Instruction | **있음** | 조건부후보 | 개인 코치가 CoachIQ·YouCoach 등 결제하나, GameChanger·TeamSnap 무료화로 **킬존 위험 높음**(GameChanger는 코치 전 기능 무료) |
| 611630 | Language Schools | 있음 | 기각 | italki·Preply 마켓플레이스가 툴+수요를 동시 장악. 진입 여지 낮음 |
| 611691 | Exam Preparation and Tutoring | **있음** | **오디언스후보** | 솔로 튜터가 TutorBird·TutorShell($8~25/월)·Teachworks에 개인 결제. 단 공급 과밀 — 세분화 필요 |
| 611692 | Automobile Driving Schools | **있음** | **오디언스후보(신규)** | 1~3인 소규모 운전학원/독립 강사가 Zutobi·Anolla·Goldie·Drivers Ed Solutions에 결제. **온라인화 편향 소스에서 안 잡히는 오프라인 업종** — 편향제거 관점의 실제 수확 |
| 611699 | All Other Miscellaneous Schools and Instruction | 미확인 | 기각 | 정의가 잡탕이라 오디언스로 특정 불가 |
| 611710 | Educational Support Services | 미확인 | 기각 | B2B 기관 서비스. 솔로 아님 |

### 섹터 62 — 의료 및 사회복지 (39개)

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 621111 | Offices of Physicians (except Mental Health) | 있음 | 기각 | EHR 규제(HIPAA·보험청구) 진입장벽 극단. 1인 개발 셀프서브 불가 |
| 621112 | Offices of Physicians, Mental Health Specialists | 있음 | 기각 | 위와 동일. 621330으로 대표 |
| 621210 | Offices of Dentists | 있음 | 기각 | Dentrix·Open Dental 등 기성 PMS 락인 + 장비 연동 필수. 킬존 |
| 621310 | Offices of Chiropractors | 있음 | 조건부후보 | 1인 개원 비중 높고 ChiroTouch 등 개인 결제. 단 보험청구 규제 schlep이 1인 개발 범위 초과 |
| 621320 | Offices of Optometrists | 있음 | 기각 | 장비·EHR 연동 필수. 규제 장벽 |
| 621330 | Offices of Mental Health Practitioners (except Physicians) | **있음** | **오디언스후보** | 솔로 개원 치료사 시장 확인. TherapyAppointment·TheraPlatform·Therapyzen·Konfidens·My Kind of Therapy 등 **솔로 전용 유료 제품이 이미 다수 = 지불 증거 확실**. 단 공급 과밀·HIPAA schlep. 세부 니치(예: 특정 모달리티) 필요 |
| 621340 | Offices of Physical, Occupational and Speech Therapists, and Audiologists | **있음** (ASHA SLP Private Practice Online Community, FB "Medical SLP Forum", "Speech Pathologists at Large") | **오디언스후보(신규·유망)** | **PMS가 아니라 "치료 자료(materials)"에 개인이 구독 결제**하는 별도 시장 확인: The Informed SLP(구독), SLP Now, Speechy Musings. 공식 협회 커뮤니티 존재. 온라인화 편향 소스에서 안 잡히던 직군 |
| 621391 | Offices of Podiatrists | 미확인 | 기각 | 규모 협소 + 의료 규제 |
| 621399 | Offices of All Other Misc. Health Practitioners | 미확인 | 기각 | 정의 잡탕. 오디언스 특정 불가 |
| 621410 | Family Planning Centers | 미확인 | 기각 | 기관·비영리. 개인 결제 주체 없음 |
| 621420 | Outpatient Mental Health and Substance Abuse Centers | 미확인 | 기각 | 기관 조달 |
| 621491 | HMO Medical Centers | 없음 | 기각 | 대형 기관 |
| 621492 | Kidney Dialysis Centers | 없음 | 기각 | 대형 체인 과점 |
| 621493 | Freestanding Ambulatory Surgical and Emergency Centers | 없음 | 기각 | 기관 조달 |
| 621498 | All Other Outpatient Care Centers | 미확인 | 기각 | 기관 조달 |
| 621511 | Medical Laboratories | 없음 | 기각 | LIMS 엔터프라이즈 시장 |
| 621512 | Diagnostic Imaging Centers | 없음 | 기각 | PACS 엔터프라이즈 시장 |
| 621610 | Home Health Care Services | 있음 | 기각 | 소프트웨어가 EVV·Medicaid 청구 규제에 종속(AxisCare·WellSky·CareSmartz360). 규제 schlep이 1인 개발 범위 초과 + 구매 주체는 에이전시(기관) |
| 621910 | Ambulance Services | 없음 | 기각 | 공공·기관 계약 |
| 621991 | Blood and Organ Banks | 없음 | 기각 | 기관 |
| 621999 | All Other Misc. Ambulatory Health Care Services | 미확인 | 기각 | 정의 잡탕 |
| 622110 | General Medical and Surgical Hospitals | 없음 | 기각 | 엔터프라이즈 |
| 622210 | Psychiatric and Substance Abuse Hospitals | 없음 | 기각 | 엔터프라이즈 |
| 622310 | Specialty Hospitals | 없음 | 기각 | 엔터프라이즈 |
| 623110 | Nursing Care Facilities (Skilled Nursing) | 없음 | 기각 | 규제 중심 기관 조달 |
| 623210 | Residential Intellectual and Developmental Disability Facilities | 없음 | 기각 | 기관 조달 |
| 623220 | Residential Mental Health and Substance Abuse Facilities | 없음 | 기각 | 기관 조달 |
| 623311 | Continuing Care Retirement Communities | 없음 | 기각 | 대형 사업자 |
| 623312 | Assisted Living Facilities for the Elderly | 미확인 | 기각 | 기관 조달 |
| 623990 | Other Residential Care Facilities | 미확인 | 기각 | 기관 조달 |
| 624110 | Child and Youth Services | 미확인 | 기각 | 비영리·공공 위탁 |
| 624120 | Services for the Elderly and Persons with Disabilities | 미확인 | 기각 | 621610과 동일 규제 구조 |
| 624190 | Other Individual and Family Services | 미확인 | 기각 | 정의 잡탕 |
| 624210 | Community Food Services | 없음 | 기각 | 비영리. 지불 능력 낮음 |
| 624221 | Temporary Shelters | 없음 | 기각 | 비영리·공공 |
| 624229 | Other Community Housing Services | 없음 | 기각 | 비영리·공공 |
| 624230 | Emergency and Other Relief Services | 없음 | 기각 | 비영리·공공 |
| 624310 | Vocational Rehabilitation Services | 미확인 | 기각 | 공공 위탁 |
| 624410 | Child Care Services | **있음** | 조건부후보 | 가정어린이집(1인 운영) 유료 결제 확인: Daily Connect $8.99~12.99/월, Procare $25/월, MyKidReports $0.99/아동/월. **가격대가 극히 낮아 단가 문제** + 공급 과밀. 킬존 위험 |

### 섹터 71 — 예술·엔터테인먼트·레크리에이션 (25개)

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 711110 | Theater Companies and Dinner Theaters | 있음 | 조건부후보 | 소극장·커뮤니티 시어터가 티켓팅/리허설 스케줄링에 결제. 단 계절성·예산 극소 |
| 711120 | Dance Companies | 있음 | 기각 | 댄스학원 SW(DanceStudio-Pro 등) 포화. 611610과 중복 |
| 711130 | Musical Groups and Artists | 있음 | 기각 | 이미 온라인화 편향 소스에서 충분히 잡힌 오디언스(크리에이터). 본 교차검증의 목적상 신규성 없음 |
| 711190 | Other Performing Arts Companies | 미확인 | 기각 | 정의 잡탕 |
| 711211 | Sports Teams and Clubs | 있음 | 기각 | 611620과 오디언스·툴 중복. GameChanger 무료 킬존 |
| 711212 | Racetracks | 없음 | 기각 | 시설 사업자 극소수 |
| 711219 | Other Spectator Sports | 미확인 | 기각 | 정의 잡탕 |
| 711310 | Promoters of Performing Arts/Sports with Facilities | 미확인 | 기각 | 티켓팅 대형 플랫폼 과점 |
| 711320 | Promoters without Facilities | 있음 | 조건부후보 | 소규모 독립 이벤트 프로모터. 단 Eventbrite 킬존 |
| 711410 | Agents and Managers for Artists, Athletes, Entertainers | 미확인 | 기각 | 오디언스 절대 규모 부족 |
| 711510 | Independent Artists, Writers, and Performers | 있음 | 기각 | 온라인화 편향 소스에서 이미 과다 포착. 신규성 없음 |
| 712110 | Museums | **있음** (Small Museum Association, CollectiveAccess/eHive 사용자 커뮤니티) | **오디언스후보(신규)** | 소규모 박물관·향토사료관이 **기성 CMS가 연 수천~수십만 달러라 감당 못 해 무료/오픈소스로 내몰린** 상태 확인. 명확한 미충족 + WildApricot(멤버십) 100+ 기관 유료 사용 = 지불 의사 존재. 단 예산 상한이 낮음 |
| 712120 | Historical Sites | 있음 | 조건부후보 | 712110과 동일 오디언스·동일 페인 |
| 712130 | Zoos and Botanical Gardens | 미확인 | 기각 | 기관 수 극소 |
| 712190 | Nature Parks and Other Similar Institutions | 미확인 | 기각 | 공공 운영 다수 |
| 713110 | Amusement and Theme Parks | 없음 | 기각 | 대형 사업자 |
| 713120 | Amusement Arcades | 있음(오락실 운영자 커뮤니티) | 조건부후보 | 소수 오디언스. 규모 부족 우려 |
| 713210 | Casinos (except Casino Hotels) | 없음 | 기각 | 규제 산업·대형 |
| 713290 | Other Gambling Industries | 없음 | 기각 | 규제 산업 |
| 713910 | Golf Courses and Country Clubs | 있음 | 기각 | Golf Genius·Jonas 등 기성 과점 + 시설 기관 조달 |
| 713920 | Skiing Facilities | 없음 | 기각 | 시설 수 극소 |
| 713930 | Marinas | **있음** | **오디언스후보(신규)** | 20~2,000 슬립 규모 소형 마리나 대상 유료 SW 다수 확인(SlipBoss, MARINAGO, Dockwa, Snag-A-Slip, DockMaster). **오프라인 업종이라 온라인화 편향 소스에서 미포착**. 단 사업자 수 절대량이 적음 |
| 713940 | Fitness and Recreational Sports Centers | 있음 | 기각 | 퍼스널트레이너는 이미 편향 소스에서 포착됨 + Trainerize/Mindbody 킬존 |
| 713950 | Bowling Centers | 미확인 | 기각 | 시설 수 감소 추세 |
| 713990 | All Other Amusement and Recreation Industries | 미확인 | 기각 | 정의 잡탕 |

### 섹터 72 — 숙박 및 요식 (15개)

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 721110 | Hotels (except Casino Hotels) and Motels | 있음 | 기각 | PMS/채널매니저 시장 극단 포화 |
| 721120 | Casino Hotels | 없음 | 기각 | 대형 사업자 |
| 721191 | Bed-and-Breakfast Inns | 있음 | 조건부후보 | 50실 이하 독립 숙소 전용 PMS(rezStream) 존재 = 지불 증거. 단 Airbnb·Cloudbeds 킬존 |
| 721199 | All Other Traveler Accommodation | 미확인 | 기각 | 정의 잡탕 |
| 721211 | RV Parks and Campgrounds | **있음** | **오디언스후보(신규)** | 가족 운영 소형 캠핑장 대상 유료 PMS 다수(Gracesoft, WebRezPro, Bonfire, Campspot) + 무료 대안(Park With Us) 병존. 오프라인 업종이라 편향 소스 미포착. 단 계절성 강함 |
| 721214 | Recreational and Vacation Camps | 있음 | 조건부후보 | 여름캠프 운영 SW(CampMinder 등) 존재. 계절성 극단 |
| 721310 | Rooming and Boarding Houses, Dormitories, Workers' Camps | 미확인 | 기각 | 오디언스 특정 곤란 |
| 722310 | Food Service Contractors | 없음 | 기각 | B2B 기관 계약 |
| 722320 | Caterers | 있음 | 조건부후보 | 소규모 케이터링 업자 견적·주문 관리 페인. 단 POS 벤더가 기능 흡수 중 |
| 722330 | Mobile Food Services | **있음** (Square Community 등 운영자 토론 확인) | **오디언스후보(신규)** | 푸드트럭 전용 POS 유료 구독 확인(TouchBistro $69/월, Poster, Toast). 위치 이동·이벤트 예약이라는 **고정 식당과 다른 고유 schlep** 존재. 단 Toast/Square가 이미 전용 모듈 보유 = 킬존 경계 |
| 722410 | Drinking Places (Alcoholic Beverages) | 있음 | 기각 | POS 벤더 과점 |
| 722511 | Full-Service Restaurants | 있음 | 기각 | 극단 포화. 전형적 킬존 |
| 722513 | Limited-Service Restaurants | 있음 | 기각 | 동일 |
| 722514 | Cafeterias, Grill Buffets, and Buffets | 없음 | 기각 | 기관 급식 |
| 722515 | Snack and Nonalcoholic Beverage Bars | 있음 | 기각 | POS 과점 |

### 섹터 81 — 기타 서비스 (44개)

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 811111 | General Automotive Repair | **있음** (AutoShopOwner 6,222명 포럼·유료 스폰서 $299.99/년, iATN, Automotive Management Network, Garage Journal) | **오디언스후보(신규·유망)** | **커뮤니티가 강력하고 이미 SW에 고액 결제**(Alldata Manage Online <$300/월, MyShopManager, Digital Wrench). 포럼에서 "최적 shop management software" 논쟁이 반복 = 미충족 발화 존재. 오프라인 업종이라 편향 소스 미포착 |
| 811114 | Specialized Automotive Repair | 있음 | 조건부후보 | 811111과 동일 커뮤니티·툴. 세부 전문분야 니치 가능 |
| 811121 | Automotive Body, Paint, and Interior Repair | 있음 | 조건부후보 | 보험 견적 연동(CCC/Mitchell) 락인이 강해 진입 난도 높음 |
| 811122 | Automotive Glass Replacement Shops | 미확인 | 기각 | Safelite 등 대형 체인 지배 |
| 811191 | Automotive Oil Change and Lubrication Shops | 미확인 | 기각 | 체인 프랜차이즈 중심 |
| 811192 | Car Washes | 있음 | 조건부후보 | 멤버십 과금 SW 시장 존재하나 이미 전용 벤더 다수 |
| 811198 | All Other Automotive Repair and Maintenance | 미확인 | 기각 | 정의 잡탕 |
| 811210 | Electronic and Precision Equipment Repair | **있음** (Technibble Forums) | **오디언스후보** | RepairShopr $59.99~119.99/월 결제 확인 = 지불 증거 강함. 단 RepairShopr·RepairDesk 등 **기성 강자 다수 = 킬존 경계**. 세부 니치 필요 |
| 811310 | Commercial and Industrial Machinery Repair | 미확인 | 기각 | B2B 필드서비스, ServiceTitan 등 대형 |
| 811411 | Home and Garden Equipment Repair | 미확인 | 기각 | 오디언스 규모 부족 |
| 811412 | Appliance Repair and Maintenance | 있음 | 조건부후보 | 필드서비스 SW 다수 존재. 차별화 여지 불명확 |
| 811420 | Reupholstery and Furniture Repair | **있음** (Upholstery Resource 커뮤니티) | **오디언스후보(신규·유망)** | **미국 upholstery 산업 $60억**인데 전용 SW가 이제야 등장 — StitchDesk가 2026-03 "업계 최초 OS"로 런칭. TrimQuote(자동차 트림 견적), Dunham Software 존재. 포럼에서 "QuickBooks로 견적 만드는 법" 같은 **스프레드시트 임시방편 발화 = 전형적 미충족 신호**. 단 2026년 신규 진입자 등장으로 창이 좁아지는 중 |
| 811430 | Footwear and Leather Goods Repair | 미확인(전용 커뮤니티 확인 실패) | 조건부후보 | RepairDesk·RepairPOS·CleanCloud가 구두수선 전용 모듈 보유 = 지불 시장 존재. 단 사업자 수 급감 중 |
| 811490 | Other Personal and Household Goods Repair | 미확인 | 기각 | 정의 잡탕 |
| 812111 | Barber Shops | 있음 | 기각 | Booksy·Square Appointments 등 예약 SW 극단 포화. 킬존 |
| 812112 | Beauty Salons | 있음 | 기각 | 동일. 최대 포화 카테고리 |
| 812113 | Nail Salons | 있음 | 기각 | 동일 |
| 812191 | Diet and Weight Reducing Centers | 미확인 | 기각 | 코칭 플랫폼 포화 |
| 812199 | Other Personal Care Services | 미확인 | 기각 | 정의 잡탕 |
| 812210 | Funeral Homes and Funeral Services | **있음**(NFDA 등 협회) | **오디언스후보(신규)** | 독립 장례업자 전용 SW 다수 확인(Kindred, 1Director, Gather, Halcyon "월 단위·장기계약 없음", eFD "독립 장례지도사에 최적"). 규제·문서 schlep 큼 + 감정 노동 영역이라 공룡이 기피. 단 사업자 수가 적고 보수적 |
| 812220 | Cemeteries and Crematories | **있음** | **오디언스후보(신규·유망)** | 소형·가족 묘지 대상 유료 SW 명확: CemeteryBase $99/월(연 $899), Cemify "수백 개 중소 묘지", Chronicle(무료 티어+유료), Grave Discover. **매핑+기록 디지털화라는 극단적 schlep** — 공룡이 절대 안 건드리는 전형적 "제3의 문" 형태. 오프라인·비온라인 오디언스라 편향 소스 완전 미포착 |
| 812310 | Coin-Operated Laundries and Drycleaners | 있음 | 조건부후보 | Cents(1,000+ 고객), CleanCloud 등 존재. 무인 운영 특성상 페인 명확하나 벤더 이미 성숙 |
| 812320 | Drycleaning and Laundry Services (except Coin-Operated) | 미확인(전용 포럼 확인 실패) | 조건부후보 | Quick Dry Cleaning(47개국 1,000+ 고객), Geelus, CleanCloud = 지불 증거. 단 글로벌 벤더 성숙 = 킬존 경계 |
| 812331 | Linen Supply | 없음 | 기각 | B2B 대형 |
| 812332 | Industrial Launderers | 없음 | 기각 | B2B 대형 |
| 812910 | Pet Care (except Veterinary) Services | **있음** (MoeGo Community 공식 운영) | **오디언스후보** | MoeGo·Time To Pet(4,000+ 사업자)·PetPocketbook 등 유료 SW 밀집 = 지불 증거 최강. 다만 **이미 성숙한 벤더 다수 = 킬존 위험 높음**. 모바일 그루밍 등 초세분 니치만 여지 |
| 812921 | Photofinishing Laboratories (except One-Hour) | 없음 | 기각 | 사양 업종 |
| 812922 | One-Hour Photofinishing | 없음 | 기각 | 사양 업종 |
| 812930 | Parking Lots and Garages | 있음 | 기각 | ParkMobile·SpotHero 등 대형 플랫폼 과점 |
| 812990 | All Other Personal Services | 미확인 | 기각 | 정의 잡탕 |
| 813110 | Religious Organizations | **있음** | 조건부후보 | 소형 교회용 ChMS 유료 시장 확인(ChurchTrac, Breeze, Tithe.ly, ChMeetings, One Church). **단 무료 티어 경쟁이 극심**(ChMeetings 50명 무료 등) = 가격 킬존. 한국 시장에서는 별도 검토 여지 |
| 813211 | Grantmaking Foundations | 미확인 | 기각 | 소수 기관 |
| 813212 | Voluntary Health Organizations | 미확인 | 기각 | 비영리 기관 조달 |
| 813219 | Other Grantmaking and Giving Services | 미확인 | 기각 | 동일 |
| 813311 | Human Rights Organizations | 없음 | 기각 | 비영리, 지불 능력 낮음 |
| 813312 | Environment, Conservation and Wildlife Organizations | 미확인 | 기각 | 동일 |
| 813319 | Other Social Advocacy Organizations | 미확인 | 기각 | 동일 |
| 813410 | Civic and Social Organizations | **있음** | **오디언스후보** | 자원봉사 운영 클럽 전용 유료 SW 확인(WildApricot, ClubRunner=로터리 특화, Somiti, Springly). **운영자가 IT 비전문 자원봉사자**라 schlep 큼. 단 WildApricot이 사실상 표준 = 차별화 필요 |
| 813910 | Business Associations | 있음 | 조건부후보 | AMS 시장(YourMembership, Member365). 813410과 중복 |
| 813920 | Professional Organizations | 있음 | 조건부후보 | 동일 AMS 시장 |
| 813930 | Labor Unions and Similar Labor Organizations | 미확인 | 기각 | 조합 단위 조달, 정치적 제약 |
| 813940 | Political Organizations | 있음 | 기각 | 선거 주기 의존 + 규제(정치자금법) |
| 813990 | Other Similar Organizations | 미확인 | 기각 | 정의 잡탕 |
| 814110 | Private Households | 없음 | 기각 | 사업체 아님. 오디언스 성립 불가 |

### 섹터 92 — 공공행정 (29개)

> 이 섹터는 **구조적으로 전 코드가 정부·기관 조달**이다. 솔로 셀프서브(개인이 신용카드로 결제) 모델이 원천적으로 성립하지 않으며, 입찰·계약·보안인증 요구가 1인 개발 범위를 벗어난다. 단, 예외 가능성이 있는 922160만 별도 검증했다.

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 921110 | Executive Offices | 없음 | 기각 | 정부 조달 |
| 921120 | Legislative Bodies | 없음 | 기각 | 정부 조달 |
| 921130 | Public Finance Activities | 없음 | 기각 | 정부 조달 |
| 921140 | Executive and Legislative Offices, Combined | 없음 | 기각 | 정부 조달 |
| 921150 | American Indian and Alaska Native Tribal Governments | 미확인 | 기각 | 미국 특수 관할. 한국 시장 무관 + 기관 조달 |
| 921190 | Other General Government Support | 없음 | 기각 | 정부 조달 |
| 922110 | Courts | 없음 | 기각 | 정부 조달·보안 요건 |
| 922120 | Police Protection | 없음 | 기각 | CJIS 등 보안인증 요구. 1인 개발 불가 |
| 922130 | Legal Counsel and Prosecution | 없음 | 기각 | 정부 조달 |
| 922140 | Correctional Institutions | 없음 | 기각 | 정부 조달·보안 |
| 922150 | Parole Offices and Probation Offices | 없음 | 기각 | 정부 조달 |
| 922160 | Fire Protection | **있음** | 조건부후보(단, 미국 한정) | 자원소방대 전용 SW 유료 시장 확인: 소형 부서 기준 약 $99/월부터(Resgrid, Responserack, Station Boss, Active911, ResponseMaster). NFIRS/NERIS 보고 규제 schlep 큼. **그러나 미국 제도 종속 + 구매 주체는 부서(기관)** → 한국 시장 한정 프로젝트 제약과 충돌 |
| 922190 | Other Justice, Public Order, and Safety Activities | 미확인 | 기각 | 정부 조달 |
| 923110 | Administration of Education Programs | 없음 | 기각 | 정부 조달 |
| 923120 | Administration of Public Health Programs | 없음 | 기각 | 정부 조달 |
| 923130 | Administration of Human Resource Programs | 없음 | 기각 | 정부 조달 |
| 923140 | Administration of Veterans' Affairs | 없음 | 기각 | 정부 조달 |
| 924110 | Administration of Air and Water Resource and Solid Waste Mgmt Programs | 없음 | 기각 | 정부 조달 |
| 924120 | Administration of Conservation Programs | 없음 | 기각 | 정부 조달 |
| 925110 | Administration of Housing Programs | 없음 | 기각 | 정부 조달 |
| 925120 | Administration of Urban Planning and Community/Rural Development | 없음 | 기각 | 정부 조달 |
| 926110 | Administration of General Economic Programs | 없음 | 기각 | 정부 조달 |
| 926120 | Regulation and Administration of Transportation Programs | 없음 | 기각 | 정부 조달 |
| 926130 | Regulation and Administration of Communications, Electric, Gas, Utilities | 없음 | 기각 | 정부 조달 |
| 926140 | Regulation of Agricultural Marketing and Commodities | 없음 | 기각 | 정부 조달 |
| 926150 | Regulation, Licensing, and Inspection of Misc. Commercial Sectors | 없음 | 기각 | 정부 조달 |
| 927110 | Space Research and Technology | 없음 | 기각 | 정부·대형 계약 |
| 928110 | National Security | 없음 | 기각 | 보안 등급 요구 |
| 928120 | International Affairs | 없음 | 기각 | 정부 조달 |

---

## 신규 발굴 유망 후보 (강조)

편향 소스(slofile·마켓플레이스·서브레딧)에서 **구조적으로 잡히지 않는** 오프라인 업종 중, 온라인 커뮤니티와 지불 증거가 **둘 다** 확인된 것만 추림.

| 순위 | NAICS | 오디언스 | 왜 신규인가 | 지불 증거 | 우려 |
|---|---|---|---|---|---|
| **1** | 812220 | 소형·가족 묘지 운영자 | 완전 오프라인·고령 운영자. 어떤 온라인 편향 소스에도 안 잡힘 | CemeteryBase $99/월(연 $899), Cemify(수백 개 중소 묘지), Chronicle, Grave Discover, webCemeteries | 절대 사업자 수 적음. 한국 시장 적용 시 장묘 제도 상이 |
| **2** | 811420 | 리업홀스터리·가구수선 공방 | 산업 규모 $60억인데 전용 SW가 2026년에야 등장 | StitchDesk(2026-03 런칭), TrimQuote, Dunham Software, Upholstery Resource 유료 견적양식 판매 | 창이 닫히는 중(신규 진입자 등장) |
| **3** | 811111 | 독립 정비소 운영자 | 강력한 자생 포럼(6,222명)이 있으나 온라인 제품 커뮤니티가 아니라 편향 소스 미포착 | AutoShopOwner 스폰서 $299.99/년, Alldata Manage Online <$300/월, MyShopManager | 툴 시장 이미 성숙. 세분 니치 필수 |
| **4** | 621340 | 언어치료사(SLP) 등 개원 치료사 | **PMS가 아니라 "치료 자료 구독"이라는 별도 지불 축**이 존재 | The Informed SLP(구독), SLP Now, Speechy Musings, ASHA 공식 커뮤니티 | 자료 제작은 콘텐츠 사업 성격 |
| **5** | 713930 | 소형 마리나 운영자 | 오프라인 시설 사업자 | SlipBoss, MARINAGO, Dockwa, Snag-A-Slip, DockMaster | 사업자 절대 수 적음 |
| **6** | 812210 | 독립 장례업자 | 공룡이 감정적·규제적 이유로 기피 | Kindred, 1Director, Gather, Halcyon, eFD | 보수적 구매 성향 |
| **7** | 611692 | 1~3인 운전학원·독립 강사 | 오프라인 교육업 | Zutobi, Anolla, Goldie, Drivers Ed Solutions | 지역 규제 종속 |
| **8** | 721211 | 가족 운영 캠핑장·RV파크 | 오프라인 시설 | Gracesoft, WebRezPro, Bonfire, Campspot | 계절성 |
| **9** | 722330 | 푸드트럭 운영자 | 이동성이라는 고유 schlep | TouchBistro $69/월, Poster, Toast 전용 모듈 | Toast/Square 킬존 경계 |
| **10** | 712110 / 712120 | 소형 박물관·향토사료관 | 예산 부족으로 오픈소스에 내몰린 명확한 미충족 | WildApricot 100+ 기관, CollectiveAccess/eHive/AtoM 사용 | 예산 상한 낮음 |

**추가 후보(2군)**: 611512(독립 비행교관), 621330(솔로 개원 심리치료사), 811210(전자기기 수리점), 812910(펫케어), 813410(자원봉사 운영 클럽) — 모두 지불 증거는 강하나 **기성 벤더 밀집으로 킬존 위험**이 커서 세분 니치 없이는 진입 불가.

---

## 방법론상 한계 (투명 기록)

- **1차 발화 소스 미도달**: Reddit·G2·Capterra 등 1차 발화 소스는 이 단계에서 직접 조회하지 않았고, WebSearch 결과 스니펫과 벤더/포럼 페이지 제목 수준으로만 확인했다. **여기서 "지불 증거"라 표기한 것은 "전용 유료 제품과 공개 가격이 존재한다"는 수준의 증거**이며, 사용자 발화 기반 1차 지불 증거가 아니다. 후속 단계에서 1차 소스 채굴이 반드시 필요하다.
- **"미확인" 처리**: WebSearch로 커뮤니티 존재를 확인하지 못한 코드는 추측으로 채우지 않고 "미확인"으로 두었다. 다만 이들 대부분은 커뮤니티 여부와 무관하게 구조적 사유(기관 조달·정의 잡탕·업종 소멸)로 기각되었다.
- **한국 시장 제약 미반영**: 본 조사의 판정 기준은 브리프대로 "온라인 커뮤니티 + 지불 증거"이며, 프로젝트의 한국 시장 한정 제약은 반영하지 않았다. 상위 후보 중 812220(장묘 제도)·922160(NFIRS)·611692(운전면허 제도)는 **한국 적용 시 제도 차이로 재검증이 필요**하다.
