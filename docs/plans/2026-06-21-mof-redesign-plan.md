# market-opportunity-finder 전폭 개편 Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. 각 태스크 시작 전 `using-superpowers`로 관련 스킬 확인(특히 `writing-skills`), 콘텐츠 작성 후 `verification-before-completion`.

**Goal:** market-opportunity-finder 스킬의 출발점을 "트렌드/공급(개발자)"에서 "돈 흐르는 시장 속 *공룡이 비운 좁은 구석(제3의 문)*을 데스크에서 찾는 오디언스 출발"로 전폭 교체하고, 검증을 지불증거(양성)+적대적(음성)으로 재편한다.

**Architecture:** 앞단(Stage 0 출발점)을 교체하고 뒷단(적대적 검증·데이터 진실성·도구 사다리·gotchas·실시간 md)을 유지한다. 판정 두뇌는 "제3의 문 6관문"(솔로핏→무덤→킬존→차별화→적대적→지불증거). 씨앗 데이터(NAICS)는 스킬에 벤더링.

**Tech Stack:** Markdown 스킬 문서(SKILL.md + references/*.md), evals.json, 벤더링 데이터(CSV). 검증은 코드 테스트가 아니라 **evals(트리거+시나리오+실패유형)** 와 서브에이전트 대조.

**기준 자료(이 플랜의 단일 진실원):**
- `docs/plans/2026-06-21-mof-redesign-design.md` (모든 결정/결론)
- `docs/plans/2026-06-21-mof-judgment-methods.md` (판별 4종 구체 실행법)
- `docs/plans/2026-06-21-mof-pipeline-tool-map.md` (단계별 사이트→도구→정보→활용)
- 대상 스킬: `/home/siusiu/new_skill_test/.claude/skills/market-opportunity-finder/`

**전제(미확정 1개 — 실행 전 사용자 확인):** "개발자 도구" 등 분야를 *명시*한 요청은 그 분야를 씨앗으로 허용하되 동일한 제3의 문 검증을 통과시킨다(질문3 B안). 이 플랜은 B안을 가정한다.

**체크포인트 규칙(git 미초기화):** 각 태스크 끝에 git commit 대신 ① 산출물 검증 ② `.learnings/done-tasks.md`에 1줄 기록. (원하면 `git init` 후 태스크별 커밋으로 대체 가능.)

---

## Task 1: NAICS 씨앗 데이터 벤더링

**Files:**
- Create: `.claude/skills/market-opportunity-finder/references/data/naics-2022-6digit.csv`
- Source(이미 검증): `backup-full-2026-06-21-redesign/research-2026-06-21/naics-2022-6digit-1012codes.xlsx` (1,012코드)

**Step 1:** xlsx → csv 변환. 백업의 xlsx를 파싱해 `code,title` 2열 CSV(1,012행)로 저장.
```bash
python3 - <<'PY'
import zipfile, re, csv
z=zipfile.ZipFile('/home/siusiu/new_skill_test/backup-full-2026-06-21-redesign/research-2026-06-21/naics-2022-6digit-1012codes.xlsx')
titles=re.findall(r'<t[^>]*>(.*?)</t>', z.read('xl/sharedStrings.xml').decode('utf-8','ignore'), re.S)
sheet=z.read('xl/worksheets/sheet1.xml').decode('utf-8','ignore')
# 행 단위로 코드(숫자)+제목(공유문자열 인덱스) 페어 추출
rows=re.findall(r'<row[^>]*>(.*?)</row>', sheet, re.S)
out=[]
for r in rows:
    code=re.search(r'<c[^>]*><v>(\d{6})</v></c>', r)
    s=re.search(r'<c[^>]*t="s"[^>]*><v>(\d+)</v></c>', r)
    if code and s: out.append((code.group(1), titles[int(s.group(1))].strip()))
with open('/home/siusiu/new_skill_test/.claude/skills/market-opportunity-finder/references/data/naics-2022-6digit.csv','w',newline='') as f:
    w=csv.writer(f); w.writerow(['code','title']); w.writerows(out)
print('rows:', len(out), out[:2], out[-1])
PY
```
**Step 2 (검증):** `wc -l` 로 1,013줄(헤더+1,012) 확인. 안 맞으면 파싱 로직 점검(코드/제목 셀 순서가 행마다 다를 수 있음 → 행 파싱 방식 유지).
**Step 3:** README 한 줄을 `references/data/`에 남김: 출처 `census.gov/naics/2022NAICS/6-digit_2022_Codes.xlsx`, "HTML은 403이나 정적 xlsx는 200, 5년 주기 갱신, 편향제거 교차검증용".
**Step 4 (체크포인트):** `.learnings/done-tasks.md`에 기록.

---

## Task 2: evals 먼저 갱신 (테스트-퍼스트)

> 스킬판 TDD: 새 실패유형/시나리오를 *먼저* 정의해 SKILL 재작성이 만족시킬 목표로 삼는다.

**Files:** Modify `.claude/skills/market-opportunity-finder/evals/evals.json`

**Step 1:** `failure_taxonomy.modes`에 신규 FT 추가:
- FT-10 "무덤 오판": 인접 돈 신호 0인데 공급 얇음을 기회로 오판 → guard: Stage 무덤판별(인접 돈 탐침 ≥2)
- FT-11 "킬존 정면충돌": 공룡 부재가 일시적인데 안전한 구석으로 오판 → guard: Stage 킬존판별(구조적 vs 일시적 적대 검색)
- FT-12 "공개목록 수렴": 1차 발화 아닌 공개 기회목록에서 후보 도출 → guard: 차별화(출처검사 1차글 ≥2)
- FT-13 "오프라인 영세업 통과": 온라인 워터링홀·셀프서브 없는 대상을 통과 → guard: 솔로핏 게이트
- FT-14 "미래형 지불 맹신": "I'd pay" 같은 미래형을 지불 증거로 인정 → guard: 지불증거(과거형만)

**Step 2:** `scenario_evals`에 추가:
- `scn-third-door-gate`: Stage 4 판정 전 6관문(솔로핏·무덤·킬존·차별화·적대적·지불증거)을 md에 기록했는지.
- `scn-audience-first-seed`: 힌트 없을 때 오디언스(slofile/마켓플레이스/서브레딧)에서 출발하고 NAICS는 교차검증용으로 썼는지.
- `scn-grave-vs-corner`: "공급 얇음"에 대해 인접시장 돈 이중해석을 수행했는지.

**Step 3:** `trigger_evals`는 유지(기존 should_trigger/should_not_trigger 적합). KSIC 관련 한국 트리거는 그대로 두되 기본 비활성.
**Step 4 (검증):** JSON 유효성 `python3 -m json.tool evals/evals.json`.
**Step 5 (체크포인트):** done-tasks 기록.

---

## Task 3: references/audience-sources.md (신규)

**Files:** Create `.claude/skills/market-opportunity-finder/references/audience-sources.md`

**내용(전문은 `2026-06-21-mof-pipeline-tool-map.md` Stage 0 + `research-findings.md` B절에서 옮김):**
- ✅ 검증 소스 표: slofile / Alura / Shopify App Store / Marketplace Pulse / WordPress.org / frontpagemetrics(curl·재확인) / discord.me·top.gg — 각 [도구][정보][구매성향 단서][무료여부].
- 가장 실용 3개: slofile · 마켓플레이스 셀러 묶음 · frontpagemetrics.
- ❌ 죽은/막힌 소스 경고: redditlist(死)·subredditstats(2023동결)·GummySearch(폐업)·disboard(403)·FB그룹(로그인벽)·BuiltWith Trends(차단).
- 함정: 구독자수≠구매력(구매성향 확실=마켓플레이스 셀러), 추정 매출은 "추정" 표기, 차단은 browser-mcp-access 우회.

**검증:** 표의 모든 소스가 pipeline-tool-map과 일치하는지 대조. 체크포인트 기록.

---

## Task 4: references/payment-evidence.md (신규)

**Files:** Create `.claude/skills/market-opportunity-finder/references/payment-evidence.md`

**내용(`judgment-methods.md` 2절 무덤판별 + 지불 신호):**
- 지불 증거 신호 표(과거형 "I pay for X" / 경쟁사 pricing+Wayback / AppSumo(할인감안) / G2·Capterra 유료 리뷰수 / Stripe-verified MRR / 채용공고 / CPC) — 각 도구·신뢰도·함정.
- ★인접시장 이중해석(무덤 판별): 탐침 A(옆동네 유료제품)·B(당사자 자가지출 ≥3건)·C(인접 거래/광고) — ≥2 양성=빈구석, 전부 0=무덤 탈락.
- 절대규칙: 미래형 "I'd pay" 단독 불인정, 추정 매출 "추정" 표기.

**검증:** judgment-methods 2절과 일치. 체크포인트.

---

## Task 5: references/third-door-judgment.md (신규)

**Files:** Create `.claude/skills/market-opportunity-finder/references/third-door-judgment.md`

**내용(`judgment-methods.md` 전체 1·3·4절):**
- 차별화 판별(출처·포화·schlep 3검사 + 통과규칙 + 예시).
- 킬존 판별(1단계 지배력 60%/3배/5배/OSS, 2단계 구조적 vs 일시적 적대 검색).
- 제3의 문 6관문 순서(솔로핏→무덤→킬존→차별화→적대적→지불증거)와 "왜 이 순서"(싸고 치명적 먼저).

**검증:** judgment-methods와 1:1. 체크포인트.

---

## Task 6: references/stage4-dominance.md 개편

**Files:** Modify `.claude/skills/market-opportunity-finder/references/stage4-dominance.md`

**변경:** 기존 C-1/C-2 지배력 평가는 유지하되, 최상단에 **"공룡이 *왜* 내 슬라이스를 안 먹었나 — 킬존(일시적) vs 해자(구조적)"** 판별 섹션 추가(judgment-methods 3절 2단계). 기존 "수익화 패턴"은 "안전한 구석일 때의 진입 방식"으로 연결.

**검증:** third-door-judgment.md와 중복 아닌 상호참조. 체크포인트.

---

## Task 7: references/tools.md 갱신

**Files:** Modify `.claude/skills/market-opportunity-finder/references/tools.md`

**변경:**
- 도구 표에 신규 오디언스 소스 행 추가(slofile·Alura·Shopify App Store·Marketplace Pulse·WordPress.org·frontpagemetrics·discord.me) + 접근 도구·차단현실.
- **census 정적파일 패턴** 추가: "HTML 403이어도 `/naics/2022NAICS/*.xlsx`는 200, curl+UA로 직접" (일반화: 봇차단 사이트도 정적 데이터파일은 직접 URL).
- "브라우저 MCP가 진짜 필요한 3가지(로그인/JS차트·SPA/봇차단)" 명문화.
- frontpagemetrics: WebFetch 금지(도메인 변형)·curl 사용·최신성 재확인 경고.

**검증:** pipeline-tool-map과 도구 일치. 체크포인트.

---

## Task 8: references/gotchas.md 갱신

**Files:** Modify `.claude/skills/market-opportunity-finder/references/gotchas.md`

**추가 함정(한 줄씩):** 무덤 오판(인접 돈 0인데 진입)·킬존 정면충돌(일시적 부재 오판)·공개목록 수렴(1차 발화 아님)·오프라인 영세업 통과(워터링홀·셀프서브 없음)·미래형 지불 맹신·구독자수≠구매력·마켓플레이스 추정매출=추정·죽은 디렉토리(redditlist/subredditstats/GummySearch)·frontpagemetrics 도메인 변형.

**검증:** evals FT-10~14와 대응. 체크포인트.

---

## Task 9: SKILL.md 전면 재작성 (핵심)

**Files:** Modify `.claude/skills/market-opportunity-finder/SKILL.md`

**Step 1 — 상단부:** 목적을 "제3의 문" 한 줄 정의로 교체(design 0절). frontmatter description 갱신(오디언스·데스크전용·제3의문 키워드 포함, 단발성 질의 제외 유지).
**Step 2 — 절대규칙:** 기존 6개 유지 + 추가: "데스크 전용(사람 상호작용 제외, 도구조작 분업은 허용)", "공개 기회목록에서 후보 도출 금지(1차 발화 의무)".
**Step 3 — 파이프라인 교체(design 4절):**
- Stage 0: 오디언스 발굴(`references/audience-sources.md`) + 솔로핏 1차 게이트(워터링홀≥2·셀프서브 가격대·이미 SW결제·2~8주). NAICS는 교차검증용(`references/data/`). 힌트 처리=B안.
- Stage 1: 1차 발화 페인 채굴(Sales Safari 4분면, 공개목록 금지).
- Stage 2: 지불 증거 + 인접시장(`references/payment-evidence.md`).
- Stage 3: 공급/경쟁 + 킬존 판별(`references/stage4-dominance.md`).
- Stage 3.5: 적대적 검증(유지).
- Stage 4: 제3의 문 6관문 판정(`references/third-door-judgment.md`).
- Stage 5: 진입 방향(유지).
**Step 4 — 누락방지 체크리스트:** Stage별 게이트를 6관문 + 솔로핏 + 인접돈 이중해석으로 갱신. 기존 트렌드/CPC 단독 게이트 제거(CPC는 지불증거로 이동).
**Step 5 — Gotchas 포인터:** `references/gotchas.md` 가리키게 유지.
**Step 6 — 600줄 규칙 준수:** 길면 references로 분리(code-quality 600줄).
**Step 7 (검증):** SKILL.md가 가리키는 모든 `references/*.md`가 실제 존재하는지 grep. Stage 0~5가 design 4절과 일치하는지 대조.
**Step 8 (체크포인트):** done-tasks 기록.

---

## Task 10: tools-setup-guide.md 갱신

**Files:** Modify `.claude/skills/market-opportunity-finder/tools-setup-guide.md`

**변경:** 신규 오디언스 소스 접근법(slofile·마켓플레이스·frontpagemetrics) 추가, 죽은 소스 경고, "데스크 전용·인터뷰 없음" 명시. 기존 키워드플래너·Reddit Pro 분업/로그인 안내 유지(지불증거·페인 단계에서 사용).

**검증:** 새 소스가 audience-sources.md와 일치. 체크포인트.

---

## Task 11: 최종 회귀 검증 & 정리

**Files:** 없음(검증 전용) + Modify `.learnings/done-tasks.md`

**Step 1 — 참조 무결성:** `grep -r "references/" SKILL.md` 의 모든 경로가 실존하는지, KSIC가 기본에서 제외(한국 명시 시만)됐는지 확인.
**Step 2 — eval 대조(외부 주체):** 별도 서브에이전트에게 evals.json의 should_trigger/should_not_trigger 16개 + 신규 scenario_evals를 주고 "개편된 SKILL.md가 이를 만족하나"를 대조시킴(메인이 자기 통과 금지 — Stage 0 운영방식 ④ 정신).
**Step 3 — 깔때기 편향 재발 점검:** "힌트 없음" 시 출발점이 오디언스인지, 7개 C 실패 패턴(급성장만 보고 달림)이 6관문에 막히는지 점검.
**Step 4 — 600줄·DRY:** 각 파일 줄 수 확인, 중복 콘텐츠 references로 단일화.
**Step 5 (체크포인트):** `.learnings/done-tasks.md` + `.learnings/LEARNINGS.md`(제3의 문 재정의)에 기록.

---

## 실행 핸드오프

플랜 저장: `docs/plans/2026-06-21-mof-redesign-plan.md`. 두 실행 옵션:
1. **Subagent-Driven(이 세션)** — 태스크별 신규 서브에이전트 + 태스크 간 코드/콘텐츠 리뷰(REQUIRED: `subagent-driven-development`).
2. **Parallel Session(별도)** — 새 세션에서 `executing-plans`로 배치 실행.

> 의존성: Task 1·2 먼저 → 3~8(references, 병렬 가능) → 9(SKILL, references 의존) → 10 → 11(최종).
