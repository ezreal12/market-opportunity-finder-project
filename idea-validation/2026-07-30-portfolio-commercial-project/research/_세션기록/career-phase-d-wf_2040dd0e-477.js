export const meta = {
  name: 'career-phase-d',
  description: 'JD 상세 400건+ 수집 및 정규화 — 검증 루프 포함',
  phases: [
    { title: 'Detail Collect' },
    { title: 'Merge & Write' },
    { title: 'Verify Loop' },
  ],
}

const BASE = '/home/siusiu/test2/research'

// Phase B+C(01_직무사전.md) 결론: 카테고리별 "유지" 키워드만 사용
const CATEGORIES = [
  { id: 'llm_app', name: 'AI/LLM 애플리케이션', keywords: ['AI 엔지니어','LLM 엔지니어','생성형AI','Applied AI','GenAI'] },
  { id: 'mlops', name: 'MLOps/LLMOps', keywords: ['MLOps','ML 플랫폼','ML Platform'] },
  { id: 'ai_backend', name: 'AI 백엔드/서빙', keywords: ['AI 서빙','추론 최적화','Inference','vLLM'] },
  { id: 'ml_eng', name: 'ML Engineer(모델링)', keywords: ['머신러닝 엔지니어','ML Engineer'] },
  { id: 'search_rec', name: '검색/추천', keywords: ['검색 엔지니어','추천 시스템'] },
  { id: 'ondevice', name: '온디바이스 AI', keywords: ['온디바이스 AI'] },
]

const TARGET_PER_CATEGORY = 70 // 6 x 70 = 420, "400건 이상 최대한" 목표

const ENTRY_D_SCHEMA = {
  type: 'object',
  properties: {
    company: { type: 'string' },
    companyType: { type: 'string', enum: ['빅테크','대기업','스타트업','외국계','미상'] },
    positionTitle: { type: 'string' },
    category: { type: 'string' },
    careerReqType: { type: 'string', enum: ['총경력','해당분야','미명시'] },
    careerYearsText: { type: 'string' },
    domainCareerYears: { type: ['number','null'] },
    degreeReq: { type: 'string' },
    englishReq: { type: 'boolean' },
    submissionReq: { type: 'string' },
    hiringProcess: { type: 'string' },
    requirements: { type: 'string', description: '필수요건 요약, 최대 300자' },
    preferred: { type: 'string', description: '우대요건 요약, 최대 300자' },
    techStack: { type: 'string' },
    sourceChannel: { type: 'string', enum: ['wanted','jumpit','jobkorea'] },
    postedDate: { type: ['string','null'] },
    closedDate: { type: ['string','null'] },
    competitionMetric: { type: 'string' },
    url: { type: 'string' },
    id: { type: 'string' },
  },
  required: ['company','companyType','positionTitle','category','careerReqType','degreeReq','englishReq','submissionReq','requirements','preferred','sourceChannel','url','id'],
}

const COLLECT_D_SCHEMA = {
  type: 'object',
  properties: {
    category: { type: 'string' },
    entries: { type: 'array', items: ENTRY_D_SCHEMA },
    excludedIrrelevantCount: { type: 'number', description: '상세 확인 후 AI/ML 무관으로 제외한 건수' },
    rawFilesWritten: { type: 'array', items: { type: 'string' } },
    logFileWritten: { type: 'string' },
    shortfallReason: { type: 'string', description: '목표(70건) 미달 시 정량적 사유. 충족 시 빈 문자열' },
  },
  required: ['category','entries','excludedIrrelevantCount','rawFilesWritten','logFileWritten'],
}

phase('Detail Collect')

function categoryPrompt(cat) {
  return `
당신은 한국 채용시장 조사 프로젝트의 JD(채용공고) 상세 수집 담당입니다. 목표: 30세 개발자(총 7년차: 안드로이드 1.5년, Python/PHP 풀스택 3.5년, LLM 에이전트/RAG/파인튜닝 2년, 학사, 영어 불가)의 이직처 조사를 위해 담당 카테고리의 채용공고 자격요건 전문을 수집·정규화합니다. 당신은 이 대화의 이전 맥락을 전혀 모릅니다.

담당 카테고리: [${cat.id}] ${cat.name}
사용할 검색 키워드 (Phase B+C에서 실효성 검증 완료된 키워드만): ${cat.keywords.join(', ')}

작업 디렉터리: ${BASE} (mkdir -p로 하위 디렉터리 직접 생성)

=== 1단계: 목록 수집 (키워드당 여러 페이지) ===
- 원티드: https://www.wanted.co.kr/api/v4/jobs?query=<키워드 URL인코딩>&country=kr&job_sort=job.latest_order&limit=20 — 여러 페이지(links.next) 최대 5페이지까지 따라가며 최대한 많이 수집
- 점핏: https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=<키워드 URL인코딩>&page=1,2,3... — 주의: keyword 파라미터가 매칭 실패 시 무필터 폴백(사이트 전체 662건)을 반환하는 것으로 확인됨. 응답의 positions가 키워드와 무관해 보이면(무키워드 호출과 동일 목록이면) 그 페이지는 버리세요.
- 잡코리아: https://www.jobkorea.co.kr/Search/?stext=<키워드 URL인코딩> — 여러 페이지 시도. 검색결과 HTML에서 각 공고의 실제 상세페이지 URL(href)과 공고고유번호(giNo)를 반드시 추출하세요(나중에 상세 조회에 필요).
- 3개 소스에서 모은 후보를 id(원티드/점핏) 또는 giNo(잡코리아) 기준으로 중복 제거하세요.

=== 2단계: 상세 조회 및 관련성 필터링 ===
후보 각각에 대해 상세 정보를 가져오세요:
- 원티드 상세: https://www.wanted.co.kr/api/chaos/jobs/v1/{id}/details (main_tasks, requirements, preferred_points, benefits)
- 점핏 상세: https://jumpit-api.saramin.co.kr/api/position/{id} (responsibility, qualifications, preferredRequirements, welfares, recruitProcess)
- 잡코리아 상세: 1단계에서 추출한 실제 URL을 WebFetch로 열어보세요 (giNo 기반 URL 패턴을 추정하지 말고, 검색결과에 있던 실제 링크를 사용하세요)

**관련성 필터(중요)**: 상세 본문을 읽고 실제로 AI/ML/LLM/데이터과학/추천·검색시스템/온디바이스AI와 직접 관련된 직무인지 판단하세요. 기계설계, 마케팅, 의료기기영업, 일반 웹개발 등 무관한 직무면 entries에 넣지 말고 excludedIrrelevantCount만 늘리세요. 건수를 채우려고 무관한 공고를 넣지 마세요 — 이것이 검증 단계에서 최우선으로 적발됩니다.

목표: 관련성 있는 고유 공고 **최소 ${TARGET_PER_CATEGORY}건**. 소스 우선순위: 원티드/점핏(정밀도 높음) 우선, 잡코리아는 보조(노이즈 많음, 상세를 반드시 읽고 필터링). 도저히 ${TARGET_PER_CATEGORY}건에 못 미치면 shortfallReason에 정량적 근거(예: "3개 소스 합산 관련 공고 실제 45건, 시장 자체 규모 한계")를 적으세요. 근거 없이 그냥 적게 수집하고 넘어가지 마세요.

=== 3단계: 필드 추출 (각 관련 공고마다) ===
- company, companyType(회사명으로 판단: 네이버/카카오/쿠팡/토스/당근/배민/라인=빅테크, 삼성/LG/SK/KT계열=대기업, 명백한 해외기업 한국지사=외국계, 그 외=스타트업, 판단불가=미상)
- positionTitle, category(= "${cat.id}" 그대로)
- careerReqType: 자격요건 텍스트를 읽고 판단 — "OO(AI/ML/NLP/데이터 등) 분야 경력 N년"처럼 특정 분야를 명시하면 "해당분야", 그냥 "경력 N년"이면 "총경력", 연차 언급이 없으면 "미명시". 예시1: "Deep Learning 또는 NLP 관련 경력 3년 이상"→해당분야, domainCareerYears=3. 예시2: "석사 이상, NLP&AI 분야 경력 5년 이상"→해당분야, domainCareerYears=5.
- careerYearsText(원문 그대로), domainCareerYears(해당분야일 때만 숫자, 아니면 null)
- degreeReq(학사/석사이상/무관 등 원문 기반), englishReq(영어 면접/영문 문서작성/비즈니스 영어 등이 필수요건에 명시되면 true)
- submissionReq(포트폴리오/GitHub/경력기술서/과제 중 실제 요구된 것, 없으면 "명시없음")
- hiringProcess(서류/코딩테스트/과제/기술면접 등 단계, 점핏 recruitProcess 활용, 없으면 "명시없음")
- requirements(필수요건 300자 이내 요약), preferred(우대요건 300자 이내 요약)
- techStack, sourceChannel("wanted"/"jumpit"/"jobkorea" 그대로), postedDate, closedDate
- competitionMetric(viewCount/like_count 등 있는 값을 텍스트로, 예: "viewCount=42")
- url(실제 공고 URL), id(원티드/점핏 id 또는 잡코리아 giNo)

=== 4단계: 백업 ===
- 관련 공고로 채택된 건 각각의 API 원본 응답(상세 API 결과 또는 WebFetch 원문)을 ${BASE}/raw/<source>/detail_${cat.id}_<id>.json 으로 저장(Write). rawFilesWritten에 전체 경로 나열.
- ${BASE}/agents/W2_${cat.id}.md 작성: 호출 URL 목록(요약), 성공/실패, 제외된 무관 공고 사유 요약, 조회일시(2026-07-29), 로그인/캡차로 막힌 것 있으면 "트랙B 이관 목록"에 명시. logFileWritten에 경로.

절대 규칙: 실제로 확인 못한 값은 빈 문자열/null로 두세요. 지어내지 마세요. 무관한 공고를 관련 공고로 둔갑시키지 마세요.
`
}

const collectResults = (await parallel(
  CATEGORIES.map(cat => () => agent(categoryPrompt(cat), {
    label: `collect:${cat.id}`,
    phase: 'Detail Collect',
    schema: COLLECT_D_SCHEMA,
  }))
)).filter(Boolean)

if (collectResults.length < CATEGORIES.length) {
  log(`경고: 카테고리 수집 에이전트 ${CATEGORIES.length - collectResults.length}개 실패`)
}

phase('Merge & Write')

const allEntries = collectResults.flatMap(r => (r.entries || []))
log(`전체 관련 JD 수집: ${allEntries.length}건 (목표 400+)`)

// 카테고리별 표본 충분성 체크 (플랜: 20건 미달 시 "표본부족")
const categoryStats = {}
for (const cat of CATEGORIES) {
  const catEntries = allEntries.filter(e => e.category === cat.id)
  categoryStats[cat.id] = {
    name: cat.name,
    count: catEntries.length,
    insufficientSample: catEntries.length < 20,
  }
}

// 별도 집계 3종
const totalCount = allEntries.length
const masterDegreeCount = allEntries.filter(e => /석사|박사/.test(e.degreeReq || '')).length
const domainCareerEntries = allEntries.filter(e => e.careerReqType === '해당분야' && typeof e.domainCareerYears === 'number')
const eligibleNowCount = domainCareerEntries.filter(e => e.domainCareerYears <= 2).length
const eligibleIn1YearCount = domainCareerEntries.filter(e => e.domainCareerYears <= 3).length
const noDomainReqCount = allEntries.filter(e => e.careerReqType !== '해당분야').length
const portfolioReqCount = allEntries.filter(e => /포트폴리오|github|깃허브/i.test(e.submissionReq || '')).length

const specialAggregates = {
  totalCount,
  masterDegreeRatio: totalCount ? masterDegreeCount / totalCount : null,
  masterDegreeCount,
  domainCareerReqTotal: domainCareerEntries.length,
  eligibleNowCount_domainYearsLte2: eligibleNowCount,
  eligibleIn1YearCount_domainYearsLte3: eligibleIn1YearCount,
  noDomainReqCount_totalCareerOrUnspecified: noDomainReqCount,
  portfolioReqCount,
  portfolioReqRatio: totalCount ? portfolioReqCount / totalCount : null,
}

log(`특별집계: 석사요구비율=${specialAggregates.masterDegreeRatio}, 포트폴리오요구비율=${specialAggregates.portfolioReqRatio}, 지금지원가능(해당분야<=2년)=${eligibleNowCount}, 1년후지원가능(<=3년)=${eligibleIn1YearCount}`)

// CSV 생성 (JS에서 직접, LLM 재작성 오류 방지)
function csvEscape(v) {
  const s = (v === null || v === undefined) ? '' : String(v)
  if (/[",\n]/.test(s)) {
    return '"' + s.replace(/"/g, '""') + '"'
  }
  return s
}

const HEADERS = ['회사','회사유형','포지션명','매핑직무카테고리','경력요건유형','요구연차원문','해당분야요구연수','학위요건','영어요건','제출서류요건','채용절차','필수요건','우대요건','기술스택','출처채널','게시일','마감일','경쟁지표','URL','id']

const csvRows = [HEADERS.join(',')]
for (const e of allEntries) {
  csvRows.push([
    e.company, e.companyType, e.positionTitle, e.category, e.careerReqType,
    e.careerYearsText, e.domainCareerYears, e.degreeReq, e.englishReq ? 'Y' : 'N',
    e.submissionReq, e.hiringProcess, e.requirements, e.preferred, e.techStack,
    e.sourceChannel, e.postedDate, e.closedDate, e.competitionMetric, e.url, e.id,
  ].map(csvEscape).join(','))
}
const csvContent = csvRows.join('\n')

await agent(`
아래 CSV 내용을 정확히 그대로(수정하지 말고 한 글자도 바꾸지 말고) ${BASE}/03_공고DB.csv 파일에 Write 도구로 저장하세요. 그리고 이미 각 카테고리 에이전트가 저장한 raw 파일들이 있는지 ${BASE}/raw/ 하위를 ls로 확인해 개수를 세어 반환하세요.

=== CSV 내용 시작 ===
${csvContent}
=== CSV 내용 끝 ===
`, { label: 'write:03csv', phase: 'Merge & Write' })

const statsWriterInput = {
  categoryStats,
  specialAggregates,
  shortfalls: collectResults.map(r => ({ category: r.category, shortfallReason: r.shortfallReason, excludedIrrelevantCount: r.excludedIrrelevantCount })),
}

await agent(`
아래는 이미 계산된 집계 결과입니다(직접 재계산하지 말고 이 숫자를 근거로 문서만 작성하세요. 이 JSON에 없는 숫자를 지어내지 마세요).

${JSON.stringify(statsWriterInput, null, 2)}

${BASE}/03_공고DB_통계.md 파일을 작성하세요(Write):
1. 카테고리별 수집 건수 표, 20건 미달 카테고리는 "표본부족" 표기
2. 학위요건(석사 이상) 요구 비율 — 학사 7년차의 실제 지원 가능 풀 크기라는 의미와 함께
3. "해당분야 경력 N년" 요건 분포 및 시점효과: "지금(AI 경력 2년) 지원 가능한 공고 수 vs 1년 뒤(AI 경력 3년)로 늘어나는 공고 수"를 명확히 대비
4. 포트폴리오/GitHub 제출 요구 비율 — 이것이 Phase G의 "포트폴리오 ROI 게이트" 입력값이 된다는 점 명시
5. shortfalls(목표 미달 카테고리)가 있으면 정량적 사유와 함께 명시
모든 수치 옆에 "출처: 03_공고DB.csv 집계, 조회일 2026-07-29" 표기.
`, { label: 'write:03stats', phase: 'Merge & Write', schema: { type: 'object', properties: { fileWritten: { type: 'string' } }, required: ['fileWritten'] } })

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
당신은 독립 검증 에이전트(${name}, round ${round})입니다. 이전 대화 맥락이 없습니다. 기본값은 FAIL — 근거가 실제로 확인된 항목만 PASS로 판정하세요. 수행자의 자기보고를 신뢰하지 말고 반드시 파일을 Read로 직접 열어 raw JSON과 대조하세요.

작업 디렉터리: ${BASE}
검증 대상: ${BASE}/03_공고DB.csv, ${BASE}/03_공고DB_통계.md
원본 raw: ${BASE}/raw/wanted/, ${BASE}/raw/jumpit/, ${BASE}/raw/jobkorea/ (detail_* 파일들)
에이전트 로그: ${BASE}/agents/W2_*.md

공통 필수 확인 4항목:
1. raw/·agents/ 에 파일이 실제로 존재하는가
2. CSV의 모든 값이 출처 파일과 대응되는가(수치·URL·조회일 추적 가능한가)
3. 실패·표본부족·제외 건수가 은폐되지 않고 명시됐는가
4. 산출 파일 경로/이름이 정확한가 (03_공고DB.csv, 03_공고DB_통계.md)

${focus}

판정 기준:
- FAIL-FIXABLE: 수행자의 실수(누락, 오기, raw와 불일치, 관련성 낮은 공고 혼입, 파일 미작성 등)
- FAIL-BLOCKED: 구조적으로 달성 불가능함이 정량적으로 증명되는 경우만(예: "해당 카테고리 3개 소스 전수 확인 결과 실제 관련 공고 자체가 30건뿐"). 근거를 evidence에 구체적으로 적으세요. 근거 없으면 FAIL-FIXABLE로 판정.

무작위 샘플 대조: CSV에서 최소 10개 행을 골라(라운드 번호 ${round} 반영해 매 라운드 다른 행 선택 — 예: (round*10)번째 행부터) 대응하는 raw JSON 파일과 전 필드 대조하세요. 그중 5개는 원본 API/URL로 WebFetch 재조회해서 raw 파일 자체가 정확했는지도 확인하세요.

findings에 확인한 모든 항목을 PASS/FAIL-FIXABLE/FAIL-BLOCKED와 evidence로 채워 반환. FAIL-FIXABLE이 없으면 allPass=true.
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
당신은 수정 담당 에이전트입니다. 검증 에이전트들이 발견한 결함을 고치세요. 지적된 파일을 Read로 열어 실제 문제를 확인하고 Edit/Write로 수정하세요. 원본 raw(${BASE}/raw/)와 재대조해 정확하게 고치세요. 특히 "관련성 낮은 공고 혼입" 지적이 있으면 해당 CSV 행을 삭제하세요(지어내지 말고 실제로 제거).

작업 디렉터리: ${BASE}
검증 대상: ${BASE}/03_공고DB.csv, ${BASE}/03_공고DB_통계.md

발견된 결함:
${JSON.stringify(allFixable, null, 2)}

수정 후 무엇을 고쳤는지 요약해 반환하세요.
`, { label: `fix:${stageName}:r${round}`, phase: 'Verify Loop' })

    round++
  }
  return { stageName, passedAtRound: null, maxedOut: true, history, finalResults: [] }
}

const verifyOutcome = await runVerifyStage('D', [
  {
    name: 'V-D1', build: (round) => verifyPrompt('V-D1', round, `
V-D1(정합성) 고유 확인 항목: CSV 행수가 400건 이상인가(미달이면 shortfallReason이 정량적 근거와 함께 03_공고DB_통계.md에 명시됐는지 확인). 각 카테고리 20건 미달 시 "표본부족" 표기 여부. 신규 필드(경력요건유형, 해당분야요구연수, 제출서류요건, 채용절차) 채움률이 합리적인가(대량 공란이면 FAIL). URL이 실제로 유효한 형식인가(샘플 확인).
`)
  },
  {
    name: 'V-D2', build: (round) => verifyPrompt('V-D2', round, `
V-D2(논리) 고유 확인 항목: 03_공고DB_통계.md의 학위비율·시점효과(지금 vs 1년뒤 지원가능 건수)·포트폴리오요구비율의 분모가 명시되어 있고 CSV에서 직접 재계산해도 일치하는가. 직무 카테고리 매핑이 자의적이지 않은가(경계 사례 5건 이상 직접 확인 — 예: mlops로 분류된 공고가 실제로 mlops 성격인지). CSV에 실제로 AI/ML과 무관한 공고(기계설계/마케팅 등)가 섞여 있지 않은지 랜덤 15건 직접 읽어 확인.
`)
  },
])

const summaryText = `## Phase D 검증 총괄

- 최종 상태: ${verifyOutcome.passedAtRound ? `ALL PASS (round ${verifyOutcome.passedAtRound})` : verifyOutcome.stalled ? '3라운드 진전없음 — 미해결 항목 남긴 채 승인' : '15라운드 소진'}
- 최종 CSV 행수(집계 시점): ${totalCount}
- 라운드별 이력: ${JSON.stringify(verifyOutcome.history)}
`

await agent(`
아래 내용을 ${BASE}/verify/_summary.md 파일 맨 아래에 이어붙여 저장하세요(기존 내용 보존, 파일 없으면 새로 생성). 그리고 ${BASE}/verify/V-D_final.md 파일을 새로 만들어 라운드별 이력과 최종 findings 전체를 정리해서 저장하세요.

=== _summary.md에 추가할 내용 ===
${summaryText}

=== V-D_final.md 상세 ===
${JSON.stringify(verifyOutcome.finalResults, null, 2)}
`, { label: 'write:verify-summary', phase: 'Verify Loop' })

return {
  totalEntries: totalCount,
  categoryStats,
  specialAggregates,
  verifyOutcome,
}
