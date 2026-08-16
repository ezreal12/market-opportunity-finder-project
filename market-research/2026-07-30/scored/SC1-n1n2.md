# SC1 — N1+N2 (후보 1~69) Step 2 솔로핏 채점

**상태: 완료** — 1~69 전수 채점(표본 없음)

담당: 번호 1~69 (N1 = NAICS 11~23, N2 = NAICS 31~32)
루브릭: 워터링홀≥2 / 셀프서브 가격대 / 이미 SW 결제 / 2~8주 빌드 — 4개 전부 O일 때만 PASS

## 요약

| 구분 | 개수 |
|---|---|
| **PASS (4조건 전부 통과)** | **17** |
| 일부 통과 (1~3개 O) | 52 |
| 전부 미달 (0개 O) | 0 |
| 합계 | 69 |

**PASS 17개**: 1 마켓가드너 · 6 구르메버섯 · 7 마이크로그린 · 9 컷플라워 · 12 육우목장 · 17 양봉 · 21 헌팅아웃피터 · 27 한국 인테리어 시공 · 28 랜드플리퍼 · 34 마감목공/캐비닛샵 · 43 나노브루어리 · 47 핸드위버 · 48 머신자수 디지타이저 · 58 소형 목공소/밀워크 · 64 인디 비누 · 66 3D 프린트팜 · 67 스튜디오 도예가

### 채점 중 드러난 구조적 패턴 (팀리드 판단 필요)

1. **REJECT 52개 중 11개는 "워터링홀만 미달"** (셀프서브·지불·빌드는 전부 O): 20 벌목, 30 유리·글레이징, 33 타일, 38 홈베이커, 39 커피 로스터, 40 핫소스, 42 코티지푸드, 52 인디 의류, 61 소형 인쇄소, 62 스크린프린팅, 65 인디 스킨케어. 이들은 원본 조사가 커뮤니티를 "있음(강)"으로 등급만 매기고 **장소명을 2개 이상 적지 않아** 탈락한 것이지, 워터링홀이 없다고 확인된 게 아니다. 워터링홀 실측 한 번이면 PASS 후보군이 17 → 최대 28로 늘어난다.
2. **워터링홀은 확실한데 지불 증거만 없는 3개**: 19 메이플시럽, 56 포터블 제재소, 68 램프워크. 원본이 "미충족 가능성(기회)"으로 표시한 곳 — 지불 증거 재조사 가치가 있다.
3. **PASS 중 한국 하드필터 충돌 명시**: 21 헌팅(미국 제도 종속), 28 랜드플리퍼(미국 카운티 데이터 종속). **한국 부합이 확인된 PASS는 27(한국 인테리어 시공) 1개뿐**이며, 39 커피 마이크로 로스터(한국 시장 근거 확인된 유일한 ★강)는 워터링홀 미명명으로 REJECT됐다 — 재검토 최우선.
4. **PASS 중 킬존 경보 동반**: 1(공급 포화), 12(공급 존재), 17 양봉(유료앱 과포화). PASS는 Step 2 통과일 뿐 킬존 판정이 아니다.
5. **오디언스 중첩**: 34(238350 마감목공)와 58(321918 밀워크)은 WOODWEB·SawmillCreek을 공유하는 사실상 같은 오디언스 — 이후 단계에서 통합 취급 권고.

| 번호 | 후보명 | 워터링홀≥2 | 셀프서브가격대 | 이미SW결제 | 2~8주빌드 | 종합 | 비고 |
|---|---|---|---|---|---|---|---|
| 1 | 111219 마켓가드너(채소·멜론) | O (No-Till Growers, r/farming, market gardener 커뮤니티) | O | O (Tend·Farmbrite·Local Line) | O (작기계획·CSA 주문관리로 축소 가능) | **PASS** | 공급 포화 = 후속 킬존 심사 필요 |
| 2 | 111331 소규모 U-pick 사과과수원·사이더리 | 불명 (원본 "있음"만, 장소명 없음) | O | X (지불 증거 미측정) | O | REJECT | 지불 증거 부재 |
| 3 | 111332 소규모 빈야드·와이너리 | O (WineBusiness, r/winemaking) | X (InnoVint 셋업 $500+·가격비공개 = 엔터프라이즈 세일즈형) | O (vintrace·InnoVint) | O | REJECT | 셀프서브 가격대 아님 |
| 4 | 111333 딸기 U-pick 농가 | 불명 ("있음(약)"만) | O | X (미측정) | O | REJECT | 단독 시장으로 얇음 |
| 5 | 111334 베리(딸기 외) 농가 | 불명 | O | X (미측정) | O | REJECT | 4번과 동일 논리 |
| 6 | 111411 구르메 버섯 재배 솔로 그로워 | O (Shroomery 게시판, Cornell 그로워 네트워크) | O | O (Sporehubs·Kinoko App·Mushroom Growing Business) | O (배치·수확 기록으로 축소) | **PASS** | ★강 |
| 7 | 111419 마이크로그린 실내재배 창업자 | O (Microgreens Mastermind FB, Microgreens World) | O | O (Microgreen Manager·Tend·Microgreens IQ) | O | **PASS** | ★강 |
| 8 | 111421 소규모 묘목장(Nursery) | 불명 ("있음(중)"만) | O | X (미측정) | O | REJECT | |
| 9 | 111422 컷플라워 농가(farmer-florist) | O (Slow Flowers 600명, Floret Collective, RFFN) | O | O (Rooted Farmers·Emflowered) | O | **PASS** | ★강 |
| 10 | 111940 건초 판매 솔로 농가 | 불명 | O | X (미확인) | O | REJECT | |
| 11 | 111998 기타 특작(메이플시럽 등) | 불명 | O | X | X (잔여분류 = 오디언스 정의 불가) | REJECT | 113210으로 흡수 |
| 12 | 112111 소규모 육우 목장주 | O (CattleToday, r/cattle) | O | O (CattleMax·Herdly) | O (개체·혈통 기록) | **PASS** | 공급 존재 = 킬존 심사 필요 |
| 13 | 112310 소규모 산란계·에그 CSA | 불명 | O | X (미확인) | O | REJECT | |
| 14 | 112320 파스처드 브로일러 솔로 사육자 | 불명 (Salatin 계열 1개 성격) | O | X (미측정) | O | REJECT | |
| 15 | 112410 소규모 양·파이버 사육자 | 불명 (BackYardHerds 1개만 명시) | O | X (미확인) | O | REJECT | |
| 16 | 112420 소규모 유산양·육산양 사육자 | 불명 | O | X (미확인) | O | REJECT | 취미 경계 모호 |
| 17 | 112910 양봉(Apiculture) | O (Beesource, beekeepingforum.co.uk, Flow Forum) | O (Beentry $3.33/월) | O (Beentry·ApiManager·BeeVault·HiveHelp.AI) | O (벌통 점검 기록) | **PASS** | ⚠️ 유료앱 과포화 = 킬존 경보 명시됨 |
| 18 | 113110 소규모 산림 소유주 | 불명 | O | X (미측정) | O | REJECT | |
| 19 | 113210 메이플시럽 슈가메이커 | O (Maple Trader 포럼/장터, 주별 Maple Producers 협회) | O | X (전용 유료 SaaS 얇음 = 지불 증거 미확인) | O | REJECT | 미충족 가능성은 있으나 지불 증거 부재 |
| 20 | 113310 초영세 벌목(1~2크루 로거) | 불명 ("있음(중)", 장소명 없음) | O | O (StumpGeek·Logger's Edge) | O | REJECT | 워터링홀만 보강되면 재검토 가치 |
| 21 | 114210 헌팅 아웃피터·헌팅클럽 매니저 | O (HLRBO, Find A Hunt, HuntingLocator) | O (Easy Lease $29/월·$99/월) | O (Easy Lease·HuntDocs·LodgeRunner) | O | **PASS** | ⚠️ 미국 제도 종속 → 한국 하드필터 탈락 |
| 22 | 115113 커스텀 수확 크루 | 불명 | O | X (미측정) | O | REJECT | |
| 23 | 115116 농지 관리 대행사 | 불명 | X (소수 B2B, 셀프서브 적합성 낮음) | X | O | REJECT | |
| 24 | 211120 소규모 독립 원유 오퍼레이터 | X (전용 발화 커뮤니티 미확인, 업계매체뿐) | O (GreaseBook 웰당 수달러/월) | O | O | REJECT | 한국 시장 부재 |
| 25 | 211130 소규모 천연가스 오퍼레이터 | X (동일) | O | O | O | REJECT | 24번과 동일 |
| 26 | 221114 한국 개인 소규모 태양광 발전사업자 | 불명 (원본 "미확인·카페 존재 추정, 미검증") | O | 불명 (앱은 존재하나 유료 지불 의사 미측정) | O | REJECT | 한국 제약엔 부합 — 워터링홀·지불 실측 시 재검토 1순위 |
| 27 | 236118 한국 소규모 인테리어 시공업체 | O (네이버 인테리어 카페, 다음 카페 견적프로그램 스레드) | O (구형 데스크톱 견적 프로그램 단가대) | O (이디스·InMag 실제 결제 논의 오감) | O (견적·물량 산출로 축소) | **PASS** | ★ 한국 하드필터 부합 |
| 28 | 237210 솔로 랜드 플리퍼(공지 투자) | O (Land Investing Online, r/landflipping) | O (Land Portal 월 $60 미만) | O (Land Portal·LandFlip AI·PRYCD) | O | **PASS** | ⚠️ 미국 카운티 데이터 종속 → 한국 제약 충돌 |
| 29 | 238140 벽돌·석공 계약자 | 불명 ("있음(중)") | O | X (전용 도구 확인 안 됨) | O | REJECT | 미충족 가능성 있으나 지불 증거 없음 |
| 30 | 238150 유리·글레이징 계약자 | 불명 ("있음(중)", 장소명 없음) | O | O (GlassBiller·Glazier·GlassManager 월구독) | O | REJECT | 워터링홀 보강 시 재검토 가치 |
| 31 | 238310 석고보드·단열 계약자 | 불명 | O | X (전용 도구 얇음) | O | REJECT | |
| 32 | 238330 바닥(Flooring) 계약자 | 불명 ("있음(중)") | 불명 (솔로 저가 셀프서브 슬라이스 얇음) | O (Conx·Houzz Pro takeoff) | O | REJECT | 한국은 공백 — 한국 워터링홀 실측 시 재검토 |
| 33 | 238340 타일·테라조 계약자 | 불명 ("있음(중)") | O (QuoteIQ 등 저가) | O (TileForeman·QuoteIQ) | O | REJECT | 한국 공백 — 워터링홀 보강 시 재검토 |
| 34 | 238350 소형 캐비닛·마감목공 샵 | O (WOODWEB, LumberJocks, Sawmill Creek, Woodworking Talk) | O (SketchList 3D = 소형 샵 대상 유료) | O | O ("소형 샵용 적정 가격 도구 없음" 발화 반복) | **PASS** | ★강 — 전형적 언더서브드 |
| 35 | 311351 bean-to-bar 마이크로 초콜릿 제작자 | 불명 (원본 "있음"만) | O | X (전용 유료도구 미확인) | O | REJECT | |
| 36 | 311352 쇼콜라티에·커스텀 초콜릿 소상공 | 불명 | O | X (311811 도구와 중첩, 전용 미확인) | O | REJECT | |
| 37 | 311513 아티산 치즈메이커 | 불명 ("포럼 존재", 이름 없음) | O | X (유료도구 미확인) | O (배치·숙성 기록) | REJECT | |
| 38 | 311811 홈베이커·코티지 베이커리 | 불명 (CakeCentral 1곳만 명명) | O (CakeBoss $15~25/월) | O (CakeBoss·Bakesy·My Custom Bakes) | O (주문·원가 관리) | REJECT | ★강 후보인데 워터링홀 1곳뿐 — **실측 보강 시 PASS 유력** |
| 39 | 311920 커피 마이크로 로스터 | 불명 ("대형 커뮤니티"라 하나 장소명 없음) | O (Cropster £50~/월, CAFE €39/월) | O (Cropster·CAFE·Artisan·Firescope) | O (로스팅 프로파일·배치 기록) | REJECT | ⚠️ **강 17개 중 한국 시장 근거 확인된 유일 후보** — 워터링홀 실측 최우선 |
| 40 | 311941 핫소스·소스 소상공 | 불명 (TheHotPepper 1곳만) | O (KitchenSync $14.99/월) | O (ReciPal·KitchenSync·FoodLabelMaker) | O (FDA 라벨 생성) | REJECT | 워터링홀 보강 시 PASS 유력 |
| 41 | 311942 소형 스파이스 블렌더 | 불명 | O | X (311941/311999 도구로 커버, 전용 없음) | O | REJECT | |
| 42 | 311999 코티지푸드 제작자 전반 | 불명 (장소명 없음) | O | O (라벨링·원가 SaaS의 실질 타겟) | O | REJECT | 주별 상이 규제 = 미국 종속 |
| 43 | 312120 나노브루어리·홈브루어 | O (HomebrewTalk, The Homebrew Forum) | O (Brewfather $2/월) | O (Brewfather·Ekos·TTB Tamer 600+사) | O (레시피·발효 기록) | **PASS** | 홈브루어→나노브루어리 전환 경로 명확 |
| 44 | 312130 소형 와이너리 | 불명 (원본 "있음"만) | X (InnoVint 가격 비공개·셋업 $500+ = 엔터프라이즈 세일즈형) | O (InnoVint·ShipCompliant·TTB Tamer) | O | REJECT | 셀프서브 명시적 아님 |
| 45 | 312140 크래프트 증류소 | 불명 (ACSA 협회 1곳만) | 불명 (Ekos·Barrel Clarity 가격 미공개) | O (TTB 규제보고에 이미 지불) | O | REJECT | |
| 46 | 313110 인디 염색사·핸드스피너 | 불명 (Ravelry 1곳) | O | X (전용도구 없음, 315120과 중첩) | O | REJECT | |
| 47 | 313210 핸드위버(수직기) | O (핸드위버 길드 HGA, School of Weaving 포럼) | O | O (Fiberworks PCW 유료, Handweaving.net 구독) | O (직조 드래프트·계산) | **PASS** | 취미/직업 경계 모호 = 지불층 두께 후속 확인 필요 |
| 48 | 313220 머신자수 디지타이저 | O (Hatch Academy, FB 그룹 수천명) | O (Hatch $1.50/일) | O (Hatch·Embrilliance·Embird) | O | **PASS** | ★강 |
| 49 | 314110 터프팅(러그) 제작자 | 불명 (Tuft the World 허브 1곳) | O | X (전용 SaaS 지불 증거 미확인) | O | REJECT | 붐은 있으나 지불 증거 없음 |
| 50 | 315120 니트 패턴 디자이너 | 불명 (Ravelry 1곳) | O | X (디자이너용 전용 유료도구 미확인) | O | REJECT | NAICS 코드 정합성도 낮음 |
| 51 | 315210 봉제 하청 | 불명 | O | X | O | REJECT | 결집도는 315250이 높음 |
| 52 | 315250 인디 의류 브랜드 | 불명 ("커뮤니티" 있으나 장소명 없음) | O (Rechain $49/user/월) | O (Techpacker·Rechain) | O (테크팩 작성) | REJECT | 워터링홀 보강 시 PASS 유력 |
| 53 | 315990 의류 액세서리 인디 브랜드 | 불명 | O | X (315250에 흡수) | O | REJECT | |
| 54 | 316210 수제화 제작자 | 불명 | O | X (유료도구 미확인) | O | REJECT | 규모 작음 |
| 55 | 316990 레더크래프트 제작자 | 불명 (대형이라 하나 장소명 없음) | O | X (사업형 전용도구 미확인) | O | REJECT | 취미 다수 |
| 56 | 321113 포터블 제재소 1인 사업자 | O (ForestryForum, SawmillCreek) | O | X (전용 SW 지불 증거 확인 **실패**) | O (제재 로그·재고) | REJECT | 워터링홀은 확실 — 지불 증거만 부재 |
| 57 | 321911 목재 창호·도어 제작 | 불명 (WOODWEB 1곳) | O | X (321918/337110과 중첩) | O | REJECT | |
| 58 | 321918 소형 목공소·밀워크 | O (WOODWEB, SawmillCreek, CAMheads) | O (Mozaik $95~295/월, CabinetSense 월구독) | O | O | **PASS** | ★강. 34번(238350)과 오디언스 중첩 — 통합 검토 필요. 핵심코드 337110은 N3 인계 |
| 59 | 321992 타이니하우스·셰드 빌더 | 불명 ("존재 추정") | O | X (전용 유료도구 미확인) | O | REJECT | |
| 60 | 322230 인디 문구·플래너 스티커 제작자 | 불명 (Etsy 1곳) | O | X (제작자용 SW 확인 실패, 지불은 소비자측 구독뿐) | O | REJECT | |
| 61 | 323111 소형 상업 인쇄소 | 불명 (원본 "있음"만) | O (Printavo 월구독) | O (Printavo·DecoNetwork) | O | REJECT | 워터링홀 보강 시 재검토 |
| 62 | 323113 스크린프린팅 샵 | 불명 ("있음(강)"이나 장소명 없음) | O | O (Printavo 핵심 타겟) | O | REJECT | ⚠️ 이미 잘 서빙됨 = 킬존 가능성 높음 |
| 63 | 325411 허벌리스트·소형 보충제 브랜드 | 불명 | O | X (325620 계열과 중첩) | O | REJECT | |
| 64 | 325611 인디 비누 제작자 | O (Modern Soapmaking, Making Soap Cosmetics & Candles 매거진 27년) | O (FormulaLedger $19/월 +MoCRA $39) | O (SoapMaker 3·Craftybase·Formulator Online·Ardent Seller) | O (레시피 원가·라벨) | **PASS** | ★강. 단 MoCRA=미국 규제 종속 |
| 65 | 325620 인디 스킨케어·뷰티 브랜드 | 불명 (Beauty Independent 1곳, 업계 매체) | O | O (Cosmetri·Ardent Seller·Formulator Online·CosmaComply) | O | REJECT | ⚠️ MoCRA(2022) = 가장 신선한 schlep — **워터링홀 실측 최우선** |
| 66 | 326199 3D 프린팅 프린트팜 운영자 | O (Reddit·Discord·Etsy 결집도 최상급 — 단 구체 서브레딧/서버명은 미명시) | O (AutoFarm3D 정액 구독) | O (AutoFarm3D(3DQue)·Printago) | O (프린터 큐·주문 자동화) | **PASS** | ★강, 온라인 결집도 최상 |
| 67 | 327110 스튜디오 도예가 | O (Glazy, ClayArtists.org, cone6pots) | O (Insight-Live 유료 멤버십) | O (Insight-Live·GlazeSimulator·PotterPal) | O (유약 계산·소성 기록) | **PASS** | ★강 |
| 68 | 327212 램프워크·핫글라스 아티스트 | O (ISGB, LampworkEtc, WetCanvas, Warm Glass) | O | X (전용 유료 SW 지불 증거 미확인) | O | REJECT | 워터링홀 최상급 — 페인은 판매채널·가격책정 쪽. 지불 증거 재조사 가치 있음 |
| 69 | 327991 카운터탑 가공업체 | 불명 (원본 "있음"만) | 불명 (Moraware $200~400+/월 = 셀프서브 여부 미명시) | O (Moraware 북미 2,600샵·Slabsmith) | O | REJECT | ⚠️ 과점 서빙 = 킬존 가능성 높음 |
