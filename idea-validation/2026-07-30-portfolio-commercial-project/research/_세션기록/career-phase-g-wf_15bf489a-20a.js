export const meta = {
  name: 'career-phase-g',
  description: '포트폴리오 ROI게이트 + 스펙 + 1년 실행트랙 — 검증 루프 포함',
  phases: [
    { title: 'Gate' },
    { title: 'Spec & Track' },
    { title: 'Verify Loop' },
  ],
}

const BASE = '/home/siusiu/test2/research'

const PROFILE = `
지원자 프로필: 대한민국 30세 개발자, 총 7년차.
- 안드로이드 개발 1.5년
- Python/PHP 풀스택 개발 3.5년
- LLM 에이전트/RAG/LLM·Image Gen 파인튜닝 개발 2년 (LLM을 활용한 업무 시스템 개선 실무 경험 있음, 프로덕션 경험)
- 학력: 학사
- 영어: 불가, 학습 계획 없음 (영어 학습을 1년 실행 트랙에 절대 포함하지 말 것)
- 목표 시점: 1년 내 여유있게
`

const TOP_PICKS_CONTEXT = `
=== Phase F 최종 확정 (05_갭분석_스코어링.md) ===
최우선 2개 포지션(3개 가중치 세트 전부 고정 1·2위):
1. ml_eng × 스타트업 — jdCount 77건, fitScore 6.0 (PyTorch·Fine-tuning 보유 / K8s·TensorFlow·논문실적 없음), salaryScore 4.8
2. llm_app × 스타트업 — jdCount 60건, fitScore 9.0 최고 (LLM·RAG·Agent 프로덕션 경험 직결), salaryScore 4.7

3위(가중치에 따라 갈림, 접전 — main 기준 점수차 0.11 이내):
- search_rec × 스타트업 (main·altB 우위, jdCount 36, fitScore 6.5 — Vector DB/NLP/RAG 보유하나 전통 추천기법 미보유)
- ai_backend × 스타트업 (altA 우위, jdCount 45, fitScore 8.0 — Python/SQL/LLM통합 보유, 클라우드/Docker는 부분)
- mlops × 스타트업 (원스토어 고위험 리스크플래그로 제외 판정, jdCount 48, fitScore 4.5 — K8s 없음이 핵심 약점)

요건 빈도표(상위 20개, 05_갭분석_스코어링.md 1절):
보유(10개): Python(60.2%), LLM(47.0%), PyTorch(35.9%), RAG(29.9%), Agent(23.1%), Fine-tuning(17.7%), Vector DB(17.4%), SQL/DB(15.0%), 협업(12.3%), NLP(12.0%)
부분(5개): Docker(22.5%), MLOps(21.9%), 클라우드/AWS·GCP·Azure(20.7%), GPU/CUDA(18.9%), LangChain(14.7%)
없음(5개): Kubernetes/K8s(22.5%), TensorFlow(17.7%), 논문/연구실적(16.8%), 석사(15.0%, 학사로 배제되는 순수필수는 24건/7.19%), C++(12.3%)

시점효과: 지금(AI경력2년, 해당분야≤2년 요건) 지원가능 21건 → 1년뒤(≤3년) 61건 (+40건, 2.9배)
`

phase('Gate')

const GATE_SCHEMA = {
  type: 'object',
  properties: {
    portfolioMentionRatio: { type: 'number' },
    portfolioMandatoryRatio: { type: 'number' },
    hiringProcessSummary: { type: 'string' },
    gateDecision: { type: 'string', enum: ['포트폴리오중심','경력기술서중심','병행'] },
    gateReasoning: { type: 'string' },
    fileWritten: { type: 'string' },
  },
  required: ['portfolioMentionRatio','portfolioMandatoryRatio','hiringProcessSummary','gateDecision','gateReasoning'],
}

const gateResult = await agent(`
당신은 한국 채용시장 조사 프로젝트의 "포트폴리오 ROI 게이트" 판정 담당입니다. 이전 맥락 없음.

작업 디렉터리: ${BASE}
입력: ${BASE}/03_공고DB.csv (334행, 제출서류요건·채용절차 컬럼 포함), ${BASE}/03_공고DB_통계.md(4절에 포트폴리오 요구비율 기존 집계 있음 — 재검산해서 확인)

작업:
1. Bash/python으로 03_공고DB.csv를 직접 읽어 제출서류요건∪채용절차에서 "포트폴리오"/"github"/"깃허브" 언급 비율(portfolioMentionRatio)과 그중 "필수" 비율(portfolioMandatoryRatio, 전체 334건 대비)을 재계산하세요. 03_공고DB_통계.md 4절(언급 45건/13.47%, 필수 11건/3.29%)과 대조해 일치하는지 확인하고, 다르면 재계산치를 우선하되 차이를 명시하세요.
2. 채용절차 컬럼에서 코딩테스트/과제전형/기술면접 단계 구성 빈도를 요약하세요(hiringProcessSummary).
3. **게이트 판정**: 포트폴리오 필수 비율이 낮다면(예: 10% 미만) 포트폴리오를 "지원 자격"이 아니라 "면접에서 꺼낼 근거자료"로 역할을 재정의하고 경력기술서·기술면접 준비 비중을 높이는 쪽으로 판정하세요(gateDecision="경력기술서중심" 또는 "병행"). 이 프로젝트의 원래 목표(포지션 찾기+포트폴리오 정하기)를 무시하지 말고, "포트폴리오를 아예 안 만든다"가 아니라 "우선순위와 역할을 재정의한다"는 취지로 gateReasoning을 작성하세요.
4. ${BASE}/06a_ROI게이트.md 파일에 근거와 함께 저장(Write). fileWritten에 경로.

절대 규칙: 재계산하지 않은 추정치를 지어내지 마세요.
`, { label: 'gate:roi', phase: 'Gate', schema: GATE_SCHEMA })

log(`게이트 판정: ${gateResult?.gateDecision} (포트폴리오 필수 비율 ${gateResult?.portfolioMandatoryRatio}%)`)

phase('Spec & Track')

const SPEC_SCHEMA = {
  type: 'object',
  properties: {
    mainProject: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        description: { type: 'string' },
        coveredRequirements: { type: 'array', items: { type: 'string' } },
        coveragePctOfTop20: { type: 'number' },
      },
      required: ['title','description','coveredRequirements','coveragePctOfTop20'],
    },
    auxProjects: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          description: { type: 'string' },
          targetGapCategory: { type: 'string' },
          coveredRequirements: { type: 'array', items: { type: 'string' } },
        },
        required: ['title','description','targetGapCategory','coveredRequirements'],
      },
    },
    submissionPackage: { type: 'array', items: { type: 'string' } },
    fileWritten: { type: 'string' },
  },
  required: ['mainProject','auxProjects','submissionPackage','fileWritten'],
}

const TRACK_SCHEMA = {
  type: 'object',
  properties: {
    monthlyPlan: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          month: { type: 'number' },
          focus: { type: 'string' },
          gapAddressed: { type: 'string' },
          venue: { type: 'string', enum: ['현직','사이드','둘다'] },
        },
        required: ['month','focus','gapAddressed','venue'],
      },
    },
    codingTestPrep: { type: 'string' },
    recheckPoints: { type: 'array', items: { type: 'string' } },
    coffeeChatQuestions: { type: 'array', items: { type: 'string' } },
    englishFree: { type: 'boolean', description: '영어 학습 항목이 전혀 포함되지 않았는지 자체 확인' },
    fileWritten: { type: 'string' },
  },
  required: ['monthlyPlan','codingTestPrep','recheckPoints','coffeeChatQuestions','englishFree'],
}

const [specResult, trackResult] = await parallel([
  () => agent(`
당신은 한국 채용시장 조사 프로젝트의 포트폴리오 스펙 설계 담당입니다. 이전 맥락 없음.

${PROFILE}
${TOP_PICKS_CONTEXT}

=== ROI 게이트 판정 결과 ===
${JSON.stringify(gateResult, null, 2)}

작업 디렉터리: ${BASE}

**핵심 규칙: 만들고 싶은 것을 만들지 않는다. 위 요건 빈도표 상위 항목을 커버하도록 역설계한다.**

1. **대표 프로젝트 1개**: llm_app(fitScore9.0, 최우선)과 ml_eng(fitScore6.0, 최우선)의 공통 요건을 70% 이상 커버하는 프로젝트를 설계하세요. LLM 에이전트/RAG(llm_app 직결) + 파인튜닝된 모델의 서빙/평가(ml_eng 직결)를 자연스럽게 결합할 수 있는 구조를 고려하되, 반드시 "만들고 싶은 것"이 아니라 요건표 근거로 정당화하세요. coveredRequirements에 정확히 어떤 요건(요건빈도표의 항목명)을 커버하는지 나열하고, coveragePctOfTop20에 상위 20개 요건 중 몇 %를 커버하는지 스스로 계산해 기재하세요(반드시 실제 계산, 대충 짐작 금지).
2. **보조 프로젝트 2개**: 3위 접전 카테고리(search_rec/ai_backend/mlops)별로 갈리는 요건을 흡수하도록 설계. 특히 "부분"(Docker/MLOps/클라우드/GPU-CUDA/LangChain)을 "보유"로 끌어올리는 방향과, ai_backend의 서빙/클라우드 요소, search_rec의 벡터검색 요소를 반영하세요.
3. **제출 패키지**: 게이트 판정이 "경력기술서중심" 또는 "병행"이면 경력기술서(수치화된 성과)를 1순위로 배치하고, 포트폴리오는 "면접 근거자료"로 위치시키세요. 표준 패키지: 경력기술서, 1페이지 요약PDF, GitHub(다이어그램+실행가능데모+테스트), 기술블로그 2~3편(의사결정근거+실패기록), 데모영상 3분. 회사별 커스터마이징 최소화 방법도 명시.
4. ${BASE}/06b_프로젝트스펙.md 파일에 저장(Write). fileWritten에 경로.

절대 규칙: 커버리지 %는 실제로 요건표 20개 항목과 대조해서 계산하세요. 지어내지 마세요.
`, { label: 'spec:project', phase: 'Spec & Track', schema: SPEC_SCHEMA }),

  () => agent(`
당신은 한국 채용시장 조사 프로젝트의 1년 실행 트랙 설계 담당입니다. 이전 맥락 없음.

${PROFILE}
${TOP_PICKS_CONTEXT}

작업 디렉터리: ${BASE}

**절대 규칙: 영어 학습 항목을 단 하나도 포함하지 마세요.** 지원자는 영어를 못하고 학습 계획이 없다고 명시적으로 확정했습니다. 이 트랙에 영어 관련 항목이 있으면 사용자 제약을 정면으로 위반하는 것입니다.

작업:
1. 위 요건빈도표의 "없음"·"부분" 항목 중 프로젝트로 메울 수 없는 것(예: K8s 실습, Docker 심화, 클라우드 자격증/실습, GPU/CUDA 최적화, MLOps 파이프라인 도구)을 1년 12개월에 걸쳐 월별로 배치하세요(monthlyPlan). 논문/연구실적·석사는 1년 내 취득 불가능한 항목이므로 트랙에서 제외하고 그 사유를 명시하세요.
2. 각 항목마다 "현직에서 메울 수 있는가"(예: 현재 업무에 K8s 배포 태스크를 자원해서 맡기) vs "사이드 프로젝트가 필요한가"를 venue 필드로 구분하세요. 현직 활용이 가능하면 우선 그쪽으로 배치하세요(사이드 프로젝트보다 실무 경험이 강력함).
3. codingTestPrep: 03_공고DB.csv의 채용절차 데이터를 참고해(있으면 Bash로 확인) 코딩테스트/기술면접 대비 계획을 명시하세요.
4. recheckPoints: 3개월/6개월/9개월 시점에 무엇을 재확인해야 하는지(시장 재조사 범위 축소판) 명시하세요.
5. coffeeChatQuestions: 포트폴리오 제작 착수 전 타겟 회사 현직자·채용담당 5명과의 커피챗 질문지를 작성하세요.
6. englishFree 필드에 본인이 작성한 monthlyPlan 전체를 다시 훑어보고 영어 관련 항목이 정말 없는지 자체 검토한 결과를 true/false로 기재하세요.
7. ${BASE}/06c_1년실행트랙.md 파일에 저장(Write). fileWritten에 경로.
`, { label: 'track:1year', phase: 'Spec & Track', schema: TRACK_SCHEMA }),
])

log(`스펙 설계 완료: 대표프로젝트 커버리지 ${specResult?.mainProject?.coveragePctOfTop20}%, 1년트랙 영어제외검증=${trackResult?.englishFree}`)

const WRITER_SCHEMA = {
  type: 'object',
  properties: { fileWritten: { type: 'string' } },
  required: ['fileWritten'],
}

const finalWriterResult = await agent(`
당신은 한국 채용시장 조사 프로젝트의 최종 문서 통합 담당입니다. 이전 맥락 없음. 아래 이미 작성된 조각들을 하나의 완결된 문서로 통합하세요(내용을 새로 지어내지 말고 통합·정리만 하세요).

=== ROI 게이트 (06a) ===
${JSON.stringify(gateResult, null, 2)}

=== 프로젝트 스펙 (06b) ===
${JSON.stringify(specResult, null, 2)}

=== 1년 실행 트랙 (06c) ===
${JSON.stringify(trackResult, null, 2)}

작업 디렉터리: ${BASE}
${BASE}/06_포트폴리오스펙.md 파일을 작성하세요(Write) — 06a+06b+06c 내용을 논리적 순서(G-0 게이트 → 대표/보조 프로젝트 → 제출패키지 → 1년 실행트랙 → 재확인시점 → 커피챗 질문지)로 통합한 완결된 문서. 각 섹션 출처(06a/06b/06c)를 각주로 표기하세요.
`, { label: 'write:06final', phase: 'Spec & Track', schema: WRITER_SCHEMA })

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
당신은 독립 검증 에이전트(${name}, round ${round})입니다. 이전 대화 맥락이 없습니다. 기본값은 FAIL — 근거가 실제로 확인된 항목만 PASS로 판정하세요.

${PROFILE}
${TOP_PICKS_CONTEXT}

작업 디렉터리: ${BASE}
검증 대상: ${BASE}/06_포트폴리오스펙.md (참고: ${BASE}/06a_ROI게이트.md, ${BASE}/06b_프로젝트스펙.md, ${BASE}/06c_1년실행트랙.md, ${BASE}/03_공고DB.csv, ${BASE}/05_갭분석_스코어링.md)

공통 필수 확인 4항목:
1. 참조 파일이 실제로 존재하는가
2. 모든 수치·판단에 출처가 명시되어 있는가
3. 표본부족·데이터없음이 은폐되지 않고 명시됐는가
4. 산출 파일 경로/이름이 정확한가 (06_포트폴리오스펙.md)

${focus}

판정 기준:
- FAIL-FIXABLE: 재계산 불일치, 프로필과 안 맞는 설계, 사용자 제약(영어 학습 포함 등) 위반, 근거 없는 커버리지% 등
- FAIL-BLOCKED: 정량적으로 증명되는 구조적 불가. 근거 없으면 FAIL-FIXABLE.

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
당신은 수정 담당 에이전트입니다. 검증 에이전트들이 발견한 결함을 고치세요. 지적된 파일을 Read로 열어 실제 문제를 확인하고 Edit/Write로 수정하세요.

${PROFILE}

작업 디렉터리: ${BASE}
검증 대상: ${BASE}/06_포트폴리오스펙.md

발견된 결함:
${JSON.stringify(allFixable, null, 2)}

수정 후 무엇을 고쳤는지 요약해 반환하세요.
`, { label: `fix:${stageName}:r${round}`, phase: 'Verify Loop' })

    round++
  }
  return { stageName, passedAtRound: null, maxedOut: true, history, finalResults: [] }
}

const verifyOutcome = await runVerifyStage('G', [
  {
    name: 'V-G1', build: (round) => verifyPrompt('V-G1', round, `
V-G1(커버리지 재계산) 고유 확인 항목: 대표 프로젝트의 coveredRequirements가 05_갭분석_스코어링.md 1절의 상위 20개 요건과 실제로 대조했을 때 주장된 coveragePctOfTop20(%)이 맞는지 직접 재계산하세요(covered개수/20*100). G-0 게이트 수치(포트폴리오 언급/필수 비율)가 03_공고DB.csv에서 재계산 가능한지 확인.
`)
  },
  {
    name: 'V-G2', build: (round) => verifyPrompt('V-G2', round, `
V-G2(논리) 고유 확인 항목: G-0 분기 판단이 논리적인가(게이트 수치와 결론이 부합하는가). 1년 실행 트랙이 05의 "없음"/"부분" 요건과 1:1 대응하는가(요건표에 없는 걸 시키지 않는가, 요건표에 있는 중요한 갭을 빠뜨리지 않는가). **영어 학습 항목이 단 하나라도 포함되어 있으면 즉시 FAIL-FIXABLE**(사용자 제약 위반, 최우선 확인 사항). 코딩테스트 대비 포함 여부. 현직 vs 사이드 구분이 실제로 되어 있는가. 3위 접전 카테고리(search_rec/ai_backend/mlops) 반영이 05의 결론과 일치하는가.
`)
  },
])

const summaryText = `## Phase G 검증 총괄

- 최종 상태: ${verifyOutcome.passedAtRound ? `ALL PASS (round ${verifyOutcome.passedAtRound})` : verifyOutcome.stalled ? '3라운드 진전없음 — 미해결 항목 남긴 채 승인' : '15라운드 소진'}
- G-0 게이트 판정: ${gateResult?.gateDecision}
- 라운드별 이력: ${JSON.stringify(verifyOutcome.history)}
`

await agent(`
아래 내용을 ${BASE}/verify/_summary.md 파일 맨 아래에 이어붙여 저장하세요(기존 내용 보존). 그리고 ${BASE}/verify/V-G_final.md 파일을 새로 만들어 라운드별 이력과 최종 findings 전체를 정리해서 저장하세요.

=== _summary.md에 추가할 내용 ===
${summaryText}

=== V-G_final.md 상세 ===
${JSON.stringify(verifyOutcome.finalResults, null, 2)}
`, { label: 'write:verify-summary', phase: 'Verify Loop' })

return {
  gateDecision: gateResult?.gateDecision,
  mainProjectCoverage: specResult?.mainProject?.coveragePctOfTop20,
  englishFree: trackResult?.englishFree,
  verifyOutcome,
}
