# market-opportunity-finder-project

시장 기회 발굴·아이디어 검증·커리어 포트폴리오 탐색을 Claude Code 스킬과 규칙으로 수행하고, 그 조사 과정과 결과를 함께 축적하는 저장소입니다.

Last updated: 2026-12-20

## 주요 기능

이 저장소는 실행 가능한 웹 서비스가 아니라, Claude Code가 시장 조사 절차를 따르도록 만든 스킬·규칙·조사 기록의 모음입니다.

| 스킬 | 용도 | 주요 기록 위치 |
|---|---|---|
| `market-opportunity-finder` | 아이디어가 없을 때 오디언스에서 출발해 "제3의 문" 후보를 발굴·검증 | `market-research/YYYY-MM-DD/research-log.md` |
| `idea-market-validator` | 이미 가진 아이디어 1개 이상을 시장성 관점에서 검증·비교 | `idea-validation/YYYY-MM-DD/validation-log.md` |
| `career-portfolio-finder` | 인수인계 문서의 고정 기술 스택과 이직 포트폴리오·수익성 목표에 맞는 기회 탐색 | 조사 산출물 |
| `browser-mcp-access` | 자동화 브라우저의 차단·캡차·로그인 벽·타임아웃 대응 절차 | - |

- `market-opportunity-finder`는 Stage 0~5로 진행하며 솔로-핏·무덤·킬존·차별화·적대적 검증·지불 증거의 6관문으로 A/B/C 판정을 냅니다.
- `idea-market-validator`는 Step 1~8로 진행하며 무덤·킬존·차별화·적대적 검증·지불 증거의 5관문으로 판정하고, 아이디어가 여러 개면 비교표를 만듭니다.
- `career-portfolio-finder`는 `HANDOFF.md` 같은 인수인계 문서가 있어야 시작할 수 있으며, 모든 단계에서 기술 스택 체크리스트와 적대적 검증을 적용합니다.
- `.claude/agents/`, `.claude/commands/`, `.claude/hooks/`, `.claude/state/`에는 시장 조사와 별개로 일반 개발 루프인 Harness v2 자산이 있습니다. 표준 흐름은 `/plan` → `/generate` → `/qa` → `/audit`이며, 현재 `.claude/state/progress.json`은 `current_sprint: null`, `features: []`인 초기 상태입니다.
- `.learnings/`와 `.claude/learnings/`에 에러·학습·작업 이력을 남기고, 반복되는 패턴을 규칙이나 스킬로 승격하는 절차가 있습니다.

## 사용법

### 1. 저장소 받기

핵심 스킬 4개(`market-opportunity-finder`, `idea-market-validator`, `career-portfolio-finder`, `browser-mcp-access`)는 git 서브모듈입니다. 서브모듈을 함께 받아야 실제 스킬 파일이 채워집니다.

```bash
git clone --recurse-submodules https://github.com/ezreal12/market-opportunity-finder-project.git
cd market-opportunity-finder-project
```

이미 일반 clone을 했다면 다음을 실행합니다.

```bash
git submodule update --init
```

### 2. Claude Code에서 요청하기

이 디렉터리에서 Claude Code를 실행하고, 필요한 스킬이 선택되도록 자연어로 요청합니다.

- "요즘 뭐가 뜨는지 모르겠는데, 만들 만한 게 있을까?" → `market-opportunity-finder`
- "이 분야가 기회가 있는지 검증해줘" → `market-opportunity-finder`
- "이 아이디어 어때? 팔릴까?" → `idea-market-validator`
- "이직용 포트폴리오 아이템 찾아줘" → `career-portfolio-finder` (인수인계 문서 필요)

조사 과정은 `market-research/YYYY-MM-DD/` 또는 `idea-validation/YYYY-MM-DD/` 아래 Markdown으로 기록됩니다. 결과 요약만 보지 말고 `research-log.md` 또는 `validation-log.md`를 함께 확인합니다.

### 3. 브라우저 자동화가 필요할 때

`.mcp.json`에 `browsermcp` MCP 서버가 설정되어 있습니다(`npx -y @browsermcp/mcp@latest`). 브라우저 자동화가 필요한 조사에서는 `browser-mcp-access` 스킬의 절차를 따릅니다. 캡차·로그인 벽 등에 막히면 에이전트가 임의로 우회하거나 캡차를 풀지 않고 사용자에게 요청합니다.

## 저장소 구조

```text
market-opportunity-finder-project/
├── .claude/
│   ├── CLAUDE.md
│   ├── rules/always-loaded/ (8개), rules/conditional/ (2개)
│   ├── skills/                  # 스킬 모음. 핵심 4개는 git 서브모듈
│   │   ├── market-opportunity-finder/
│   │   ├── idea-market-validator/
│   │   ├── career-portfolio-finder/
│   │   └── browser-mcp-access/
│   ├── agents/, commands/       # Harness v2 에이전트와 슬래시 커맨드
│   ├── hooks/, state/
│   ├── learnings/
│   ├── docs/
│   ├── settings.json
│   └── init.sh
├── .gitmodules
├── .mcp.json
├── .learnings/                  # 에러·학습·작업 이력
├── market-research/             # 시장 기회 발굴 조사 결과
├── idea-validation/             # 아이디어 검증 및 인수인계 자료
├── previous-sessions/           # 이전 세션 조사 기록
└── docs/plans/                  # 스킬 재설계 계획 문서
```

## 요구사항 및 주의사항

- Claude Code와 git 서브모듈을 사용할 수 있는 git 환경이 필요합니다.
- 브라우저 자동화 조사에는 `.mcp.json`의 `browsermcp` MCP와 브라우저 확장 연결이 필요합니다. 연결되어 있지 않으면 `browser-mcp-access` 절차에 따라 사용자에게 연결을 요청합니다.
- 시장 조사 스킬은 데스크 전용입니다. 인터뷰·설문·DM·콜드메일 등 실제 사람과의 상호작용은 사용하지 않습니다.
- 캡차는 에이전트가 직접 풀지 않습니다. 캡차가 나타나면 작업을 멈추고 사용자에게 요청합니다.
- 실제로 조회한 수치만 기록하고, 측정하지 못한 값은 `미측정`, 구조적 추정치는 `(추정)`으로 표시합니다.
- `career-portfolio-finder`는 인수인계 문서 없이는 시작할 수 없습니다. 이 저장소에는 `idea-validation/2026-07-30-portfolio-commercial-project/HANDOFF.md`가 포함되어 있습니다.
- 루트에는 애플리케이션 실행·빌드용 매니페스트가 없으며, `.claude/CLAUDE.md`의 Dev/Build/Test/Lint 항목은 아직 플레이스홀더입니다.
