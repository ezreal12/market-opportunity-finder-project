export const meta = {
  name: 'career-phase-bc',
  description: '직무 키워드 확정 + 채용 수요 집계(dedup, 경쟁강도) — 검증 루프 포함',
  phases: [
    { title: 'Collect' },
    { title: 'Aggregate & Write' },
    { title: 'Verify Loop' },
  ],
}

const BASE = '/home/siusiu/test2/research'

const CATEGORIES = [
  { id: 'llm_app', name: 'AI/LLM 애플리케이션', keywords: ['AI 엔지니어','LLM 엔지니어','생성형AI','Applied AI','GenAI'] },
  { id: 'mlops', name: 'MLOps/LLMOps', keywords: ['MLOps','ML 플랫폼','AI 인프라','ML Platform'] },
  { id: 'ai_backend', name: 'AI 백엔드/서빙', keywords: ['AI 서빙','추론 최적화','Inference','vLLM'] },
  { id: 'ml_eng', name: 'ML Engineer(모델링)', keywords: ['머신러닝 엔지니어','ML Engineer'] },
  { id: 'search_rec', name: '검색/추천', keywords: ['검색 엔지니어','추천 시스템','RecSys'] },
  { id: 'ondevice', name: '온디바이스 AI', keywords: ['온디바이스 AI','엣지 AI','On-device'] },
]

const ENTRY_SCHEMA = {
  type: 'object',
  properties: {
    category: { type: 'string' },
    keyword: { type: 'string' },
    id: { type: 'string' },
    company: { type: 'string' },
    title: { type: 'string' },
    viewCount: { type: ['number','null'] },
    likeCount: { type: ['number','null'] },
    alwaysOpen: { type: ['boolean','null'] },
    closedAt: { type: ['string','null'] },
    annualFrom: { type: ['number','null'] },
    annualTo: { type: ['number','null'] },
  },
  required: ['category','keyword','id','company','title'],
}

const COLLECT_SCHEMA = {
  type: 'object',
  properties: {
    source: { type: 'string' },
    keywordCounts: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          category: { type: 'string' },
          keyword: { type: 'string' },
          totalCount: { type: 'number' },
          note: { type: 'string' },
        },
        required: ['category','keyword','totalCount'],
      },
    },
    entries: { type: 'array', items: ENTRY_SCHEMA },
    rawFilesWritten: { type: 'array', items: { type: 'string' } },
    logFileWritten: { type: 'string' },
    issues: { type: 'string' },
  },
  required: ['source','keywordCounts','entries','rawFilesWritten','logFileWritten'],
}

phase('Collect')

const collectPrompt = (source, instructions) => `
당신은 한국 채용시장 조사 프로젝트의 데이터 수집 담당입니다. 목표: 30세 개발자(총 7년차: 안드로이드 1.5년, Python/PHP 풀스택 3.5년, LLM 에이전트/RAG/파인튜닝 2년)의 이직처를 찾기 위해 ${source}에서 AI/LLM 관련 채용공고 수요를 수집·집계합니다. 당신은 이 대화의 이전 맥락을 전혀 모르니 아래 지시만으로 작업하세요.

작업 디렉터리: ${BASE} (mkdir -p로 하위 디렉터리를 직접 만드세요)

반드시 아래 6개 직무 카테고리 전부, 각 카테고리의 모든 키워드로 검색하세요. entries의 category 필드에는 대괄호 안의 id를 정확히 그대로 쓰세요 (예: llm_app):
${CATEGORIES.map(c => `- [${c.id}] ${c.name}: ${c.keywords.join(', ')}`).join('\n')}

키워드에 한글/공백이 있으면 URL 인코딩해서 요청하세요 (encodeURIComponent 방식).

${instructions}

각 키워드 검색마다:
1. API 응답 원본 그대로를 ${BASE}/raw/${source}/<category>_<키워드영문화또는슬러그>.json 파일로 저장(Write 도구). rawFilesWritten에 저장한 전체 경로를 나열하세요.
2. 총 검색결과 건수(total 유사 필드)를 keywordCounts.totalCount에 기록. 못 찾으면 최대 3페이지(페이지당 20건)까지 실제로 수집해 "최소 N건 확인"으로 note에 남기세요.
3. 최대 20건까지 개별 항목을 entries에 담으세요. 모르는 필드는 null.

마지막으로 ${BASE}/agents/W1_${source}.md 파일 작성(Write): 실제로 호출한 URL 전체 목록, 성공/실패 건수, 실패 사유, 조회일시(2026-07-29), 로그인·캡챠로 막힌 URL이 있으면 "트랙B 이관 목록"으로 별도 명시. logFileWritten에 이 경로를 적으세요.

절대 규칙: 실제 API 응답에 없는 수치를 지어내지 마세요. 확인 안 된 값은 null로 두세요. 이 규칙 위반은 이후 검증 단계에서 반드시 적발됩니다.
`

const rawResults = await parallel([
  () => agent(collectPrompt('wanted', `
원티드 API 사용 (사전 확인: 로그인 없이 WebFetch로 정상 작동):
- 목록: https://www.wanted.co.kr/api/v4/jobs?query=<키워드>&country=kr&job_sort=job.latest_order&limit=20
- reward 필드는 합격보상금이며 연봉이 아닙니다. 절대 연봉으로 취급하지 마세요.
- company.application_response_stats의 avg_rate, avg_day가 있으면 해당 keywordCounts.note에 요약하세요.
- source 필드는 정확히 "wanted"로 채우세요.
`), { label: 'collect:wanted', phase: 'Collect', schema: COLLECT_SCHEMA }),

  () => agent(collectPrompt('jumpit', `
점핏 API 사용:
- 먼저 https://jumpit-api.saramin.co.kr/api/positions?sort=recent&keyword=<키워드>&page=1 을 시도하세요.
- 안 통하면(텍스트 검색이 안 되고 job_category 필터만 되면) query, q, keywords 등 다른 파라미터명을 시도해보고, 실제로 작동한 파라미터명을 로그 파일에 명시하세요.
- techStacks, viewCount, minCareer, maxCareer, alwaysOpen, closedAt을 entries에 담으세요.
- result 객체 안의 total 유사 필드를 keywordCounts.totalCount에 넣으세요.
- source 필드는 정확히 "jumpit"으로 채우세요.
`), { label: 'collect:jumpit', phase: 'Collect', schema: COLLECT_SCHEMA }),

  () => agent(collectPrompt('jobkorea', `
잡코리아 사용 (사전 확인: 로그인/캡챠 없이 WebFetch로 정상 작동):
- 목록: https://www.jobkorea.co.kr/Search/?stext=<키워드>
- 페이지의 "총 N건의 검색결과"를 totalCount로 기록하세요.
- 개별 공고의 회사명, 포지션명, 지역, 경력조건을 entries에 담으세요. id는 URL에서 추출하거나 없으면 회사명+포지션명 조합 문자열로 대체하세요.
- source 필드는 정확히 "jobkorea"로 채우세요.
`), { label: 'collect:jobkorea', phase: 'Collect', schema: COLLECT_SCHEMA }),
])

const collectors = rawResults.filter(Boolean)
if (collectors.length < rawResults.length) {
  log(`경고: 수집 에이전트 ${rawResults.length - collectors.length}개가 실패하여 제외됨`)
}

phase('Aggregate & Write')

function normalize(s) {
  return (s || '').toLowerCase().replace(/\s+/g, '').replace(/[()\[\]{}·・\-_,.]/g, '')
}

const allEntries = collectors.flatMap(c => (c.entries || []).map(e => ({ ...e, source: c.source })))
const seen = new Map()
let dupCount = 0
for (const e of allEntries) {
  const key = normalize(e.company) + '|' + normalize(e.title)
  if (seen.has(key)) {
    dupCount++
    seen.get(key).sources.push(e.source)
  } else {
    seen.set(key, { ...e, sources: [e.source] })
  }
}
const deduped = Array.from(seen.values())

const perCategory = {}
for (const c of CATEGORIES) {
  const catRaw = allEntries.filter(e => e.category === c.id)
  const catDedup = deduped.filter(e => e.category === c.id)
  const alwaysOpenCount = catDedup.filter(e => e.alwaysOpen === true).length
  const viewCounts = catDedup.map(e => e.viewCount).filter(v => typeof v === 'number').sort((a,b) => a - b)
  const medianView = viewCounts.length ? viewCounts[Math.floor(viewCounts.length / 2)] : null
  perCategory[c.id] = {
    name: c.name,
    rawCount: catRaw.length,
    dedupCount: catDedup.length,
    alwaysOpenRatio: catDedup.length ? (alwaysOpenCount / catDedup.length) : null,
    medianViewCount: medianView,
  }
}

const sourceComposition = {}
for (const c of collectors) {
  sourceComposition[c.source] = allEntries.filter(e => e.source === c.source).length
}

const keywordCountsAll = collectors.flatMap(c => (c.keywordCounts || []).map(k => ({ ...k, source: c.source })))

const aggregateSummary = {
  totalRawEntries: allEntries.length,
  totalDedupedEntries: deduped.length,
  duplicatesRemoved: dupCount,
  perCategory,
  sourceComposition,
  keywordCountsAll,
}

log(`집계 완료: raw ${allEntries.length}건 → dedup ${deduped.length}건 (중복 ${dupCount}건 제거)`)

const WRITER_SCHEMA = {
  type: 'object',
  properties: {
    file1Written: { type: 'string' },
    file2Written: { type: 'string' },
    keywordsKept: { type: 'array', items: { type: 'string' } },
    keywordsDropped: {
      type: 'array',
      items: {
        type: 'object',
        properties: { keyword: { type: 'string' }, reason: { type: 'string' } },
        required: ['keyword', 'reason'],
      },
    },
  },
  required: ['file1Written', 'file2Written'],
}

const writerResult = await agent(`
당신은 한국 채용시장 조사 문서 작성 담당입니다. 아래는 이미 수집·집계 완료된 데이터입니다. 직접 재수집하지 말고 이 데이터를 근거로만 문서를 작성하세요. 이 JSON에 없는 숫자를 지어내면 안 됩니다.

=== 소스별 원본 수집 요약 ===
${JSON.stringify(collectors.map(c => ({ source: c.source, keywordCounts: c.keywordCounts, issues: c.issues, rawFilesWritten: c.rawFilesWritten })), null, 2)}

=== 집계 결과 (dedup 완료) ===
${JSON.stringify(aggregateSummary, null, 2)}

작업 디렉터리: ${BASE}

1. ${BASE}/01_직무사전.md 작성: 6개 카테고리 표(카테고리명, 검색 키워드, 실제 결과 건수, 실효성 판단/유지 or 제외). 건수가 0이거나 결과가 무관하면 "제외"로 표시하고 근거를 적으세요.
2. ${BASE}/02_수요집계.md 작성: 카테고리별 dedup 전/후 건수, 상시채용 비율, 경쟁강도(viewCount 중앙값), 채널별(원티드/점핏/잡코리아) 표본 구성비 표. 각 소스의 issues(실패·차단 사유)를 "알려진 제약"으로 명시.
3. 모든 수치 옆에 "출처: 원본 수집 데이터, 조회일 2026-07-29" 표기.

작성 후 어떤 키워드를 유지/제외했는지와 근거를 반환값에 포함하세요.
`, { label: 'write:01-02', phase: 'Aggregate & Write', schema: WRITER_SCHEMA })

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
당신은 독립 검증 에이전트(${name}, round ${round})입니다. 이전 에이전트들과의 대화 맥락이 전혀 없습니다. 검증 대상 산출물에 대해 기본값은 FAIL입니다 — 근거가 실제로 확인된 항목만 PASS로 판정하세요. 수행자가 "다 했다"고 쓴 내용을 신뢰하지 말고 반드시 파일을 직접 Read로 열어 확인하고 원본 raw JSON과 대조하세요.

작업 디렉터리: ${BASE}
검증 대상 파일: ${BASE}/01_직무사전.md, ${BASE}/02_수요집계.md
원본 raw 데이터: ${BASE}/raw/wanted/, ${BASE}/raw/jumpit/, ${BASE}/raw/jobkorea/
에이전트 작업 로그: ${BASE}/agents/W1_wanted.md, ${BASE}/agents/W1_jumpit.md, ${BASE}/agents/W1_jobkorea.md

공통 필수 확인 4항목:
1. raw/·agents/ 에 파일이 실제로 존재하는가
2. 문서의 모든 수치에 출처와 조회일시가 붙어 있는가
3. 실패·누락이 은폐되지 않고 명시됐는가
4. 산출 파일 경로/이름이 정확한가 (01_직무사전.md, 02_수요집계.md)

${focus}

판정 기준:
- FAIL-FIXABLE: 수행자의 실수(누락, 오기, raw와 불일치, 파일 미작성 등) — 다시 하면 고칠 수 있는 문제
- FAIL-BLOCKED: 구조적으로 달성 불가능함이 "정량적으로" 증명되는 경우만. evidence에 구체적 수치 근거를 적으세요(예: "raw 3개 소스 파일 전체 확인 결과 X키워드 결과 0건"). 근거를 댈 수 없으면 FAIL-FIXABLE로 판정하세요. BLOCKED 남용 금지.

무작위 샘플 재조회: raw 파일 중 최소 3개를 골라(라운드 번호 ${round}를 반영해 매 라운드 다른 파일 선택 — 파일 목록을 정렬 후 인덱스 (round*3) 이후부터 선택) 해당 소스 API를 WebFetch로 다시 호출해 raw 파일 내용과 실제로 일치하는지 대조하세요.

findings 배열에 확인한 모든 항목(공통 4개 + 위 고유 항목)을 PASS/FAIL-FIXABLE/FAIL-BLOCKED와 evidence로 채워 반환하세요. findings에 FAIL-FIXABLE이 하나도 없으면 allPass를 true로 하세요.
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
      log(`[${stageName}] 3라운드 연속 진전 없음 — 남은 FAIL-FIXABLE 항목을 미해결로 기록하고 다음 단계로 진행`)
      return { stageName, passedAtRound: null, stalled: true, history, finalResults: results }
    }

    const allFixable = results.flatMap(r => (r.findings || [])
      .filter(f => f.verdict === 'FAIL-FIXABLE')
      .map(f => ({ verifier: r.verifier, item: f.item, evidence: f.evidence })))

    await agent(`
당신은 수정 담당 에이전트입니다. 검증 에이전트들이 발견한 결함을 고쳐야 합니다. 지적된 파일을 Read로 직접 열어 문제를 확인하고 Edit/Write로 수정하세요. 원본 raw 데이터(${BASE}/raw/)와 다시 대조해 정확한 값으로 고치세요. 지어내지 마세요.

작업 디렉터리: ${BASE}
검증 대상 파일: ${BASE}/01_직무사전.md, ${BASE}/02_수요집계.md

발견된 결함 목록:
${JSON.stringify(allFixable, null, 2)}

수정 후 무엇을 고쳤는지 요약해 반환하세요.
`, { label: `fix:${stageName}:r${round}`, phase: 'Verify Loop' })

    round++
  }
  return { stageName, passedAtRound: null, maxedOut: true, history, finalResults: [] }
}

const verifyOutcome = await runVerifyStage('B+C', [
  {
    name: 'V-B', build: (round) => verifyPrompt('V-B', round, `
V-B 고유 확인 항목: 01_직무사전.md에서 6개 카테고리 각각 유효 키워드가 최소 1개 이상 확보됐는가. 버려진 키워드에 근거(0건 또는 결과 무관)가 실제로 적혀있는가. 카테고리 간 키워드가 겹쳐서 같은 공고가 여러 카테고리로 잘못 집계된 사례가 있는지 raw 파일 3개 이상 확인하라.
`)
  },
  {
    name: 'V-C1', build: (round) => verifyPrompt('V-C1', round, `
V-C1(정합성) 고유 확인 항목: 02_수요집계.md의 카테고리별 건수가 raw JSON 파일들의 실제 항목 수와 일치하는가(직접 세어보고 대조). dedup 전/후 건수가 병기됐는가. 경쟁강도 지표(viewCount 등)가 raw의 실제 필드값인지 추정치인지 구분되어 있는가.
`)
  },
  {
    name: 'V-C2', build: (round) => verifyPrompt('V-C2', round, `
V-C2(논리) 고유 확인 항목: dedup이 실제로 동일 회사+포지션 중복을 제거했는지 raw에서 반례를 찾아보라(회사명+포지션명이 같은 항목이 별도로 남아있으면 FAIL-FIXABLE). 채널별 구성비가 편향(예: 스타트업 편중)을 드러내는 형태로 기술되어 있는가. 경쟁강도 해석 문장이 실제 수치와 모순되지 않는가.
`)
  },
])

const summaryText = `## Phase B+C 검증 총괄 (${verifyOutcome.stageName})

- 최종 상태: ${verifyOutcome.passedAtRound ? `ALL PASS (round ${verifyOutcome.passedAtRound})` : verifyOutcome.stalled ? '3라운드 진전없음 — 미해결 항목 남긴 채 승인' : '15라운드 소진'}
- 라운드별 이력: ${JSON.stringify(verifyOutcome.history)}
`

await agent(`
아래 내용을 ${BASE}/verify/_summary.md 파일에 저장하세요. 파일이 이미 있으면 기존 내용을 보존하고 맨 아래에 이어붙이세요(없으면 새로 만드세요). 그리고 ${BASE}/verify/V-BC_final.md 파일을 새로 만들어 라운드별 이력과 최종 findings 전체를 정리해서 저장하세요.

=== _summary.md에 추가할 내용 ===
${summaryText}

=== V-BC_final.md에 저장할 상세 ===
최종 검증 결과: ${JSON.stringify(verifyOutcome.finalResults, null, 2)}
`, { label: 'write:verify-summary', phase: 'Verify Loop' })

return {
  collectorsOk: collectors.length,
  writerResult,
  aggregateSummary,
  verifyOutcome,
}
