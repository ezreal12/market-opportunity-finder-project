# [프로젝트명]
[프로젝트 한 줄 설명]

## 기술 스택
- [여기에 프로젝트별 기술 스택 작성]

## 명령어
- Dev: `[명령어]`
- Build: `[명령어]`
- Test: `[명령어]`
- Lint: `[명령어]`

---

## IMPORTANT: 규칙 참조 (반드시 준수)

IMPORTANT: 아래 규칙 파일들은 모든 작업에서 반드시 참조해야 합니다.
이 CLAUDE.md는 요약본이며, 상세 규칙은 .claude/rules/에 있습니다.

### 모든 작업 시작 전 (최우선)
- MUST: `.claude/rules/skills-workflow.md` — 스킬 탐색 및 사용 절차
- MUST: `.claude/rules/subagent-rules.md` — 서브에이전트 생성 시 필수 지시

### 코드 작성 시
- MUST: `.claude/rules/code-quality.md` — 코딩 규칙, 디버깅 원칙, 600줄 제한
- MUST: `.claude/rules/core-workflow.md` — TDD, 검증 체크리스트

### 상황별 참조
- 스킬 선택이 어려울 때: `.claude/rules/skills-scenarios.md`
- 웹 검색이 필요할 때: `.claude/rules/web-search.md`
- 보안 관련 작업 시: `.claude/rules/security.md`

### 조건부 (해당 파일 작업 시 자동 로드)
- 프론트엔드: `.claude/rules/frontend.md`
- Python 백엔드: `.claude/rules/backend-python.md`

---

## 실수 축적 시스템 (.learnings/)

이 프로젝트는 에이전트 실수를 축적하여 점진적으로 개선됩니다.

### 기록 시점
- 같은 실수가 2회 이상 반복될 때
- 1시간 이상 걸린 버그를 해결했을 때
- 비직관적 해결책을 발견했을 때

### 기록 위치
- 에러: `.learnings/ERRORS.md` (ERR-YYYYMMDD-XXX)
- 학습: `.learnings/LEARNINGS.md` (LRN-YYYYMMDD-XXX)
- 개선 요청: `.learnings/FEATURE_REQUESTS.md` (FEAT-YYYYMMDD-XXX)
- 작업 이력: `.learnings/done-tasks.md`
- 스킬별 함정: 해당 SKILL.md의 `## Gotchas` 섹션

### 승격 규칙
- `.learnings/`에서 3회 이상 반복 → `.claude/rules/`에 규칙으로 승격
- 프로젝트 전체 영향 → 이 CLAUDE.md에 승격
- 상세 가이드: `.learnings/README.md`

MUST: `.claude/rules/self-improvement.md` — 승격 워크플로우 상세 규칙

---

## 세션 종료 시
1. .learnings/에 에러/학습 기록
2. .learnings/done-tasks.md에 작업 이력 기록
3. 사용한 스킬의 Gotchas 섹션 업데이트
4. (선택) /reflection으로 이 CLAUDE.md 개선점 분석

---

## 한국어 응답
사용자가 한국인임을 고려하여 모든 답변은 한국어로 작성합니다.

## 설명 방식
사용자에게 직접 답변하거나 옵션을 제시할 때:
- 요약 없이 전체 내용을 설명한다
- 초보 개발자도 이해할 수 있는 수준으로 풀어서 설명한다
- 전문 용어를 쓸 경우 괄호 안에 쉬운 말로 부연한다
- 이 규칙은 모든 상황(브레인스토밍, 코드 설명, 옵션 제시 등)에 예외 없이 적용된다

## 목적 일관성 자기검증 (옵션/제안 전 필수)

옵션이나 설계 제안을 하기 **전에** 반드시 스스로 아래 질문에 답해야 한다:

1. **"이 옵션이 우리가 만들고 있는 것의 핵심 목적과 충돌하지 않는가?"**
   - 예: 스킬의 1단계가 "트렌드를 발견하는 것"인데, "사용자가 키워드를 입력한다"는 옵션을 제시하면 → 1단계의 존재 이유가 없어짐 → 이 옵션은 제시하지 않는다

2. **"이 옵션을 선택하면, 이미 확정된 파이프라인/구조가 무의미해지지 않는가?"**
   - 이미 결정된 단계/구조를 역으로 부정하는 옵션은 제시 자체를 금지한다

### 컨텍스트 압축(/compact) 후 복원 원칙

`/compact` 이후 재시작 시, 문서에서 **사실(fact)만 복원하는 것으로 충분하지 않다.**

반드시 아래 두 가지를 모두 복원해야 한다:
- **사실(what)**: 결정된 내용, 도구 목록, 수치 기준 등
- **맥락(why)**: 왜 그 결정이 내려졌는가, 어떤 문제를 해결하기 위해 그 구조를 택했는가

why를 복원하지 않으면, 이미 결정된 내용을 모순적으로 뒤집는 제안을 하게 된다.
복원이 완료된 후에만 다음 질문/제안으로 넘어간다.

## 규칙 우선순위
CLAUDE.md > .claude/rules/ > Skills. 충돌 시 상위 규칙이 우선합니다.
