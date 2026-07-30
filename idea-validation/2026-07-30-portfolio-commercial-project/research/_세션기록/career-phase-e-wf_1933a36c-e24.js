export const meta = {
  name: 'career-phase-e',
  description: '연봉 교차검증(트랙A 병렬 + 트랙B 순차 브라우저) — 검증 루프 포함',
  phases: [
    { title: 'Track A Collect' },
    { title: 'Track B Browser (Sequential)' },
    { title: 'Merge & Write' },
    { title: 'Verify Loop' },
  ],
}

const BASE = '/home/siusiu/test2/research'

// Phase D(03_공고DB.csv) 실제 등장 회사(빅테크8+대기업+다빈도스타트업) + 업계 레퍼런스 기업(JD 데이터엔 없으나 비교기준 필요)
const TRACK_A_COMPANIES = [
  '네이버','카카오','쿠팡','우아한형제들(배달의민족)','카카오모빌리티','토스(비바리퍼블리카)','당근마켓','라인플러스',
  '삼성전자(삼성리서치)','LG전자(LG AI연구원)','SK텔레콤',
  '업스테이지','리벨리온','퓨리오사AI','트웰브랩스','스캐터랩','뤼튼테크놀로지스',
  '원스토어','포티투닷','플라잎','아이제라','플래티어','씨어스테크놀로지','원익로보틱스','워트인텔리전스',
  '코그넥스코리아','이스트소프트','엔씨소프트','넷마블','크래프톤',
]

// 트랙B(브라우저, 유료구독+로그인 세션 사용)는 비용이 크므로 명성/연봉호기심 상위 20곳으로 축소
const TRACK_B_COMPANIES = [
  '네이버','카카오','쿠팡','우아한형제들(배달의민족)','카카오모빌리티','토스(비바리퍼블리카)','당근마켓','라인플러스',
  '삼성전자(삼성리서치)','LG전자(LG AI연구원)','SK텔레콤',
  '업스테이지','리벨리온','퓨리오사AI','트웰브랩스','스캐터랩','뤼튼테크놀로지스',
  '원스토어','포티투닷','플라잎',
]

phase('Track A Collect')

const JOBKOREA_SCHEMA = {
  type: 'object',
  properties: {
    entries: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          company: { type: 'string' },
          avgSalary: { type: ['string','null'] },
          byLevel: { type: 'string' },
          note: { type: 'string' },
          url: { type: 'string' },
          found: { type: 'boolean' },
        },
        required: ['company','found'],
      },
    },
    rawFilesWritten: { type: 'array', items: { type: 'string' } },
    logFileWritten: { type: 'string' },
  },
  required: ['entries','rawFilesWritten','logFileWritten'],
}

const DART_SCHEMA = {
  type: 'object',
  properties: {
    entries: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          company: { type: 'string' },
          isListed: { type: 'boolean' },
          avgPayPerEmployee: { type: ['string','null'] },
          fiscalYear: { type: ['string','null'] },
          reportUrl: { type: ['string','null'] },
          note: { type: 'string' },
        },
        required: ['company','isListed'],
      },
    },
    rawFilesWritten: { type: 'array', items: { type: 'string' } },
    logFileWritten: { type: 'string' },
  },
  required: ['entries','rawFilesWritten','logFileWritten'],
}

const [jobkoreaResult, dartResult] = await parallel([
  () => agent(`
당신은 한국 채용시장 조사 프로젝트의 연봉 데이터 수집 담당입니다. 잡코리아 연봉정보(https://www.jobkorea.co.kr/Salary/)에서 아래 30개 회사의 평균연봉을 수집하세요. 이전 맥락 없음.

작업 디렉터리: ${BASE}
대상 회사 (정확한 정식 명칭이 다를 수 있으니 검색해서 가장 적합한 회사를 찾으세요. 못 찾으면 found=false):
${TRACK_A_COMPANIES.map((c,i) => `${i+1}. ${c}`).join('\n')}

각 회사마다:
1. https://www.jobkorea.co.kr/Salary/ 에서 회사명 검색 또는 WebSearch로 "회사명 잡코리아 연봉" 검색 후 해당 페이지 URL을 찾아 WebFetch
2. 평균연봉(avgSalary), 직급별/연차별 정보(byLevel, 있으면), 실제 URL을 기록
3. 원본 응답을 ${BASE}/raw/jobkorea_salary/<회사명>.json 또는 .html로 저장(Write). 못 찾은 회사는 note에 사유 기록.

작업 로그를 ${BASE}/agents/W3_jobkorea_salary.md에 작성(조회 URL 목록, 성공/실패, 조회일시 2026-07-29). 절대 지어내지 마세요 — 못 찾으면 found=false, avgSalary=null.
`, { label: 'trackA:jobkorea', phase: 'Track A Collect', schema: JOBKOREA_SCHEMA }),

  () => agent(`
당신은 한국 채용시장 조사 프로젝트의 공식 재무 데이터 수집 담당입니다. DART 전자공시시스템(https://dart.fss.or.kr)에서 아래 30개 회사의 최신 사업보고서 "직원 현황" 내 1인평균급여액을 수집하세요. 이전 맥락 없음.

작업 디렉터리: ${BASE}
대상 회사:
${TRACK_A_COMPANIES.map((c,i) => `${i+1}. ${c}`).join('\n')}

각 회사마다:
1. DART 통합검색(https://dart.fss.or.kr/dsab001/search.ax?textCrpNm=<회사명 URL인코딩>) 또는 WebSearch("site:dart.fss.or.kr <회사명> 사업보고서")로 최신 사업보고서를 찾으세요.
2. 상장사가 아니거나 사업보고서 제출 대상이 아니면 isListed=false로 기록하고 넘어가세요(비상장 스타트업 다수는 해당 없음 — 정상입니다, 지어내지 마세요).
3. 상장사면 사업보고서 본문에서 "직원 현황" 섹션의 1인평균급여액과 회계연도를 찾아 기록, 보고서 URL 기록.
4. 원본(발췌)을 ${BASE}/raw/dart/<회사명>.json 또는 .txt로 저장(Write).

작업 로그를 ${BASE}/agents/W3_dart.md에 작성. 절대 지어내지 마세요 — 확인 못하면 avgPayPerEmployee=null, note에 사유.
`, { label: 'trackA:dart', phase: 'Track A Collect', schema: DART_SCHEMA }),
])

log(`트랙A 완료: 잡코리아 ${jobkoreaResult?.entries?.length ?? 0}건, DART ${dartResult?.entries?.length ?? 0}건`)

phase('Track B Browser (Sequential)')

const BROWSER_SCHEMA = {
  type: 'object',
  properties: {
    company: { type: 'string' },
    jobplanet: {
      type: 'object',
      properties: {
        accessed: { type: 'boolean' },
        avgSalaryOrRange: { type: 'string' },
        reviewNotes: { type: 'string' },
        turnoverMention: { type: 'string' },
        blockReason: { type: 'string' },
      },
      required: ['accessed'],
    },
    blind: {
      type: 'object',
      properties: {
        accessed: { type: 'boolean' },
        offerMentions: { type: 'string' },
        blockReason: { type: 'string' },
      },
      required: ['accessed'],
    },
    logFileWritten: { type: 'string' },
  },
  required: ['company','jobplanet','blind','logFileWritten'],
}

const trackBResults = []
for (const company of TRACK_B_COMPANIES) {
  log(`트랙B(브라우저) 진행: ${company} (${trackBResults.length + 1}/${TRACK_B_COMPANIES.length})`)
  const result = await agent(`
당신은 한국 채용시장 조사 프로젝트의 브라우저 기반 연봉 데이터 수집 담당입니다. 대상 회사 1곳(${company})에 대해 잡플래닛과 블라인드에서 정보를 수집하세요. 이전 맥락 없음.

**중요**: Browser MCP 도구(mcp__browsermcp__*)를 사용하세요. 이 브라우저는 이미 잡플래닛(유료 구독)과 블라인드에 로그인되어 있습니다. 로그인 화면이 다시 뜨거나 캡차/추가 인증이 나타나면 그 사이트는 accessed=false, blockReason에 사유를 적고 즉시 다음 항목으로 넘어가세요(재시도·우회 시도 금지 — 당신은 백그라운드로 실행 중이라 사용자에게 실시간으로 물어볼 수 없습니다).

작업 디렉터리: ${BASE}

=== 1. 잡플래닛 ===
- https://www.jobplanet.co.kr 에서 "${company}" 검색 → 기업 페이지 → 연봉 탭
- 평균연봉 또는 연차별 연봉 범위(avgSalaryOrRange), 재직자 리뷰에서 이직률·조직문화 관련 언급(reviewNotes), 이직률/퇴사 관련 직접 언급이 있으면(turnoverMention)
- 접근 실패 시 accessed=false, blockReason 기록

=== 2. 블라인드 ===
- https://www.teamblind.com/kr 에서 "${company}" 검색 → 연봉/오퍼 관련 글이나 회사 리뷰
- 실제 오퍼/연봉 사례 언급이 있으면 요약(offerMentions)
- 접근 실패 시 accessed=false, blockReason 기록

=== 3. 로그 ===
${BASE}/agents/browser_${company.replace(/[^a-zA-Z0-9가-힣]/g, '')}.md 파일에 방문 URL, 추출값, 조회일시(2026-07-29), 접근 실패 사유를 기록하세요(Write 도구). logFileWritten에 경로 기재.

절대 지어내지 마세요. 실제로 화면에서 확인 못한 값은 빈 문자열로 두세요.
`, { label: `trackB:${company}`, phase: 'Track B Browser (Sequential)', schema: BROWSER_SCHEMA })

  if (result) trackBResults.push(result)
}

log(`트랙B(브라우저) 완료: ${trackBResults.length}/${TRACK_B_COMPANIES.length}곳 처리`)

phase('Merge & Write')

const mergeInput = {
  jobkorea: jobkoreaResult?.entries ?? [],
  dart: dartResult?.entries ?? [],
  browser: trackBResults.map(r => ({ company: r.company, jobplanet: r.jobplanet, blind: r.blind })),
  trackACompanies: TRACK_A_COMPANIES,
  trackBCompanies: TRACK_B_COMPANIES,
}

const WRITER_SCHEMA = {
  type: 'object',
  properties: { fileWritten: { type: 'string' } },
  required: ['fileWritten'],
}

const writerResult = await agent(`
당신은 한국 채용시장 조사 문서 작성 담당입니다. 아래는 이미 수집된 연봉 데이터입니다(직접 재수집하지 마세요, 이 JSON에 없는 숫자를 지어내면 안 됩니다).

=== 잡코리아 연봉DB (트랙A) ===
${JSON.stringify(mergeInput.jobkorea, null, 2)}

=== DART 사업보고서 (트랙A) ===
${JSON.stringify(mergeInput.dart, null, 2)}

=== 잡플래닛+블라인드 (트랙B, 브라우저) ===
${JSON.stringify(mergeInput.browser, null, 2)}

작업 디렉터리: ${BASE}

${BASE}/04_연봉매트릭스.md 를 작성하세요(Write). 이 조사의 핵심 전제: **공개 데이터로 "정확한 연봉 절대값"은 알 수 없습니다.** 목표는 회사간 순위와 밴드(하-중-상)를 신뢰구간과 함께 제시하는 것입니다.

포함할 내용:
1. 회사별 표: 잡코리아 평균연봉 | DART 1인평균급여액(상장사만, 회계연도 명시) | 잡플래닛 연봉범위 | 각 값의 출처·조회일 2026-07-29
2. 소스 간 편차와 그 원인 설명(잡코리아=전사평균 성격, DART=전사평균+상장사한정, 잡플래닛=자기신고+표본편향)
3. 접근 실패한 회사/사이트는 은폐하지 말고 "접근불가(사유)"로 명시
4. 잡플래닛 리뷰의 이직률·조직문화 언급을 근거로 회사별 리스크 플래그(안정/주의/고위험) — 근거 없으면 "정보없음"
5. 블라인드의 실제 오퍼 사례가 있으면 보조 근거로 기재
6. 스타트업 고연봉 관련 언급이 있으면 스톡옵션 명목가 여부 주의사항 명시
7. 회사를 대략적 순위/밴드로 정렬한 요약표(절대값 단정 금지, "약 X만원대", "동종업계 대비 상위권" 등으로 표현)

모든 수치 옆에 출처와 조회일 표기 필수.
`, { label: 'write:04matrix', phase: 'Merge & Write', schema: WRITER_SCHEMA })

phase('Verify Loop')

const VERIFY_SCHEMA = {
  type: 'object',
  properties: {
    verifier: { type: 'string' },
    round: { type: 'number' },
    allPass: { type: 'boolean' },
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          item: { type: 'string' },
          verdict: { type: 'string', enum: ['PASS', 'FAIL-FIXABLE', 'FAIL-BLOCKED'] },
          evidence: { type: 'string' },
        },
        required: ['item', 'verdict', 'evidence'],
      },
    },
    summary: { type: 'string' },
  },
  required: ['verifier', 'round', 'allPass', 'findings', 'summary'],
}

function fixableCount(result) {
  return (result?.findings || []).filter(f => f.verdict === 'FAIL-FIXABLE').length
}

function verifyPrompt(name, round, focus) {
  return `
당신은 독립 검증 에이전트(${name}, round ${round})입니다. 이전 대화 맥락이 없습니다. 기본값은 FAIL — 근거가 실제로 확인된 항목만 PASS로 판정하세요. 수행자의 자기보고를 신뢰하지 말고 파일을 Read로 직접 열어 raw 데이터와 대조하세요.

작업 디렉터리: ${BASE}
검증 대상: ${BASE}/04_연봉매트릭스.md
원본 raw: ${BASE}/raw/jobkorea_salary/, ${BASE}/raw/dart/
에이전트 로그: ${BASE}/agents/W3_jobkorea_salary.md, ${BASE}/agents/W3_dart.md, ${BASE}/agents/browser_*.md

공통 필수 확인 4항목:
1. raw/·agents/ 에 파일이 실제로 존재하는가
2. 04_연봉매트릭스.md의 모든 수치에 출처와 조회일시가 붙어 있는가
3. 접근 실패·데이터 없음이 은폐되지 않고 명시됐는가
4. 산출 파일 경로/이름이 정확한가 (04_연봉매트릭스.md)

${focus}

판정 기준:
- FAIL-FIXABLE: 수행자의 실수(누락, raw와 불일치, 절대값 단정 등)
- FAIL-BLOCKED: 정량적으로 증명되는 구조적 불가(예: "해당 회사는 비상장이라 DART 데이터 자체가 존재하지 않음"). 근거 없으면 FAIL-FIXABLE로 판정.

findings에 확인한 모든 항목을 PASS/FAIL-FIXABLE/FAIL-BLOCKED와 evidence로 채워 반환. FAIL-FIXABLE 없으면 allPass=true.
`
}

async function runVerifyStage(stageName, verifiers) {
  let round = 1
  let prevFixable = null
  let stallCount = 0
  const history = []
  while (round <= 15) {
    const results = (await parallel(verifiers.map(v => () =>
      agent(v.build(round), { label: `verify:${v.name}:r${round}`, phase: 'Verify Loop', schema: VERIFY_SCHEMA })
    ))).filter(Boolean)

    for (const r of results) {
      history.push({ round, verifier: r.verifier, allPass: r.allPass, fixable: fixableCount(r) })
    }
    const totalFixable = results.reduce((sum, r) => sum + fixableCount(r), 0)
    log(`[${stageName}] round ${round}: 검증기 ${results.length}개, 남은 FAIL-FIXABLE 합계 = ${totalFixable}`)

    if (totalFixable === 0) {
      return { stageName, passedAtRound: round, history, finalResults: results }
    }

    if (prevFixable !== null && totalFixable >= prevFixable) {
      stallCount++
    } else {
      stallCount = 0
    }
    prevFixable = totalFixable

    if (stallCount >= 3) {
      log(`[${stageName}] 3라운드 연속 진전 없음 — 미해결로 기록 후 진행`)
      return { stageName, passedAtRound: null, stalled: true, history, finalResults: results }
    }

    const allFixable = results.flatMap(r => (r.findings || [])
      .filter(f => f.verdict === 'FAIL-FIXABLE')
      .map(f => ({ verifier: r.verifier, item: f.item, evidence: f.evidence })))

    await agent(`
당신은 수정 담당 에이전트입니다. 검증 에이전트들이 발견한 결함을 고치세요. 지적된 파일을 Read로 열어 실제 문제를 확인하고 Edit/Write로 수정하세요. 원본 raw(${BASE}/raw/, ${BASE}/agents/browser_*.md)와 재대조해 정확하게 고치세요. 지어내지 마세요.

작업 디렉터리: ${BASE}
검증 대상: ${BASE}/04_연봉매트릭스.md

발견된 결함:
${JSON.stringify(allFixable, null, 2)}

수정 후 무엇을 고쳤는지 요약해 반환하세요.
`, { label: `fix:${stageName}:r${round}`, phase: 'Verify Loop' })

    round++
  }
  return { stageName, passedAtRound: null, maxedOut: true, history, finalResults: [] }
}

const verifyOutcome = await runVerifyStage('E', [
  {
    name: 'V-E1', build: (round) => verifyPrompt('V-E1', round, `
V-E1(출처·정합성) 고유 확인 항목: 04_연봉매트릭스.md의 모든 회사별 수치가 raw 파일 또는 agents/browser_*.md 로그에서 실제로 추적 가능한가(근거 없는 숫자가 있으면 즉시 FAIL). 스톡옵션 관련 서술에 행사가·베스팅·밸류에이션 주의사항이 있는가. 무작위 5개 회사를 골라 raw와 대조하세요.
`)
  },
  {
    name: 'V-E2', build: (round) => verifyPrompt('V-E2', round, `
V-E2(논리) 고유 확인 항목: 문서가 절대값을 단정하지 않고 순위·구간·신뢰구간으로 표현했는가(플랜 핵심 전제). 소스 간 편차와 그 원인(전사평균/상장사한정/자기신고)이 설명되어 있는가. 리스크 플래그에 근거가 있는가(잡플래닛 리뷰 등 실제 언급과 연결되는지).
`)
  },
  {
    name: 'V-BR', build: (round) => verifyPrompt('V-BR', round, `
V-BR(브라우저 세션) 고유 확인 항목: agents/browser_*.md 각각에 방문 URL·추출값·조회일시가 실제로 기록되어 있는가. 로그인 세션 만료로 조용히 빈 결과가 된 사례가 없는지(accessed=true인데 실제 값이 공란인 경우 등) 확인. "접근불가"와 "데이터 없음"이 구분되어 있는가.
`)
  },
])

const summaryText = `## Phase E 검증 총괄

- 최종 상태: ${verifyOutcome.passedAtRound ? `ALL PASS (round ${verifyOutcome.passedAtRound})` : verifyOutcome.stalled ? '3라운드 진전없음 — 미해결 항목 남긴 채 승인' : '15라운드 소진'}
- 트랙A: 잡코리아 ${jobkoreaResult?.entries?.length ?? 0}건, DART ${dartResult?.entries?.length ?? 0}건
- 트랙B(브라우저): ${trackBResults.length}/${TRACK_B_COMPANIES.length}곳 처리
- 라운드별 이력: ${JSON.stringify(verifyOutcome.history)}
`

await agent(`
아래 내용을 ${BASE}/verify/_summary.md 파일 맨 아래에 이어붙여 저장하세요(기존 내용 보존). 그리고 ${BASE}/verify/V-E_final.md 파일을 새로 만들어 라운드별 이력과 최종 findings 전체를 정리해서 저장하세요.

=== _summary.md에 추가할 내용 ===
${summaryText}

=== V-E_final.md 상세 ===
${JSON.stringify(verifyOutcome.finalResults, null, 2)}
`, { label: 'write:verify-summary', phase: 'Verify Loop' })

return {
  trackACounts: { jobkorea: jobkoreaResult?.entries?.length ?? 0, dart: dartResult?.entries?.length ?? 0 },
  trackBCount: trackBResults.length,
  writerResult,
  verifyOutcome,
}
