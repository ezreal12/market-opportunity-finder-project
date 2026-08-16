# N5 — NAICS 섹터 51~56 편향제거 교차검증 (완료)

**상태**: 완료 (184/184 코드 개별 판정)

## 요약

| 항목 | 값 |
|---|---|
| 점검한 코드 수 | **184 / 184** (누락 0) |
| 오디언스 후보 총계 | **77** |
| └ ★강력 후보 (지불 증거 확인) | **22** |
| └ 일반 후보 | 20 |
| └ 약한 후보 | 35 |
| 기각 | **107** |

### 주요 기각 사유 분포

| 기각 사유 | 대략 개수 | 대표 코드 |
|---|---|---|
| 법인·대규모 자본 단위여서 솔로 셀프서브 대상 아님 (은행·보험사·통신사·방송사·폐기물 처리시설) | 약 60 | 522110, 517111, 516110, 562212 |
| 잔여/catch-all 범주라 직군 정의 불가 ("All Other~", "Other~") | 약 25 | 512199, 523999, 541990, 562998 |
| 기존 발굴 오디언스와 완전 중복 + 경쟁 과밀(킬존) | 5 | 513210, 541430, 541511, 541512, 541613, 541810 |
| 펀드·신탁 등 법적 실체이며 운영 사업자 아님 | 6 | 525110~525990 |
| 공공·예산조직이라 개인 카드 셀프서브 결제 부적합 | 3 | 519210, 561591, 521110 |
| 한국 시장에 제도 자체가 없거나 모집단 소멸 | 4 | 541191, 561491, 512132, 532282 |

### ★ 이번 교차검증으로 새로 발굴한 유망 후보 (편향 소스에서 놓쳤던 것)

기존 소스(slofile·마켓플레이스·서브레딧)는 "온라인 네이티브 직군"에 편향돼 있었다. 아래는 **겉보기에 완전히 오프라인이지만 실제로는 월 $19~200짜리 업종 전용 SaaS를 이미 결제 중**인 오디언스다 — 이번 검증의 핵심 수확.

| NAICS | 오디언스 | 확인된 지불 증거 | 커뮤니티 |
|---|---|---|---|
| **561720** | 1인/소형 청소업체 | ZenMaid $19~99/mo, Jobber $29~349/mo | ZenMaid 운영자 커뮤니티 8,000+ |
| **524210** | 1인 보험대리점·설계사 | Agent CRM $97/mo, InsurAMS $99/mo, HawkSoft·QQCatalyst $85~200/user/mo | Agent CRM 커뮤니티, 설계사 카페 |
| **541350** | 홈인스펙터(건물점검) | Spectora $109/mo, InspectPro $39/mo | InterNACHI 등 |
| **531320** | 솔로 감정평가사 | Start Deck·Appraise-It Pro·Appraisal Inbox·DataMaster Pro (구독형) | **AppraisersForum.com** (전용 대형 포럼) |
| **541930** | 프리랜스 번역가 | Trados ~£30~40/mo, memoQ €360/yr(영구 €620) | **ProZ.com** (공동구매까지 운영) |
| **541921/541922** | 1인 사진 스튜디오 | Studio Ninja $16~40/mo, Pixieset $10~40/mo, ShootProof $9.99~50/mo | 사진작가 커뮤니티 다수 |
| **561510** | 독립 여행 어드바이저 | Travefy $39/mo, TravelJoy $19/mo — **host 소속 어드바이저의 87%가 CRM 사용** | HostAgencyReviews, host agency 커뮤니티 |
| **561710 / 561730** | 방역·조경 1인 업체 | PestRoutes, Jobber, Yardbook | 업종 운영자 커뮤니티 |
| **522310** | 대출상담사/모기지 브로커 | CRM·LOS 결제 | r/loanoriginators, 대출상담사 카페 |
| **512240** | 인디 레코딩 스튜디오 | Jammed, Sonido, Anolla, NoisyCamp | Gearspace, r/audioengineering |

> **한국 시장 이식 시 주의**: 위 지불 증거는 대부분 미국 기준이다. 한국 모집단이 실재하는 것(청소·조경·방역·설계사·감정평가사·번역가·사진 스튜디오·세무/기장·1인 인테리어·중개사무소)과, 제도가 달라 이식이 어려운 것(541120 공증, 541191 타이틀, 561491 리포제션)을 구분했다. 표의 "사유" 열에 개별 표기.

> **다음 단계 권고**: ★강력 후보 22개는 이미 전용 SaaS 공급이 존재하는 경우가 많다 → **킬존 판별(공급 과밀 여부)을 별도로 돌려야 한다.** 특히 531210(중개사무소), 541430(제외됨), 561720(청소)은 공급이 두터움.

---

**대상**: NAICS 2022 6자리 코드 중 51~56 섹터 전체 **184개**
**대상**: NAICS 2022 6자리 코드 중 51~56 섹터 전체 **184개**
**소스 파일**: `.claude/skills/market-opportunity-finder/references/data/naics-2022-6digit.csv`
**판정 기준**: (1) 온라인으로 모이는 커뮤니티가 있는가 (2) 솔로/소형 사업자가 **이미 전용 도구에 돈을 쓰는가** (3) 셀프서브 SaaS로 도달 가능한가 — 셋 다 충족해야 "오디언스후보"

---

## 진행 상황

| 배치 | 코드 범위 | 상태 |
|---|---|---|
| 1 | 512110~521110 (30개) | 완료 |
| 2 | 522110~531390 (43개) | 완료 |
| 3 | 532111~541519 (39개) | 완료 |
| 4 | 541611~551114 (28개) | 완료 |
| 5 | 561110~562998 (44개) | 완료 |

---

## 배치 1 — 정보 산업(51) + 금융 도입부 (512110~521110, 30개)

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 512110 | Motion Picture and Video Production | 있음 (r/videography, No Film School, Filmmakers Discord) | **오디언스후보** | 1인 프로덕션/영상제작자 다수, Adobe·Frame.io·Milanote 등 이미 유료 결제 |
| 512120 | Motion Picture and Video Distribution | 없음 | 기각 | 배급은 법인 단위, 솔로 셀프서브 대상 아님 |
| 512131 | Motion Picture Theaters (except Drive-Ins) | 없음 | 기각 | 오프라인 극장 운영, 온라인 집결·셀프서브 결제 구조 없음 |
| 512132 | Drive-In Motion Picture Theaters | 없음 | 기각 | 모집단 극소수(수백 개 수준), 시장 규모 미달 |
| 512191 | Teleproduction and Other Postproduction Services | 있음 (r/editors, Lift Gamma Gain, Blackmagic 포럼) | **오디언스후보** | 프리랜서 편집자·컬러리스트, DaVinci Studio·Frame.io·리뷰툴 이미 결제 |
| 512199 | Other Motion Picture and Video Industries | 미확인 | 기각 | 잔여 범주(catch-all)로 직군 정의 불가 |
| 512230 | Music Publishers | 있음 (r/musicbusiness, 자가퍼블리싱 커뮤니티) | **오디언스후보** | 인디 아티스트 자가 퍼블리싱, Songtrust·DistroKid 등 이미 결제 |
| 512240 | Sound Recording Studios | 있음 (Gearspace, r/audioengineering) | **오디언스후보** | 전용 SaaS 다수 실재(Jammed, Sonido, Anolla, NoisyCamp) = 지불 증거 확인. 단 공급 이미 있음 |
| 512250 | Record Production and Distribution | 있음 | **오디언스후보** | 1인 인디 레이블, DistroKid·Symphonic 결제. 512230과 중복 높음 |
| 512290 | Other Sound Recording Industries | 있음 (팟캐스터·오디오북 내레이터 커뮤니티) | **오디언스후보** | 팟캐스트/오디오북 제작자, Descript·Riverside 등 이미 결제 |
| 513110 | Newspaper Publishers | 있음 (LION Publishers 등) | 기각 | 한국 시장에서 1인 지역신문의 셀프서브 도구 지불 증거 미확인 |
| 513120 | Periodical Publishers | 없음 | 기각 | 잡지사는 법인 단위, 솔로 셀프서브 아님 |
| 513130 | Book Publishers | 있음 (r/selfpublish, KDP 커뮤니티, 20BooksTo50k) | **★강력 후보** | 인디 자가출판 작가. Vellum·Atticus·Publisher Rocket·BookFunnel 등 유료 도구 생태계 확립 |
| 513140 | Directory and Mailing List Publishers | 있음 (Indie Hackers 디렉토리 빌더) | **오디언스후보** | 1인 디렉토리 사이트 운영자, SEO·리스트 도구 이미 결제 |
| 513191 | Greeting Card Publishers | 있음 (Etsy 판매자 커뮤니티와 중첩) | 오디언스후보(약) | 소규모 디자이너, 다만 Etsy 셀러 오디언스와 사실상 동일 |
| 513199 | All Other Publishers | 있음 (뉴스레터 운영자 커뮤니티) | **★강력 후보** | 독립 뉴스레터/퍼블리셔, Substack·beehiiv·Ghost 유료 티어 결제 확립 |
| 513210 | Software Publishers | 있음 | 기각 | 기존 오디언스(인디 개발자)와 완전 중복 + 공룡·경쟁 과밀 |
| 516110 | Radio Broadcasting Stations | 없음 | 기각 | 방송 법인, 솔로 아님 |
| 516120 | Television Broadcasting Stations | 없음 | 기각 | 방송 법인, 솔로 아님 |
| 516210 | Media Streaming, Social Networks, Other Content Providers | 없음(사업자 기준) | 기각 | 플랫폼 사업자 = 법인. 개별 크리에이터는 이 코드의 사업체가 아님 |
| 517111 | Wired Telecommunications Carriers | 없음 | 기각 | 통신 인프라 사업자, 솔로 셀프서브 불가 |
| 517112 | Wireless Telecommunications Carriers | 없음 | 기각 | 동일 |
| 517121 | Telecommunications Resellers | 미확인 | 기각 | MVNO 재판매업, 규제·법인 단위 |
| 517122 | Agents for Wireless Telecommunications Services | 미확인 | 기각 | 대리점 오프라인 중심, 온라인 집결 미확인 |
| 517410 | Satellite Telecommunications | 없음 | 기각 | 대규모 인프라 |
| 517810 | All Other Telecommunications | 미확인 | 기각 | 잔여 범주 |
| 518210 | Computing Infrastructure, Data Processing, Web Hosting | 있음 (WebHostingTalk, r/webhosting) | 오디언스후보(약) | 1인 호스팅·MSP 사업자 존재, WHMCS·Blesta 결제. 다만 공급 과밀 |
| 519210 | Libraries and Archives | 있음 (사서 커뮤니티) | 기각 | 공공·예산조직 조달 구조, 개인 카드 셀프서브 결제 부적합 |
| 519290 | Web Search Portals and All Other Information Services | 미확인 | 기각 | 잔여 범주, 직군 정의 불가 |
| 521110 | Monetary Authorities-Central Bank | 없음 | 기각 | 중앙은행, 대상 아님 |

## 배치 2 — 금융·보험(52) + 부동산(531) (522110~531390, 43개)

> **주의**: 이 구간이 팀리드가 지적한 "과거 누락 구간"이다. 522310·524210·524291·531210·531320 등 **비-디지털로 보이지만 실제로는 전용 SaaS에 월 $50~200을 쓰는** 직군이 다수 확인됐다.

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 522110 | Commercial Banking | 없음 | 기각 | 은행 법인, 조달 구조 |
| 522130 | Credit Unions | 없음 | 기각 | 조합 법인 |
| 522180 | Savings Institutions and Other Depository Credit | 없음 | 기각 | 규제 금융 법인 |
| 522210 | Credit Card Issuing | 없음 | 기각 | 대형 발급사 |
| 522220 | Sales Financing | 없음 | 기각 | 법인 여신업 |
| 522291 | Consumer Lending | 없음 | 기각 | 규제 대부업 법인 |
| 522292 | Real Estate Credit | 없음 | 기각 | 법인 |
| 522299 | International, Secondary Market, Other Nondepository Credit | 없음 | 기각 | 법인 |
| 522310 | Mortgage and Nonmortgage Loan Brokers | 있음 (r/loanoriginators, 대출상담사 카페) | **★강력 후보** | 1인 모기지 브로커/대출상담사. CRM·LOS 유료 결제 확립. **한국에도 대출상담사 1인 사업자 다수 존재** |
| 522320 | Financial Transactions Processing, Clearinghouse | 없음 | 기각 | 결제 인프라 법인 |
| 522390 | Other Activities Related to Credit Intermediation | 미확인 | 기각 | 잔여 범주 |
| 523150 | Investment Banking and Securities Intermediation | 없음 | 기각 | IB 법인 |
| 523160 | Commodity Contracts Intermediation | 없음 | 기각 | 법인 |
| 523210 | Securities and Commodity Exchanges | 없음 | 기각 | 거래소 |
| 523910 | Miscellaneous Intermediation | 미확인 | 기각 | 잔여 범주 |
| 523940 | Portfolio Management and Investment Advice | 있음 (Kitces, r/CFP, 독립 RIA 커뮤니티) | **오디언스후보** | 독립 자문가, 도구 지출 큼. 단 **한국은 투자자문 규제 강해 1인 셀프서브 진입 제약** |
| 523991 | Trust, Fiduciary, and Custody Activities | 없음 | 기각 | 수탁 법인 |
| 523999 | Miscellaneous Financial Investment Activities | 미확인 | 기각 | 잔여 범주 |
| 524113 | Direct Life Insurance Carriers | 없음 | 기각 | 보험사 법인 |
| 524114 | Direct Health and Medical Insurance Carriers | 없음 | 기각 | 보험사 법인 |
| 524126 | Direct Property and Casualty Insurance Carriers | 없음 | 기각 | 보험사 법인 |
| 524127 | Direct Title Insurance Carriers | 없음 | 기각 | 보험사 법인 |
| 524128 | Other Direct Insurance Carriers | 없음 | 기각 | 보험사 법인 |
| 524130 | Reinsurance Carriers | 없음 | 기각 | 재보험 법인 |
| 524210 | Insurance Agencies and Brokerages | 있음 (Agent CRM 커뮤니티, r/InsuranceAgent, 설계사 커뮤니티) | **★강력 후보 (편향으로 놓쳤던 대표 사례)** | 1인 대리점/설계사. **AMS/CRM 실지불 확인: Agent CRM $97/mo, InsurAMS $99/mo, HawkSoft·QQCatalyst $85~200/user/mo**. 한국 GA 설계사 대응 가능 |
| 524291 | Claims Adjusting | 있음 (독립 손해사정 커뮤니티, adjuster 포럼) | **오디언스후보** | 독립 손해사정사(independent adjuster), Xactimate 등 유료 도구 사용. 한국 손해사정사 1인 사무소 존재 |
| 524292 | Pharmacy Benefit Management and Other TPA | 없음 | 기각 | 법인 TPA |
| 524298 | All Other Insurance Related Activities | 미확인 | 기각 | 잔여 범주 |
| 525110 | Pension Funds | 없음 | 기각 | 법적 실체(fund), 사업자 아님 |
| 525120 | Health and Welfare Funds | 없음 | 기각 | 동일 |
| 525190 | Other Insurance Funds | 없음 | 기각 | 동일 |
| 525910 | Open-End Investment Funds | 없음 | 기각 | 동일 |
| 525920 | Trusts, Estates, and Agency Accounts | 없음 | 기각 | 동일 |
| 525990 | Other Financial Vehicles | 없음 | 기각 | 동일 |
| 531110 | Lessors of Residential Buildings and Dwellings | 있음 (BiggerPockets, r/Landlord, 부동산 카페) | **★강력 후보** | 소규모 임대인. Stessa·RentRedi·Baselane 등 유료 도구 확립. 한국 다가구·오피스텔 임대인 대응 |
| 531120 | Lessors of Nonresidential Buildings | 있음(약) | 오디언스후보(약) | 상업 임대인, 모집단 작고 법인 비중 높음 |
| 531130 | Lessors of Miniwarehouses and Self-Storage Units | 있음 (셀프스토리지 운영자 커뮤니티) | **오디언스후보** | 소규모 운영자, 전용 관리 SW 결제 존재 |
| 531190 | Lessors of Other Real Estate Property | 미확인 | 기각 | 잔여 범주 |
| 531210 | Offices of Real Estate Agents and Brokers | 있음 (r/realtors, 공인중개사 커뮤니티) | **★강력 후보 (팀리드가 지목한 누락 코드)** | 1인 중개사무소. CRM·매물관리 유료 결제 확립. 단 **공급 과밀 = 킬존 위험 별도 검증 필요** |
| 531311 | Residential Property Managers | 있음 | **★강력 후보** | AppFolio·Buildium·Hemlane 등 지불 증거 확립, 소형 PM 세그먼트 존재 |
| 531312 | Nonresidential Property Managers | 있음(약) | 오디언스후보(약) | 법인 비중 높음 |
| 531320 | Offices of Real Estate Appraisers | 있음 (**AppraisersForum.com** — 활성 전용 포럼) | **★강력 후보** | 솔로 감정평가사. 구독형 SW 실지불 확인(Start Deck, Appraise-It Pro, Appraisal Inbox, DataMaster Pro) |
| 531390 | Other Activities Related to Real Estate | 미확인 | 기각 | 잔여 범주 |

## 배치 3 — 임대·리스(532/533) + 전문서비스 전반부(541 법률·회계·설계) (532111~541519, 39개)

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 532111 | Passenger Car Rental | 없음 | 기각 | 대형 렌터카 법인 |
| 532112 | Passenger Car Leasing | 없음 | 기각 | 캐피탈 법인 |
| 532120 | Truck, Utility Trailer, and RV Rental and Leasing | 있음 (RVshare/Outdoorsy 호스트 커뮤니티) | 오디언스후보(약) | 개인 RV 호스트 존재하나 **한국 시장 모집단 극소** |
| 532210 | Consumer Electronics and Appliances Rental | 없음 | 기각 | 대형 렌탈 법인(정수기·가전 렌탈사) |
| 532281 | Formal Wear and Costume Rental | 있음(약) | 오디언스후보(약) | 소규모 대여점, Booqable·Rentle 등 대여관리 SaaS 실재 |
| 532282 | Video Tape and Disc Rental | 없음 | 기각 | 사양 산업, 모집단 소멸 |
| 532283 | Home Health Equipment Rental | 미확인 | 기각 | 온라인 집결 미확인 |
| 532284 | Recreational Goods Rental | 있음(약) | 오디언스후보(약) | 서프·자전거·스키 대여점, 예약 SaaS 결제 존재 |
| 532289 | All Other Consumer Goods Rental | 있음(약) | 오디언스후보(약) | 파티·장비 대여업, Booqable 계열 지불 증거 |
| 532310 | General Rental Centers | 있음(약) | 오디언스후보(약) | 종합 렌탈센터, 위 3개와 사실상 동일 오디언스 |
| 532411 | Commercial Air, Rail, Water Equipment Rental | 없음 | 기각 | 자본집약 법인 |
| 532412 | Construction, Mining, Forestry Machinery Rental | 없음 | 기각 | 중장비 법인 |
| 532420 | Office Machinery and Equipment Rental | 없음 | 기각 | 법인 리스 |
| 532490 | Other Commercial and Industrial Machinery Rental | 없음 | 기각 | 법인 리스 |
| 533110 | Lessors of Nonfinancial Intangible Assets | 없음 | 기각 | 라이선싱 법인, 사업체 정의 모호 |
| 541110 | Offices of Lawyers | 있음 (r/LawFirm, 변호사 커뮤니티) | **★강력 후보** | 1인 법률사무소. Clio·MyCase 등 실무관리 SaaS 지불 증거 확립. 한국 개업 변호사 1인 사무소 다수 |
| 541120 | Offices of Notaries | 있음 (NNA, Notary Cafe, 모바일 노터리 커뮤니티) | 오디언스후보(약) | 커뮤니티는 강하나 주 플랫폼(Snapdocs)이 **노터리에게 무료** = 직접 지불 증거 약함. **한국 공증 제도 상이 → 이식성 낮음** |
| 541191 | Title Abstract and Settlement Offices | 있음 | 기각 | 미국 타이틀 제도 특유, 한국 시장 부재 |
| 541199 | All Other Legal Services | 미확인 | 기각 | 잔여 범주 |
| 541211 | Offices of Certified Public Accountants | 있음 (r/Accounting, 회계사 커뮤니티) | **★강력 후보** | 1인 회계사무소, 회계·조서 SaaS 결제 확립 |
| 541213 | Tax Preparation Services | 있음 (세무사·기장대리 커뮤니티) | **★강력 후보** | 한국 세무사/기장 1인 사무소 모집단 큼, 이미 세무 SW 결제 |
| 541214 | Payroll Services | 있음(약) | 오디언스후보 | 급여 아웃소싱 소형업체, 급여 SW 결제 |
| 541219 | Other Accounting Services | 있음 (프리랜서 부기 커뮤니티 강함) | **★강력 후보** | 프리랜스 bookkeeper. QBO/Xero 파트너 + 부가 도구 결제 확립 |
| 541310 | Architectural Services | 있음 (건축사 커뮤니티) | **오디언스후보** | 1인 건축사사무소, CAD/BIM·프로젝트 도구 결제 |
| 541320 | Landscape Architectural Services | 있음(약) | 오디언스후보(약) | 모집단 작음 |
| 541330 | Engineering Services | 있음(약) | 오디언스후보(약) | 1인 엔지니어링 사무소 존재하나 분야별로 파편화 |
| 541340 | Drafting Services | 있음 (프리랜스 CAD 커뮤니티) | **오디언스후보** | 프리랜서 제도사, CAD 라이선스·도면 협업툴 결제 |
| 541350 | Building Inspection Services | 있음 (InterNACHI, 홈인스펙터 커뮤니티) | **★강력 후보** | **Spectora $109/mo, InspectPro $39/mo 등 솔로 전용 SaaS 실지불 확인**. 한국 홈인스펙션/사전점검 시장 성장 중 |
| 541360 | Geophysical Surveying and Mapping Services | 없음 | 기각 | 장비 자본집약, 법인 |
| 541370 | Surveying and Mapping (except Geophysical) | 있음(약) | 오디언스후보(약) | 1인 측량사무소, 전용 SW 결제. 한국은 지적측량 공사 독점 영역 존재 |
| 541380 | Testing Laboratories and Services | 없음 | 기각 | 시설·인증 필요, 솔로 불가 |
| 541410 | Interior Design Services | 있음 (r/InteriorDesign 실무, 디자이너 커뮤니티) | **★강력 후보** | 1인 인테리어 디자이너. Houzz Pro·Ivy(Houzz) 등 유료 SaaS 확립. 한국 1인 인테리어 실장 다수 |
| 541420 | Industrial Design Services | 있음(약) | 오디언스후보(약) | 모집단 작고 대형 스튜디오 비중 높음 |
| 541430 | Graphic Design Services | 있음 | 기각 | **기존 발굴 오디언스와 완전 중복 + 공룡·경쟁 과밀(킬존)** |
| 541490 | Other Specialized Design Services | 미확인 | 기각 | 잔여 범주 |
| 541511 | Custom Computer Programming Services | 있음 | 기각 | 기존 오디언스(프리랜스 개발자) 중복, 편향 소스에서 이미 커버 |
| 541512 | Computer Systems Design Services | 있음 | 기각 | 동일 중복 |
| 541513 | Computer Facilities Management Services | 있음(약) | 오디언스후보(약) | 소형 MSP, 518210과 중복 |
| 541519 | Other Computer Related Services | 미확인 | 기각 | 잔여 범주 |

## 배치 4 — 전문서비스 후반부(541 컨설팅·R&D·광고·기타) + 지주회사(55) (541611~551114, 28개)

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 541611 | Administrative and General Management Consulting | 있음 | 오디언스후보(약) | 1인 컨설턴트 다수지만 페인이 파편화, 범용 도구로 충족 중 |
| 541612 | Human Resources Consulting Services | 있음(약) | 오디언스후보(약) | 1인 HR 컨설턴트, 모집단 작음 |
| 541613 | Marketing Consulting Services | 있음 | 기각 | 기존 오디언스 중복 + 마케팅 SaaS 공룡 과밀(킬존) |
| 541614 | Process, Physical Distribution, and Logistics Consulting | 있음(약) | 오디언스후보(약) | 모집단 작고 프로젝트 단위 |
| 541618 | Other Management Consulting Services | 미확인 | 기각 | 잔여 범주 |
| 541620 | Environmental Consulting Services | 있음(약) | 오디언스후보(약) | 규제 보고 페인 존재 가능, 한국은 법인 비중 높음 |
| 541690 | Other Scientific and Technical Consulting Services | 미확인 | 기각 | 잔여 범주 |
| 541713 | R&D in Nanotechnology | 없음 | 기각 | 연구기관·법인, 셀프서브 아님 |
| 541714 | R&D in Biotechnology | 없음 | 기각 | 동일 |
| 541715 | R&D in Physical, Engineering, Life Sciences | 없음 | 기각 | 동일 |
| 541720 | R&D in Social Sciences and Humanities | 없음 | 기각 | 동일 |
| 541810 | Advertising Agencies | 있음 | 기각 | 기존 오디언스 중복 + 과밀 |
| 541820 | Public Relations Agencies | 있음(약) | 오디언스후보(약) | 1인 PR, 미디어 DB(Muck Rack 등) 결제하나 고가 B2B 시장 |
| 541830 | Media Buying Agencies | 있음(약) | 오디언스후보(약) | 애드테크 공룡 과밀 |
| 541840 | Media Representatives | 미확인 | 기각 | 모집단 소, 정의 모호 |
| 541850 | Indoor and Outdoor Display Advertising | 없음 | 기각 | 옥외광고 = 설비·법인 |
| 541860 | Direct Mail Advertising | 없음 | 기각 | 물류 설비 기반 |
| 541870 | Advertising Material Distribution Services | 없음 | 기각 | 오프라인 배포업 |
| 541890 | Other Services Related to Advertising | 미확인 | 기각 | 잔여 범주 |
| 541910 | Marketing Research and Public Opinion Polling | 있음(약) | 오디언스후보(약) | 1인 리서처 존재, 설문 SaaS 이미 포화 |
| 541921 | Photography Studios, Portrait | 있음 (사진작가 커뮤니티 다수) | **★강력 후보** | **솔로 전용 SaaS 실지불 확인: Studio Ninja $16~40/mo, Pixieset $10~40/mo, ShootProof $9.99~50/mo**. 한국 1인 스튜디오 모집단 큼 |
| 541922 | Commercial Photography | 있음 | **★강력 후보** | 541921과 동일 도구 생태계, 상업 촬영 프리랜서 |
| 541930 | Translation and Interpretation Services | 있음 (**ProZ.com** — 전용 대형 커뮤니티 + 공동구매까지 운영) | **★강력 후보** | **CAT 툴 실지불 확인: Trados 프리랜서 ~£30~40/mo, memoQ €360/yr(영구 €620)**. 프리랜스 번역가는 도구 지출이 직업 필수 |
| 541940 | Veterinary Services | 있음 (수의사 커뮤니티) | **오디언스후보** | 1인 동물병원, PIMS(진료관리 SW) 결제 확립. 단 의료 규제·기존 벤더 락인 강함 |
| 541990 | All Other Professional, Scientific, and Technical Services | 미확인 | 기각 | 잔여 범주 |
| 551111 | Offices of Bank Holding Companies | 없음 | 기각 | 지주회사, 사업 운영 주체 아님 |
| 551112 | Offices of Other Holding Companies | 없음 | 기각 | 동일 |
| 551114 | Corporate, Subsidiary, and Regional Managing Offices | 없음 | 기각 | 대기업 본사 조직 |

## 배치 5 — 행정지원·폐기물(56) (561110~562998, 44개)

> **이 배치가 편향제거 수확이 가장 큰 구간이다.** 청소·조경·방역·열쇠 같은 "전혀 디지털로 안 보이는" 현장 서비스업이 실제로는 월 $19~99짜리 필드서비스 SaaS를 쓰고 있고, 벤더가 직접 운영하는 수천 명 규모 온라인 커뮤니티가 존재한다.

| NAICS | 제목 | 온라인 커뮤니티 | 판정 | 사유 |
|---|---|---|---|---|
| 561110 | Office Administrative Services | 있음(약) | 오디언스후보(약) | 정의 광범위, 직군 특정 어려움 |
| 561210 | Facilities Support Services | 없음 | 기각 | 대형 위탁운영 법인 |
| 561311 | Employment Placement Agencies | 있음 (r/recruiting, 리크루터 커뮤니티) | **오디언스후보** | 1인 리크루터, ATS/소싱 도구 결제 확립. 단 채용 SaaS 과밀 |
| 561312 | Executive Search Services | 있음 (헤드헌터 커뮤니티) | **오디언스후보** | 1인 서치펌 다수, 후보자 관리 도구 결제. 한국 헤드헌터 개인사업자 모집단 큼 |
| 561320 | Temporary Help Services | 없음 | 기각 | 인력파견 법인, 규제 |
| 561330 | Professional Employer Organizations | 없음 | 기각 | 법인 |
| 561410 | Document Preparation Services | 있음 (VA 커뮤니티) | 오디언스후보(약) | 프리랜스 문서작성/VA, 범용 도구로 충족 중 |
| 561421 | Telephone Answering Services | 있음(약) | 오디언스후보(약) | 소형 응대 대행, 모집단 작음 |
| 561422 | Telemarketing Bureaus and Other Contact Centers | 없음 | 기각 | 콜센터 법인 |
| 561431 | Private Mail Centers | 있음(약) | 오디언스후보(약) | 소형 사서함·배송대행, 모집단 작음 |
| 561439 | Other Business Service Centers (including Copy Shops) | 있음(약) | 오디언스후보(약) | 소형 인쇄소, 주문관리 페인 존재 |
| 561440 | Collection Agencies | 있음(약) | 오디언스후보(약) | 채권추심 규제 강함, 한국은 신용정보사 허가제 |
| 561450 | Credit Bureaus | 없음 | 기각 | 대형 신용평가 법인 |
| 561491 | Repossession Services | 미확인 | 기각 | 한국 제도 부재 |
| 561492 | Court Reporting and Stenotype Services | 있음 (속기사 커뮤니티) | **오디언스후보** | 프리랜스 속기사, 전용 SW·전사 도구 결제. 한국 속기사 프리랜서 존재 |
| 561499 | All Other Business Support Services | 미확인 | 기각 | 잔여 범주 |
| 561510 | Travel Agencies | 있음 (host agency 커뮤니티, HostAgencyReviews) | **★강력 후보** | **Travefy $39/mo, TravelJoy $19/mo, 업계 CRM $20~50/mo. "host 소속 어드바이저의 87%가 CRM 사용"** = 지불 증거 매우 강함 |
| 561520 | Tour Operators | 있음 (소형 투어 운영자 커뮤니티) | **★강력 후보** | Rezdy·FareHarbor·Bokun 등 예약 SaaS 생태계 확립. 한국 소형 투어·액티비티 사업자 대응 |
| 561591 | Convention and Visitors Bureaus | 없음 | 기각 | 공공기관 |
| 561599 | All Other Travel Arrangement and Reservation Services | 있음(약) | 오디언스후보(약) | 561510과 중복 |
| 561611 | Investigation and Personal Background Check Services | 있음(약) | 오디언스후보(약) | 사설조사업, **한국은 탐정업 규제로 업무범위 제약** |
| 561612 | Security Guards and Patrol Services | 없음 | 기각 | 경비업 허가 법인, 인력 기반 |
| 561613 | Armored Car Services | 없음 | 기각 | 대형 법인 |
| 561621 | Security Systems Services (except Locksmiths) | 있음(약) | 오디언스후보(약) | 소형 설치업체, 필드서비스 SaaS 사용 |
| 561622 | Locksmiths | 있음 (r/Locksmith 등) | **오디언스후보** | 1인 출장 열쇠업, 필드서비스/디스패치 SaaS 결제 |
| 561710 | Exterminating and Pest Control Services | 있음 (방역업 운영자 커뮤니티) | **★강력 후보** | PestRoutes·Jobber 등 업종 전용 SaaS 확립, 1인 방역업 모집단 큼 |
| 561720 | Janitorial Services | 있음 (**ZenMaid 8,000+ 운영자 커뮤니티**) | **★강력 후보 (편향으로 놓치기 가장 쉬운 사례)** | **ZenMaid $19~99/mo, Jobber $29~349/mo 실지불 확인.** 완전 오프라인처럼 보이지만 실제 SaaS 시장 형성됨 |
| 561730 | Landscaping Services | 있음 (조경·잔디 운영자 커뮤니티) | **★강력 후보** | Jobber·Yardbook·LawnStarter 등 지불 증거. 한국 조경·정원관리 1인 업체 존재 |
| 561740 | Carpet and Upholstery Cleaning Services | 있음 | **오디언스후보** | 561720과 동일 필드서비스 SaaS 생태계 |
| 561790 | Other Services to Buildings and Dwellings | 있음 (외벽청소·고압세척 커뮤니티 활발) | **오디언스후보** | 창문청소·프레셔워싱 1인 업체, 견적·일정 SaaS 결제 |
| 561910 | Packaging and Labeling Services | 없음 | 기각 | 설비 기반 하청 법인 |
| 561920 | Convention and Trade Show Organizers | 있음(약) | 오디언스후보(약) | 소형 행사 기획자, 이벤트 SaaS 과밀 |
| 561990 | All Other Support Services | 미확인 | 기각 | 잔여 범주 |
| 562111 | Solid Waste Collection | 있음(약) (junk removal 운영자 커뮤니티) | 오디언스후보(약) | 소형 폐기물·이사청소(junk removal) 1인 업체는 Jobber류 사용. 한국은 폐기물 수집운반 허가제 |
| 562112 | Hazardous Waste Collection | 없음 | 기각 | 허가·설비 법인 |
| 562119 | Other Waste Collection | 없음 | 기각 | 동일 |
| 562211 | Hazardous Waste Treatment and Disposal | 없음 | 기각 | 대규모 설비 |
| 562212 | Solid Waste Landfill | 없음 | 기각 | 대규모 설비 |
| 562213 | Solid Waste Combustors and Incinerators | 없음 | 기각 | 대규모 설비 |
| 562219 | Other Nonhazardous Waste Treatment and Disposal | 없음 | 기각 | 대규모 설비 |
| 562910 | Remediation Services | 있음(약) (restoration 업계 커뮤니티) | 오디언스후보(약) | 수해·화재 복구업체가 Encircle·DASH 등 결제. 한국은 특수청소 소형업체 성장 중 |
| 562920 | Materials Recovery Facilities | 없음 | 기각 | 선별시설 법인 |
| 562991 | Septic Tank and Related Services | 있음(약) | 오디언스후보(약) | 정화조 소형업체, 필드서비스 SaaS 사용 |
| 562998 | All Other Miscellaneous Waste Management Services | 미확인 | 기각 | 잔여 범주 |

