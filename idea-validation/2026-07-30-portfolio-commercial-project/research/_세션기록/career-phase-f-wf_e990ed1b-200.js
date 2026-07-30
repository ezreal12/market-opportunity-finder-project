export const meta = {
  name: 'career-phase-f',
  description: '갭분석·스코어링·포지션 확정 — 검증 루프 포함',
  phases: [
    { title: 'Analyze' },
    { title: 'Score' },
    { title: 'Verify Loop' },
  ],
}

const BASE = '/home/siusiu/test2/research'

const PROFILE = `
지원자 프로필: 대한민국 30세 개발자, 총 7년차.
- 안드로이드 개발 1.5년
- Python/PHP 풀스택 개발 3.5년
- LLM 에이전트/RAG/LLM·Image Gen 파인튜닝 개발 2년 (LLM을 활용한 업무 시스템 개선 실무 경험 있음, 즉 데모가 아닌 프로덕션 경험)
- 학력: 학사
- 영어: 불가, 학습 계획 없음 (영어 필수 요건 공고는 하드 필터로 제외)
- 목표 시점: 1년 내 (1년 뒤 AI 분야 경력은 2년→3년이 됨)
`

phase('Analyze')

const FREQ_SCHEMA = {
  type: 'object',
  properties: {
    topRequirements: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          requirement: { type: 'string' },
          frequencyCount: { type: 'number' },
          frequencyPct: { type: 'number' },
          fitJudgment: { type: 'string', enum: ['보유','부분','없음'] },
          fitReason: { type: 'string' },
        },
        required: ['requirement','frequencyCount','fitJudgment','fitReason'],
      },
    },
    hardFilterCounts: {
      type: 'object',
      properties: {
        englishRequiredCount: { type: 'number' },
        masterDegreeRequiredCount: { type: 'number' },
        totalRows: { type: 'number' },
      },
      required: ['englishRequiredCount','masterDegreeRequiredCount','totalRows'],
    },
    fileWritten: { type: 'string' },
  },
  required: ['topRequirements','hardFilterCounts'],
}

const DEMANDSALARY_SCHEMA = {
  type: 'object',
  properties: {
    combos: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          category: { type: 'string' },
          companyType: { type: 'string' },
          jdCount: { type: 'number' },
          insufficientSample: { type: 'boolean' },
          salaryRankNote: { type: 'string' },
          competitionNote: { type: 'string' },
        },
        required: ['category','companyType','jdCount','insufficientSample','salaryRankNote'],
      },
    },
    fileWritten: { type: 'string' },
  },
  required: ['combos'],
}

const [freqResult, demandSalaryResult] = await parallel([
  () => agent(`
당신은 한국 채용시장 조사 프로젝트의 요건 빈도 분석 담당입니다. 이전 맥락 없음.

${PROFILE}

작업 디렉터리: ${BASE}
입력 파일: ${BASE}/03_공고DB.csv (334건, 컬럼: 회사,회사유형,포지션명,매핑직무카테고리,경력요건유형,요구연차원문,해당분야요구연수,학위요건,영어요건,제출서류요건,채용절차,필수요건,우대요건,기술스택,출처채널,게시일,마감일,경쟁지표,URL,id)

작업:
1. Bash/python으로 CSV를 직접 읽어(재작성하지 말고 읽기만) 필수요건+우대요건+기술스택 텍스트에서 반복 등장하는 요건/기술 키워드를 집계하세요(예: "Python", "PyTorch", "RAG", "LangChain", "Kubernetes/K8s", "Docker", "AWS/클라우드", "대용량 트래픽", "MSA", "SQL/DB", "논문/연구실적", "영어", "석사" 등). **실제로 CSV에서 grep/count한 숫자만 사용하세요, 추정하지 마세요.**
2. 상위 20개 요건을 빈도순으로 정렬(frequencyCount, frequencyPct = count/334*100)
3. 각 요건에 대해 위 프로필 기준으로 fitJudgment(보유/부분/없음)와 fitReason을 판정하세요. 예: "RAG"는 보유(LLM 2년 경험 직결), "K8s"는 없음(경험 없음), "Python"은 보유(풀스택 3.5년+LLM 2년).
4. 영어요건='Y'인 행 수(englishRequiredCount), 학위요건에 석사 필수(우대 아닌 순수 필수)인 행 수(masterDegreeRequiredCount, 03_공고DB_통계.md 2절의 "24건" 기준과 정합적이어야 함), 전체 행 수(totalRows=334)를 hardFilterCounts에 정확히 기록하세요.
5. ${BASE}/05a_요건빈도.md 파일에 이 분석을 표로 정리해서 저장(Write). fileWritten에 경로.

절대 규칙: CSV에 실제로 존재하지 않는 빈도수를 지어내지 마세요. Bash(grep -c, python csv 등)로 직접 센 숫자만 사용하세요.
`, { label: 'analyze:freq', phase: 'Analyze', schema: FREQ_SCHEMA }),

  () => agent(`
당신은 한국 채용시장 조사 프로젝트의 수요×연봉 결합 분석 담당입니다. 이전 맥락 없음.

작업 디렉터리: ${BASE}
입력 파일:
- ${BASE}/03_공고DB.csv (334건, 회사/회사유형/매핑직무카테고리 컬럼 포함)
- ${BASE}/02_수요집계.md (카테고리별 수요·경쟁강도, 단 이 파일은 Phase D 이전 초기 수집치이므로 카테고리별 정확한 최종 건수는 03_공고DB.csv를 우선하세요)
- ${BASE}/04_연봉매트릭스.md (회사별 연봉 순위·밴드, 절대값 아닌 상대 순위/밴드로 표현되어 있음)

작업:
1. Bash/python으로 03_공고DB.csv를 직접 읽어 "매핑직무카테고리 × 회사유형" 교차표를 만들어 각 조합의 JD 건수(jdCount)를 세세요. (6개 카테고리 × 4개 회사유형=최대 24개 조합, 실제로 표본이 있는 조합만)
2. jdCount가 5건 미만인 조합은 insufficientSample=true로 표시하세요.
3. 각 조합에 대해, 04_연봉매트릭스.md에서 해당 회사유형에 속하는 실제 회사들의 연봉 순위/밴드를 찾아 salaryRankNote에 요약하세요(예: "빅테크 밴드: 네이버·카카오·쿠팡 등 상위권, 잡코리아 평균연봉 약 1억1천~1억4천만원대"). 04_연봉매트릭스.md에 없는 회사유형은 "연봉 데이터 없음"으로 명시하세요. 지어내지 마세요.
4. 가능하면 competitionNote에 02_수요집계.md 또는 03_공고DB.csv의 경쟁지표(viewCount 등, 단 wanted/jobkorea 출처는 "확인불가"로 정정되어 있으니 jumpit developerInterviewsCount만 신뢰)를 요약하세요.
5. ${BASE}/05b_수요연봉결합.md 파일에 표로 정리해서 저장(Write). fileWritten에 경로.

절대 규칙: 04_연봉매트릭스.md나 03_공고DB.csv에 없는 수치를 지어내지 마세요.
`, { label: 'analyze:demandsalary', phase: 'Analyze', schema: DEMANDSALARY_SCHEMA }),
])

log(`분석 완료: 요건 ${freqResult?.topRequirements?.length ?? 0}개, 카테고리×회사유형 조합 ${demandSalaryResult?.combos?.length ?? 0}개`)

phase('Score')

const SCORE_SCHEMA = {
  type: 'object',
  properties: {
    scoredCombos: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          category: { type: 'string' },
          companyType: { type: 'string' },
          salaryScore: { type: 'number' },
          demandScore: { type: 'number' },
          fitScore: { type: 'number' },
          weightedScore_main: { type: 'number' },
          weightedScore_altA: { type: 'number' },
          weightedScore_altB: { type: 'number' },
          hardFiltered: { type: 'boolean' },
          hardFilterReason: { type: 'string' },
        },
        required: ['category','companyType','salaryScore','demandScore','fitScore','weightedScore_main','weightedScore_altA','weightedScore_altB','hardFiltered'],
      },
    },
    topPicks: { type: 'array', items: { type: 'string' } },
    sensitivityStable: { type: 'boolean' },
    fileWritten: { type: 'string' },
  },
  required: ['scoredCombos','topPicks','sensitivityStable','fileWritten'],
}

const scoreResult = await agent(`
당신은 한국 채용시장 조사 프로젝트의 최종 스코어링 담당입니다. 이전 맥락 없음.

${PROFILE}

작업 디렉터리: ${BASE}
아래는 이미 분석된 데이터입니다(직접 재수집하지 마세요):

=== 요건 빈도·적합도 분석 (05a) ===
${JSON.stringify(freqResult, null, 2)}

=== 수요×연봉 결합 분석 (05b) ===
${JSON.stringify(demandSalaryResult, null, 2)}

작업:
1. 각 "카테고리×회사유형" 조합에 대해 0~10점 척도로 점수를 매기세요:
   - salaryScore: 05b의 salaryRankNote 기반 상대 순위(연봉 데이터 없으면 낮은 점수 또는 "판정불가"로 별도 표시)
   - demandScore: jdCount 기반 상대 순위(같은 카테고리 내 비교가 아니라 전체 24개 조합 내 상대 순위)
   - fitScore: 05a의 요건 적합도 판정(보유/부분/없음 비율)을 그 카테고리에 적용해 산출
2. 하드 필터: 05a의 hardFilterCounts 비율이 해당 카테고리에서 매우 높으면(예: 특정 카테고리 전체가 영어 필수이거나 석사 필수인 경우) hardFiltered=true, hardFilterReason 기재. 단, 03_공고DB.csv 전체 대비 개별 카테고리 비율을 다시 확인해서 판단하세요(카테고리 전체를 지우지 말고, 실제 그 카테고리 내 비율이 압도적일 때만 필터링).
3. 가중치 3세트로 각각 계산:
   - main: 연봉×0.55 + 수요×0.30 + 적합도×0.15
   - altA: 연봉×0.45 + 수요×0.35 + 적합도×0.20
   - altB: 연봉×0.65 + 수요×0.25 + 적합도×0.10
4. main 기준 상위 2~3개를 topPicks로 선정하되, insufficientSample=true인 조합은 후보에서 제외하거나 "표본 부족으로 참고용"으로 별도 표시하세요.
5. sensitivityStable: 3개 가중치 세트에서 상위 3개 조합이 (순서는 다를 수 있어도) 동일한 집합으로 유지되면 true, 아니면 false.
6. ${BASE}/05_갭분석_스코어링.md 파일을 작성하세요(Write):
   - 요건 빈도표(상위 20개, 보유/부분/없음)
   - 카테고리×회사유형 스코어표(3개 가중치 세트 병기)
   - 민감도 분석 결과(순위가 흔들리는지 명시)
   - 시점효과: 03_공고DB_통계.md의 "지금 21건 vs 1년뒤 61건" 수치를 인용해 1년 준비의 근거로 명시
   - 최종 상위 2~3개 포지션 확정 및 근거
   - 하드필터로 제외된 조합과 제외 건수

절대 규칙: 위 JSON에 없는 수치를 지어내지 마세요. 모든 점수 산출 근거를 명시하세요.
`, { label: 'score:main', phase: 'Score', schema: SCORE_SCHEMA })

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
당신은 독립 검증 에이전트(${name}, round ${round})입니다. 이전 대화 맥락이 없습니다. 기본값은 FAIL — 근거가 실제로 확인된 항목만 PASS로 판정하세요. 수행자의 자기보고를 신뢰하지 말고 직접 재계산·재확인하세요.

${PROFILE}

작업 디렉터리: ${BASE}
검증 대상: ${BASE}/05_갭분석_스코어링.md (참고: ${BASE}/05a_요건빈도.md, ${BASE}/05b_수요연봉결합.md)
원본 데이터: ${BASE}/03_공고DB.csv, ${BASE}/04_연봉매트릭스.md, ${BASE}/03_공고DB_통계.md

공통 필수 확인 4항목:
1. 참조 파일이 실제로 존재하는가
2. 모든 수치에 출처(어느 파일/재계산)가 명시되어 있는가
3. 표본부족·데이터없음이 은폐되지 않고 명시됐는가
4. 산출 파일 경로/이름이 정확한가 (05_갭분석_스코어링.md)

${focus}

판정 기준:
- FAIL-FIXABLE: 재계산 불일치, 산술 오류, 프로필과 안 맞는 적합도 판정, 데이터 없는데 있다고 서술 등
- FAIL-BLOCKED: 정량적으로 증명되는 구조적 불가(예: "해당 조합은 03_공고DB.csv에 0건이라 원천적으로 분석 불가"). 근거 없으면 FAIL-FIXABLE.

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
당신은 수정 담당 에이전트입니다. 검증 에이전트들이 발견한 결함을 고치세요. 지적된 파일을 Read로 열어 실제 문제를 확인하고 Edit/Write로 수정하세요. 원본(${BASE}/03_공고DB.csv, ${BASE}/04_연봉매트릭스.md)과 재대조해 정확하게 고치세요. 지어내지 마세요.

${PROFILE}

작업 디렉터리: ${BASE}
검증 대상: ${BASE}/05_갭분석_스코어링.md

발견된 결함:
${JSON.stringify(allFixable, null, 2)}

수정 후 무엇을 고쳤는지 요약해 반환하세요.
`, { label: `fix:${stageName}:r${round}`, phase: 'Verify Loop' })

    round++
  }
  return { stageName, passedAtRound: null, maxedOut: true, history, finalResults: [] }
}

const verifyOutcome = await runVerifyStage('F', [
  {
    name: 'V-F1', build: (round) => verifyPrompt('V-F1', round, `
V-F1(재계산) 고유 확인 항목: 05a의 요건 빈도수 상위 5개를 Bash(grep -c 등)로 03_공고DB.csv에서 직접 재계산해 일치하는지 확인. 스코어 산술(3개 가중치 세트 계산식)을 최소 5개 조합에 대해 직접 재계산해 문서 수치와 일치하는지 확인. 민감도 분석(3세트에서 상위3 유지 여부) 결론이 실제 점수표와 모순되지 않는지 확인. 하드필터 제외 건수가 03_공고DB.csv에서 재확인 가능한지.
`)
  },
  {
    name: 'V-F2', build: (round) => verifyPrompt('V-F2', round, `
V-F2(논리) 고유 확인 항목: 적합도(보유/부분/없음) 판정이 실제 프로필(안드로이드1.5년/풀스택3.5년/LLM2년/학사/영어불가)과 논리적으로 맞는지 최소 8개 요건에 대해 직접 재검토(예: "RAG"를 "없음"으로 판정했다면 명백한 오류). 시점효과(지금 vs 1년뒤) 수치가 03_공고DB_통계.md와 일치하는지. 최종 상위 2~3개 선정이 점수 순서와 모순되지 않는지(점수표 1~3위가 아닌 것이 top pick에 들어가 있으면 FAIL, 단 정당한 사유가 문서에 명시되어 있으면 예외).
`)
  },
])

const summaryText = `## Phase F 검증 총괄

- 최종 상태: ${verifyOutcome.passedAtRound ? `ALL PASS (round ${verifyOutcome.passedAtRound})` : verifyOutcome.stalled ? '3라운드 진전없음 — 미해결 항목 남긴 채 승인' : '15라운드 소진'}
- 라운드별 이력: ${JSON.stringify(verifyOutcome.history)}
`

await agent(`
아래 내용을 ${BASE}/verify/_summary.md 파일 맨 아래에 이어붙여 저장하세요(기존 내용 보존). 그리고 ${BASE}/verify/V-F_final.md 파일을 새로 만들어 라운드별 이력과 최종 findings 전체를 정리해서 저장하세요.

=== _summary.md에 추가할 내용 ===
${summaryText}

=== V-F_final.md 상세 ===
${JSON.stringify(verifyOutcome.finalResults, null, 2)}
`, { label: 'write:verify-summary', phase: 'Verify Loop' })

return {
  topPicks: scoreResult?.topPicks ?? [],
  sensitivityStable: scoreResult?.sensitivityStable ?? null,
  verifyOutcome,
}
