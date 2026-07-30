# W3 — 잡코리아 연봉정보 수집 로그

- 조회일시: 2026-07-29
- 소스: https://www.jobkorea.co.kr/Salary/ (기업별 연봉정보 페이지), WebSearch로 URL 특정 후 curl로 원본 HTML 수집
- 원본 저장 위치: /home/siusiu/test2/research/raw/jobkorea_salary/<회사명>.html (또는 못 찾은 경우 .json)
- 방법: 각 회사명으로 WebSearch("<회사명> 잡코리아 연봉 site:jobkorea.co.kr") 실행 → 결과 중 회사 실체와 가장 일치하는 잡코리아 연봉정보 URL 특정 → curl -L로 실제 페이지 원문 저장 → 페이지 내 평균연봉/신입초봉/직급별 상승구간 텍스트를 파싱하여 기록. 데이터는 잡코리아 자체 수집치이며 회사가 직접 공시한 값이 아님(페이지 내 고지문 참조).

## 회사별 결과

| # | 회사(요청명) | 잡코리아 상 정식표기 | found | 평균연봉 | 비고/URL |
|---|---|---|---|---|---|
| 1 | 네이버 | 네이버 | true | 14,096만원 | 신입초봉 4,727만원 / 대리(3,500)→과장(7,500) 114%↑ / https://www.jobkorea.co.kr/Recruit/Salary/866004 |
| 2 | 카카오 | (주)카카오 | true | 11,206만원 | 신입초봉 3,215만원 / 차장(6,500)→부장(9,709) 49%↑ / https://www.jobkorea.co.kr/company/1976007/Salary |
| 3 | 쿠팡 | 쿠팡 주식회사 | true | 5,011만원 | 신입초봉 3,102만원 / 부장(9,885)→임원(16,000) 62%↑ / https://www.jobkorea.co.kr/Salary/65902 (참고: '쿠팡' 브랜드로 별도 집계된 소규모 법인 페이지도 존재하나 본 법인이 대표 실체로 판단) |
| 4 | 우아한형제들(배달의민족) | (주)우아한형제들 | true | 6,714만원 | 신입초봉 3,300만원 / 대리(5,376)→과장(6,885) 28%↑ / https://www.jobkorea.co.kr/company/1450187/salary |
| 5 | 카카오모빌리티 | 카카오모빌리티 | true | 9,167만원 | 신입초봉 2,946만원 / https://www.jobkorea.co.kr/Salary/201796 |
| 6 | 토스(비바리퍼블리카) | 비바리퍼블리카 | true | 11,282만원 | 신입초봉 3,240만원 / 과장(6,000)→부장(11,000) 83%↑ / https://www.jobkorea.co.kr/Recruit/Salary/28841947 |
| 7 | 당근마켓 | 당근마켓 | true | 8,777만원 | 신입초봉 3,360만원 / https://www.jobkorea.co.kr/Recruit/Salary/40203288 (주: 브랜드명 '당근'으로 등록된 별도 소규모 법인 페이지들(2,991만원/2,418만원 등)도 검색되었으나 본사 실체로 판단되는 페이지 채택) |
| 8 | 라인플러스 | 라인플러스(주) | true | 7,080만원 | 신입초봉 2,835만원 / https://www.jobkorea.co.kr/Salary/197594 (→company/1435513로 리다이렉트). 주: 동명 소규모 법인(3,268만원/2,515만원 등) 다수 검색됨 - 직원수/설립연도 기준 본사로 추정되는 페이지 채택 |
| 9 | 삼성전자(삼성리서치) | 삼성전자㈜ | true | 10,376만원 | 신입초봉 5,653만원 / 부장(11,468)→임원(30,000) 162%↑ / https://www.jobkorea.co.kr/Salary/77454 (→company/1696583). 주: '삼성리서치'는 삼성전자 내부 연구조직으로 별도 법인이 아니라 잡코리아에 독립 연봉페이지 없음. SAMSUNG GLOBAL RESEARCH(삼성글로벌리서치, 평균 6,036만원, company/1461679)는 별개의 경제연구소 법인으로 삼성리서치(반도체/AI 연구조직)와 무관하여 채택하지 않음 |
| 10 | LG전자(LG AI연구원) | 엘지전자㈜ | true | 8,497만원 | 신입초봉 4,216만원 / 차장(7,104)→부장(10,652) 50%↑ / https://www.jobkorea.co.kr/Recruit/Salary/12280360. 주: 'LG AI연구원'은 LG전자 산하 조직으로 잡코리아에 독립 연봉정보 페이지가 없어(채용공고만 존재) LG전자 법인 데이터로 대체 기록 |
| 11 | SK텔레콤 | SK텔레콤 | true | 16,262만원 | 신입초봉 3,200만원 / 과장(5,800)→부장(7,900) 36%↑ / https://www.jobkorea.co.kr/Recruit/Salary/39084740 |
| 12 | 업스테이지 | Upstage | true | 5,964만원 | https://www.jobkorea.co.kr/company/48080514/salary |
| 13 | 리벨리온 | 리벨리온 | true | 7,080만원 | https://www.jobkorea.co.kr/Recruit/Salary/34028747 |
| 14 | 퓨리오사AI | 퓨리오사에이아이 | true | 6,674만원 | 신입초봉 5,700만원 / https://www.jobkorea.co.kr/company/42969739/salary |
| 15 | 트웰브랩스 | (주)트웰브랩스 | true | 3,251만원 | https://www.jobkorea.co.kr/company/46133690/salary |
| 16 | 스캐터랩 | (주)스캐터랩 | true | 6,073만원 | https://www.jobkorea.co.kr/company/45882660/salary |
| 17 | 뤼튼테크놀로지스 | 뤼튼테크놀로지스 | true | 5,710만원 | https://www.jobkorea.co.kr/company/48663985/salary |
| 18 | 원스토어 | 원스토어 | true | 6,606만원 | 신입초봉 4,400만원 / https://www.jobkorea.co.kr/company/44387726/salary |
| 19 | 포티투닷 | 포티투닷㈜ | true | 5,820만원 | 신입초봉 9,000만원(경력직 위주 표기 가능성) / https://www.jobkorea.co.kr/company/46167857/salary |
| 20 | 플라잎 | - | **false** | null | 잡코리아에 채용공고는 존재하나 전용 연봉정보 페이지 데이터 없음(콘텐츠 없음 확인). 상세 사유는 raw/플라잎.json 참조 |
| 21 | 아이제라 | - | **false** | null | 잡코리아에서 동일 상호의 연봉정보 페이지를 찾지 못함(유사 상호만 검색됨). 상세 사유는 raw/아이제라.json 참조 |
| 22 | 플래티어 | 플래티어 | true | 6,124만원 | 신입초봉 3,900만원 / https://www.jobkorea.co.kr/company/46661113/salary |
| 23 | 씨어스테크놀로지 | ㈜씨어스 | true | 6,679만원 | 신입초봉 5,350만원 / 사원(3,833)→대리(5,666) 48%↑ / https://www.jobkorea.co.kr/company/16152914/salary |
| 24 | 원익로보틱스 | 원익로보틱스 | true | 6,147만원 | https://www.jobkorea.co.kr/company/43052291/salary |
| 25 | 워트인텔리전스 | 워트인텔리전스 | true | 4,910만원 | 신입초봉 4,024만원 / https://www.jobkorea.co.kr/company/43270803/salary |
| 26 | 코그넥스코리아 | 코그넥스코리아 | true | 5,880만원 | https://www.jobkorea.co.kr/company/44613001/salary |
| 27 | 이스트소프트 | ㈜이스트소프트 | true | 5,629만원 | 신입초봉 4,665만원 / 대리(3,950)→과장(5,211) 32%↑ / https://www.jobkorea.co.kr/company/1784225/salary |
| 28 | 엔씨소프트 | NC | true | 10,903만원 | 신입초봉 3,890만원 / 차장(7,500)→부장(11,404) 52%↑ / https://www.jobkorea.co.kr/Recruit/Salary/200528 |
| 29 | 넷마블 | 넷마블(주) | true | 8,451만원 | 신입초봉 4,250만원 / 부장(9,300)→임원(17,000) 83%↑ / https://www.jobkorea.co.kr/Recruit/Salary/35313183 |
| 30 | 크래프톤 | 크래프톤 | true | 11,335만원 | 신입초봉 3,600만원 / https://www.jobkorea.co.kr/company/1625175/salary |

## 성공/실패 요약
- 성공(found=true): 28건
- 실패(found=false): 2건 — 플라잎, 아이제라

## 유의사항
- 모든 수치는 잡코리아 페이지에 명시된 고지문에 따라 "잡코리아 자체 수집데이터 + 기업 경영공시자료 + 보도자료" 기반 추정치이며, 계약직 포함/임원 제외 등 기준이 회사마다 다를 수 있어 참고용임.
- 동명이인성 회사명이 많은 경우(당근마켓/당근, 라인플러스, 삼성리서치 등) 직원수·설립연도·매출 규모 등을 참고하여 가장 대표성 있는 법인 페이지를 채택했으며, 각 항목에 주석으로 판단 근거를 남김.
- 지어낸 수치 없음. 못 찾은 2개 회사는 avgSalary=null로 기록.
