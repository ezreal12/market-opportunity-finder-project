# Phase B+C 검증 최종 보고서 (V-BC_final)

## 라운드별 이력 요약

| Round | Verifier | allPass | Fixable |
|---|---|---|---|
| 1 | V-B | false | 3 |
| 1 | V-C1 | false | 2 |
| 1 | V-C2 (논리 검증) | false | 4 |
| 2 | V-B | false | 1 |
| 2 | V-C1 | false | 3 |
| 2 | V-C2 (논리 검증) | false | 1 |
| 3 | V-B | true | 0 |
| 3 | V-C1 | true | 0 |
| 3 | V-C2 | false | 1 |
| 4 | V-B | false | 2 |
| 4 | V-C1 (정합성 검증) | true | 0 |
| 4 | V-C2 | false | 1 |
| 5 | V-B | true | 0 |
| 5 | V-C1 | true | 0 |
| 5 | V-C2 | false | 1 |
| 6 | V-B | true | 0 |
| 6 | V-C1 | true | 0 |
| 6 | V-C2 | true | 0 |

**최종 상태: ALL PASS (round 6)** — 3개 검증 트랙(V-B, V-C1, V-C2) 모두 6라운드째에 전원 통과로 수렴했다.

---

## 최종 검증 결과 (Round 6, 전체 findings)

### V-B (Round 6, allPass: true)

| # | 항목 | 판정 | 근거 |
|---|---|---|---|
| 1 | raw/ 및 agents/ 파일 실제 존재 | PASS | raw/wanted(21개), raw/jumpit(21개), raw/jobkorea(21개) 파일 모두 실제 존재 확인(ls). agents/W1_wanted.md(7659B), W1_jumpit.md(7634B), W1_jobkorea.md(6430B) 모두 존재 및 내용 확인. |
| 2 | 모든 수치에 출처·조회일시 부착 | PASS | 01_직무사전.md, 02_수요집계.md 모든 절 하단에 '출처: 원본 수집 데이터, 조회일 2026-07-29' 명시. wanted 21개 키워드의 raw data[] 길이를 직접 세어 대조한 결과 doc 표의 원티드 열 수치와 100% 일치(예: ai_backend Inference=4, vLLM=1 등). jumpit/jobkorea totalCount 필드도 raw JSON과 doc 표 수치 전부 일치. |
| 3 | 실패·누락 은폐 여부 | PASS | jumpit 662건 폴백 14개 키워드, jobkorea 노이즈 혼입, wanted raw파일 1페이지(20건)만 저장되어 totalCount와 다를 수 있음, 생성형AI jobkorea 13/20건만 추출 등이 모두 명시적으로 문서화됨. 02_수요집계.md 2-1절은 '카테고리 간 중복(cross-category dedup 미수행)'을 '알려진 한계'로 별도 절을 만들어 정량 근거와 함께 명시(은폐 아님). |
| 4 | 산출 파일 경로/이름 정확성 | PASS | /home/siusiu/test2/research/01_직무사전.md, /home/siusiu/test2/research/02_수요집계.md 정확한 경로/이름으로 존재. |
| 5 (V-B) | 6개 카테고리 각각 유효 키워드 최소 1개 확보 | PASS | 01_직무사전.md 요약: llm_app 5개 전부 유지, mlops 4개 중 3개 유지, ai_backend 4개 전부 유지, ml_eng 2개 전부 유지, search_rec 2개 유지, ondevice 1개 유지(온디바이스 AI). 6개 카테고리 모두 최소 1개 이상. |
| 6 (V-B) | 제외 키워드 근거(0건/결과무관) 명시 여부 | PASS | 제외 4개(AI 인프라, RecSys, 엣지 AI, On-device) 모두 표와 요약에 구체적 근거 기술. 직접 raw 확인 결과 근거가 실제 데이터와 일치: mlops_AI_인프라.json 상위 20건 중 다수가 'MD/마케팅/유튜브 촬영/화장품 브랜드' 등 무관 공고(노이즈 지배 확인됨), ondevice_엣지_AI.json 상위 20건도 온라인판매 MD/마케팅 AE 등 무관 다수 확인됨(문서의 ⚠ 표기와 일치). RecSys는 jobkorea raw 2건 모두 'Data Scientist' 공고로 관련성 낮음이 실제로 확인됨(WebFetch 재조회 결과와도 일치). |
| 7 (V-B) | 카테고리 간 키워드 중복으로 인한 공고 이중집계 여부(raw 3개 이상 확인) | PASS | raw 40개 파일 전체(jumpit 21개 중 신뢰7개, jobkorea 21개 전부)를 python으로 전수 대조. jumpit: raw 91건/고유id 68건/교차카테고리id 17개/교차등장 87회 — 문서 수치와 정확히 일치(개별 사례 id 54554228, 54573134, 54575941/54576008의 소속 카테고리까지 일치). jobkorea: raw 384건/고유giNo 248건/교차카테고리giNo 54개(2개 카테고리 41, 3개 6, 4개 7)/영향행 180건(46.9%) — 문서 수치와 정확히 일치, 카테고리별 영향비율(ml_eng 85.0%, mlops 76.2%, search_rec 50.0%, ai_backend 38.8%, llm_app 29.3%, ondevice 15.0%)도 재계산 결과와 완전 일치. 카테고리 간 중복으로 인한 이중집계가 실제로 존재하며, 문서 2-1절에 정량 근거와 함께 정확히 공개(은폐 아님)됨. |
| 8 | 카테고리 내부 dedup 재현성 검증 | PASS | wanted(id), jumpit신뢰7개(id), jobkorea(giNo) 기준으로 카테고리별 dedup을 직접 재계산: llm_app 0+4+2=6, mlops 0+0+27=27, ai_backend 0+0+11=11, ml_eng 0+0+12=12, search_rec 0+0+9=9, ondevice 0+0+1=1 — 02_수요집계.md 표의 '제거된 중복' 열과 전부 일치. 합계 66건, raw 573→dedup 507 산술도 일치. |
| 9 | 경쟁강도(조회수 중앙값) 재현성 | PASS | jumpit 신뢰가능 7개 파일의 viewCount로 카테고리별 중앙값 재계산: llm_app 0.0, mlops 14.0, ai_backend 25, search_rec 66.0, ondevice 0.0, ml_eng 데이터없음 — 02_수요집계.md 표 수치와 완전 일치. |
| 10 | 무작위 재조회 검증(라운드6, 정렬 인덱스 18~20 = jobkorea RecSys/검색엔지니어/추천시스템) | PASS | WebFetch로 jobkorea 실시간 재조회: RecSys(총 2건, Data Scientist ㈜카카오·[숨고]㈜브레이브모바일 — raw와 완전 일치), 검색 엔지니어(총 152건, 상위 5건 제목·회사 순서까지 raw와 완전 일치), 추천 시스템(재조회 시 총 1,192건 vs raw/doc 1,191건 — 1건 차이는 실시간 채용공고 사이트의 시간차 변동으로 합리적 설명 가능하며 조작 근거 없음). |

**요약**: 01_직무사전.md와 02_수요집계.md를 raw JSON 63개 파일(wanted 21+jumpit 21+jobkorea 21) 및 agents 3개 로그와 전수 대조했다. wanted/jumpit/jobkorea 각 소스별 카테고리 원본 건수, 카테고리 내부 dedup(제거 66건), 카테고리 간 교차중복(jumpit 17개 id/jobkorea 54개 giNo, 구체 사례 giNo까지), 경쟁강도(조회수 중앙값)를 모두 python으로 독립 재계산한 결과 문서에 기재된 수치와 100% 일치했다. 제외된 4개 키워드(AI 인프라·RecSys·엣지 AI·On-device)의 노이즈/무관 근거도 raw 항목을 직접 열람해 실제로 확인했다. 6개 카테고리 모두 최소 1개 이상의 유효 키워드를 확보했다. 무작위 재조회(정렬 인덱스 18~20 = jobkorea 3개 파일: RecSys/검색 엔지니어/추천 시스템)에서도 실시간 WebFetch 결과가 raw 저장값과 거의 완전히 일치(추천시스템만 1건 차이, 시간차로 설명 가능). 카테고리 간 이중집계 문제는 실제로 존재하지만 문서 2-1절에서 정량 근거와 함께 명확히 공개하고 있어 은폐 사례가 아니다. FAIL-FIXABLE/BLOCKED 항목 없음.

---

### V-C1 (Round 6, allPass: true)

| # | 항목 | 판정 | 근거 |
|---|---|---|---|
| 1 | raw/·agents/ 파일 실제 존재 여부 | PASS | ls로 확인: raw/wanted(21개), raw/jumpit(21개), raw/jobkorea(21개) 총 63개 JSON 파일 모두 실존. agents/W1_wanted.md, W1_jumpit.md, W1_jobkorea.md 3개 로그 파일 모두 실존. |
| 2 | 모든 수치에 출처·조회일시 병기 | PASS | 01_직무사전.md, 02_수요집계.md 모두 상단 및 각 섹션 하단에 '출처: 원본 수집 데이터, 조회일 2026-07-29' 반복 명시. 방법론(dedup 키, 집계 대상 파일 범위)도 문서 내 구체적으로 서술됨. |
| 3 | 실패·누락 은폐 여부 | PASS | 점핏 14개 키워드 무필터 폴백(662건) 제외, 잡코리아 생성형AI 20건 중 13건만 추출·나머지 누락 명시, 잡코리아 items에 상시채용/조회수 필드 없어 분모 제외, 카테고리 간 중복 미제거를 '알려진 한계'로 별도 절(2-1) 구성해 정량 근거와 함께 명시. |
| 4 | 산출 파일 경로/이름 정확성 | PASS | /home/siusiu/test2/research/01_직무사전.md, /home/siusiu/test2/research/02_수요집계.md 정확히 해당 이름으로 존재. |
| 5 (V-C1 고유) | 카테고리별 건수가 raw JSON 실제 항목 수와 일치 | PASS | python으로 wanted data[], jumpit(신뢰가능 7파일) result.positions[], jobkorea items[] 길이를 직접 카운트해 카테고리별 합산한 결과: llm_app 31+32+82=145, mlops 24+16+80=120, ai_backend 6+25+80=111, ml_eng 34+0+40=74, search_rec 3+2+42=47, ondevice 0+16+60=76 (총 573) — 02_수요집계.md 표의 'raw 소스별 내역' 열과 100% 일치. 01_직무사전.md의 wanted totalCount(예: AI엔지니어47, LLM엔지니어1 등)와 jumpit totalCount(예: 생성형AI 367, GenAI 105, MLOps 30, Inference 15, vLLM 10, RecSys 2, On-device 472, keywordType 포함) 모두 raw JSON 필드값과 정확히 일치. |
| 6 (V-C1 고유) | dedup 전/후 건수 병기 | PASS | python으로 (source,id/giNo) 튜플 기준 카테고리 내부 dedup을 독립 재계산: llm_app raw145/dedup139/dup6, mlops 120/93/27, ai_backend 111/100/11, ml_eng 74/62/12, search_rec 47/38/9, ondevice 76/75/1 — 02_수요집계.md 2절 표와 정확히 일치(합계 573/507/66도 일치). 카테고리 간(cross-category) 중복도 재계산: 잡코리아 384건 중 고유giNo 248, 2개+카테고리 중복 54개, 영향행 180(46.9%), 카테고리별 영향비율(ml_eng85.0%, mlops76.2%, search_rec50.0%, ai_backend38.8%, llm_app29.3%, ondevice15.0%) 및 분포(2개:41,3개:6,4개:7)가 문서 기재값과 정확히 일치. 점핏도 raw91/unique68/multi-cat17/초과19 및 예시 id들의 카테고리 소속(54554228, 54573134, 54575941, 54576008)이 모두 문서 서술과 일치. |
| 7 (V-C1 고유) | 경쟁강도(viewCount) 지표가 raw 실제 필드값인지 추정치인지 구분 | PASS | jumpit raw position 객체에 실제 viewCount 필드 존재 확인. 신뢰가능 7개 키워드 파일에서 카테고리별 고유id 기준 viewCount 중앙값을 직접 계산한 결과 llm_app0, mlops14, ai_backend25, search_rec66, ondevice0, ml_eng데이터없음 — 02_수요집계.md 표와 정확히 일치. 문서는 원티드(필드 자체 없음)·잡코리아(필드 없음)는 null 처리하고 점핏만 실측값임을 명시적으로 구분해 서술함(추정치로 대체하지 않음). |
| 8 | 무작위 재조회(라운드6→인덱스18부터) 원본 API 대조 | PASS | 정렬된 63개 raw 파일 목록의 인덱스18~20(0-based)인 jobkorea/search_rec_RecSys.json, jobkorea/search_rec_검색_엔지니어.json, jobkorea/search_rec_추천_시스템.json을 WebFetch로 재조회. RecSys: 총2건, 회사명/제목/giNo(49474579, 49671426) 완전 일치. 검색_엔지니어: 총152건 및 상위10개 회사명·제목 순서 완전 일치. 추천_시스템: raw totalCount=1191 vs 재조회 1192(1건 차이, 상위 목록 회사·순서는 거의 동일) — 실시간 채용공고 데이터 특성상 조회 시점 차이(같은 날 다른 시각)로 인한 자연스러운 변동으로 판단되며 조작·과장 근거 없음. |

**요약**: 02_수요집계.md와 01_직무사전.md의 모든 핵심 수치(카테고리별 raw/dedup 건수, 상시채용 비율, viewCount 중앙값, 카테고리 간 교차중복 통계, 각 소스 totalCount)를 raw JSON 63개 파일 전수 재계산 및 3건 WebFetch 재조회로 독립 검증한 결과 전 항목이 문서 기재값과 정확히 일치했다. dedup 방법론(소스별 id/giNo 키 사용), 폴백/노이즈 처리 범위, 카테고리 간 중복 미제거 한계가 모두 정량 근거와 함께 투명하게 명시되어 있어 은폐된 실패·누락도 발견되지 않았다. 6라운드 누적 검증에서 발견된 유의미한 결함이 없어 allPass=true로 판정한다.

---

### V-C2 (Round 6, allPass: true)

| # | 항목 | 판정 | 근거 |
|---|---|---|---|
| 1 | raw/·agents/ 파일 실제 존재 여부 | PASS | raw/wanted(21개), raw/jumpit(21개), raw/jobkorea(21개) 총 63개 파일과 agents/W1_wanted.md, W1_jumpit.md, W1_jobkorea.md 3개 로그 파일 모두 실제 존재함(ls로 확인). 파일명·건수 모두 각 문서 서술과 일치. |
| 2 | 모든 수치에 출처·조회일시 부착 | PASS | 01_직무사전.md, 02_수요집계.md 모두 문서 상단/각 표 하단에 '출처: 원본 수집 데이터, 조회일 2026-07-29'가 반복 명시됨. agents 로그 3건도 각각 조회일시(2026-07-29 KST) 명기. |
| 3 | 실패·누락 은폐 여부 | PASS | 점핏 14/21 키워드 무필터 폴백(662건), 잡코리아 검색정밀도 낮음(노이즈), 생성형AI 20건 중 13건만 추출(나머지 7건 누락 명시, raw 파일 items 길이도 실제 13건으로 확인), RecSys 표본 2건 관련성 낮음, cross-category 중복(점핏 17개/잡코리아 54개 giNo) 등 실패·한계가 04절·2-1절에 구체 수치와 함께 명시되어 은폐 없음. |
| 4 | 산출 파일 경로/이름 정확성 | PASS | /home/siusiu/test2/research/01_직무사전.md, /home/siusiu/test2/research/02_수요집계.md 정확한 이름으로 존재함. |
| 5 | 01_직무사전.md 전체 21개 키워드 3소스 수치 raw/로그 대조 | PASS | python으로 wanted data[] 길이(=keywordCounts 근거), jumpit totalCount(fallback 662 포함), jobkorea totalCount를 raw JSON에서 직접 재계산한 결과 01_직무사전.md의 모든 셀(예: llm_app AI엔지니어 47/662⚠/2,157, ondevice On-device 0/472/74⚠ 등 21개 키워드 전부)이 정확히 일치함. W1_wanted.md 로그 표와도 완전 일치. |
| 6 | 02_수요집계.md raw/dedup 총계 및 카테고리별 수치 재계산 | PASS | wanted(21개 파일 data[] 전량)+jumpit(신뢰 가능 7개 파일 positions[])+jobkorea(21개 파일 items[])를 jq 방식으로 전수 카운트한 결과 raw 573건(98+91+384), 카테고리별 raw 소스내역(llm_app 31+32+82=145, mlops 24+16+80=120, ai_backend 6+25+80=111, ml_eng 34+0+40=74, search_rec 3+2+42=47, ondevice 0+16+60=76) 전부 문서와 정확히 일치. |
| 7 | dedup 후 건수(id/giNo 기준) 재계산 | PASS | wanted id, jumpit id, jobkorea giNo를 키로 카테고리 내부 dedup을 python으로 재계산한 결과 카테고리별 dedup후(139/93/100/62/38/75) 및 제거건수(6/27/11/12/9/1), 합계 dedup 507건/제거 66건 모두 문서 수치와 완전 일치. |
| 8 | 상시채용 비율 재계산 | PASS | wanted due_time(null) + jumpit alwaysOpen(true)로 재계산한 결과 33.3%(21/63), 40.0%(16/40), 19.4%(6/31), 94.1%(32/34), 60.0%(3/5), 0.0%(0/16) 전부 문서와 정확히 일치. |
| 9 | 경쟁강도(조회수 중앙값) 재계산 및 해석 모순 여부 | PASS | jumpit 신뢰 가능 7개 파일의 viewCount로 카테고리별 median 재계산 결과 llm_app 0, mlops 14, ai_backend 25, search_rec 66, ondevice 0, ml_eng 데이터없음(해당 카테고리 jumpit 파일 2개 모두 폴백이라 trusted 데이터 0건) 모두 문서와 일치. 해석 문장('경쟁강도는 점핏 서브셋만 반영, 절대비교보다 참고지표')도 수치와 모순 없음. |
| 10 | 고유 dedup 검증: 반례(동일 회사+포지션명이 별도 잔존) 탐색 | PASS | wanted/jumpit 전체와 jobkorea 21개 파일 전체에서 카테고리 내부 '회사명+제목 완전일치, id/giNo 상이' 사례를 전수 탐색한 결과 단 1건(한화에어로스페이스㈜ 'AI 인력 상시 경력 채용', giNo 49541617 vs 49532007, ondevice_엣지_AI.json)만 발견. 그러나 두 항목의 region 필드가 다름(서울 중구 vs 경기 성남시 외 1)—동일 공고 중복이 아니라 지역별 별도 채용건일 가능성이 높아 giNo 기준 비중복 처리가 타당함. 그 외 wanted·jumpit·jobkorea 전 카테고리에서 실제 중복 누락 사례 없음. |
| 11 | 카테고리 간(cross-category) 중복 claim 검증 | PASS | jumpit: 91건/68 unique id/17개 cross-id/87 occurrences(초과 19) 및 예시(id 54554228, 54573134, 54575941/54576008) 전부 재계산 결과와 일치. jobkorea: 384건/248 unique giNo/54개 cross-giNo(21.8%)/180건 영향(46.9%), 분포(2개cat 41/3개cat 6/4개cat 7), 카테고리별 영향비율(ml_eng 85.0%, mlops 76.2%, search_rec 50.0%, ai_backend 38.8%, llm_app 29.3%, ondevice 15.0%) 및 예시 giNo(49668156/49454760/49585294) 전부 재계산과 정확히 일치. |
| 12 | 채널별 구성비 편향 기술 여부 | PASS | 3절에 원티드17.1%/점핏15.9%/잡코리아67.0% 구성비를 명시하고, '편향 관련 유의사항'에서 잡코리아 67% 편중이 노이즈(무관 공고 다수 혼입)와 결합해 llm_app·mlops 등 잡코리아 비중 큰 카테고리의 수요가 부풀려질 수 있음을 명시적으로 서술함. 재계산한 채널별 raw 건수(98/91/384, 합계573)도 문서와 일치. |
| 13 | 무작위 재조회(라운드6→인덱스18부터 3개, jobkorea 디렉터리) | PASS | 정렬된 raw/*/*.json 63개 중 인덱스18~20(raw/jobkorea/search_rec_RecSys.json, search_rec_검색_엔지니어.json, search_rec_추천_시스템.json)을 WebFetch로 재조회함. RecSys: 실시간 총2건(㈜카카오 Data Scientist, ㈜브레이브모바일 Data Scientist)으로 raw와 회사명·건수 완전 일치. 검색 엔지니어: 실시간 총152건으로 raw totalCount(152)와 일치, 상위 4개 회사명·제목도 raw와 일치. 추천 시스템: 실시간 총1,192건 vs raw 1,191건으로 1건 차이 있으나 잡코리아가 실시간 갱신되는 채용 사이트임을 감안하면 자연스러운 시점차 오차 수준(0.08%)이며 조작·오기 근거로 보기 어려움. |

**요약**: 01_직무사전.md, 02_수요집계.md의 모든 수치(01의 21개 키워드×3소스 63개 셀, 02의 raw/dedup 총계·카테고리별 내역·상시채용비율·경쟁강도 중앙값·cross-category 중복 상세치)를 raw/wanted, raw/jumpit, raw/jobkorea 63개 원본 JSON 파일에서 python으로 전수 재계산하여 대조한 결과 예외 없이 정확히 일치했습니다. 점핏 폴백(662건) 제외, 잡코리아 노이즈, 카테고리 간 중복 등 알려진 한계도 은폐 없이 구체 수치와 함께 명시되어 있습니다. dedup 고유 검증(회사명+포지션명 반례 탐색)에서 잡코리아 1건(한화에어로스페이스 'AI 인력 상시 경력 채용', giNo 상이)을 발견했으나 region 필드가 달라 실제로는 별개의 지역별 채용건으로 판단되어 dedup 방법론(giNo 기준)이 타당함을 확인했습니다. 라운드6 지정 인덱스(18~20, raw/jobkorea 3개 파일)로 WebFetch 실시간 재조회한 결과 RecSys·검색 엔지니어는 완전 일치, 추천 시스템은 1,191 vs 실시간 1,192로 미세한 시점차(자연 변동)만 확인되어 문제 없음. 모든 확인 항목이 PASS이며 FAIL-FIXABLE/FAIL-BLOCKED 항목 없음.

---

## 종합 결론

3개 독립 검증 트랙(V-B: 구조/재현성, V-C1: 정합성/dedup, V-C2: 논리/일관성)이 총 6라운드에 걸쳐 발견한 이슈들을 순차적으로 수정하며 최종적으로 전원 PASS에 도달했다. 최종 라운드(6)에서는 다음이 모두 확인되었다:

- raw/agents 원본 파일 63개 + 3개 로그 실존 확인
- 모든 수치에 출처·조회일시 명시
- 실패·누락(폴백, 노이즈, 부분추출, 카테고리 간 중복)이 은폐 없이 정량 근거와 함께 문서화
- 산출물 경로/이름 정확
- 6개 카테고리 모두 최소 1개 이상 유효 키워드 확보
- 제외 키워드 근거가 raw 데이터와 실제로 일치
- 카테고리 내부/카테고리 간 dedup 수치가 독립 재계산과 100% 일치
- 경쟁강도(viewCount 중앙값)가 실측값이며 재계산과 일치
- 무작위 재조회(WebFetch) 결과가 raw 저장값과 거의 완전히 일치(사소한 시점차만 존재, 조작 근거 없음)

FAIL-FIXABLE, FAIL-BLOCKED 항목 없음. Phase B+C 검증 완료.
