> ## ⚠️ §7-6의 채용 시장 수치가 정정됐다 — 결론 방향이 바뀐다
>
> 본문 §7-6은 팀 제공 수치를 인용해 *"Observability(11.9%), Evaluation(7.9%) 언급률이 가장 높음"*, *"RAGAS·Guardrail은 언급률이 낮지만 희소성 때문에 차별화 포인트로 기능"*이라 서술했다. 정정 결과 ([`../_ERRATA.md`](../_ERRATA.md) E-2·E-4):
>
> | 항목 | 인용된 값 | **정정 값** | 해석 변화 |
> |---|---:|---:|---|
> | **Evaluation/평가** | 7.9% | **22.2%** | **희소 항목 아님 → 주류 요건.** "했다"가 아니라 **"어떻게 했나"**로만 변별됨 |
> | Observability | 11.9% | **13.5%** | 실제로는 `모니터링`만 집계. **영문 `observability`는 타겟군 126건 중 0건** → 오히려 **진짜 희소 지점** |
>
> 즉 §7의 차별화 요소 중 **S1(평가)의 근거는 "희소성"이 아니라 "표준 요건인데 대부분 얕게만 한다"로 바뀌고, S3(관측)은 희소성 근거가 강화된다.** RAGAS 0.8%·Guardrail 1.6%는 재검증에서도 일치 — 희소성 주장 유효.
>
> 아래 본문은 근거 추적성을 위해 원문 그대로 보존한다. (2026-07-30 인수 담당)

---

# T4. LLMOps 평가·관측·운영 — 2026년 7월 현재 상태 조사

> 조사일: 2026-07-29. 모든 항목은 WebSearch로 확인한 2026년 자료 기준이며, 확인 불가한 부분은 "미확인"으로 표기.

---

## 1. 평가(Evaluation)

### LLM-as-a-judge 신뢰도와 한계
- 2026년 기준 LLM judge는 평균적으로 인간 평가자와 약 80~85% 일치율을 보이며, 이는 사람-사람 간 일치율보다 높은 수치로 보고됨.[^1] 그러나 이 수치는 벤치마크 평균이며 실패가 고르게 분포하지 않고, 프로덕션 파이프라인 대부분이 이 수치가 나온 조건(temperature=0 등)을 유지하지 않는다는 지적이 있음.[^1]
- **temperature 민감도**: temperature=0에서는 재현율(동일 판정률) 95% 이상이지만 temperature=1로 올리면 70%까지 하락.[^1]
- **편향 문제**: verbosity bias(장문 선호), position bias(제시 순서 편향), self-enhancement bias(judge가 자기 계열 모델 출력을 후하게 평가) 등이 여전히 존재.[^1]
- 2026년 RAND 연구에 따르면 어떤 judge도 모든 벤치마크에서 균일하게 신뢰할 수 없고, 어려운 편향 벤치마크에서는 프론티어 모델도 50% 이상 오류율을 보임.[^1]
- 결론: **LLM-as-a-judge는 2026년에도 "참고 신호"이지 절대 기준이 아님**. 도메인별 캘리브레이션(챗봇용 judge를 RAG/코드리뷰/에이전트 평가에 그대로 쓰면 신뢰도 하락) 필요.[^1]

### 도구 현황 (RAGAS / DeepEval / promptfoo / Braintrust / OpenAI Evals)
- **RAGAS**: RAG 특화 평가의 사실상 표준(faithfulness, context precision/recall 등).[^2]
- **DeepEval**: pytest 통합, 60개 이상 metric(RAG/챗봇/안전성 포함), CI 게이트에 적합.[^2]
- **promptfoo**: CLI 기반, 레드팀·프롬프트 매트릭스 테스트에 강점, 클라우드 의존성 없음.[^2]
- **Braintrust**: 프로덕션 트레이싱 + 라이브 트래픽 평가 + CI/CD 연동, PM-엔지니어 협업 인터페이스 제공. "로컬 테스트를 넘어선 팀"용으로 포지셔닝.[^2]
- **성숙한 팀의 실무 패턴**: 개발 단계 평가(DeepEval/promptfoo) + 프로덕션 모니터링(Arize Phoenix/Braintrust/W&B Weave) 두 축을 병행 — 한 도구가 둘 다 커버하지 못함.[^2]
- **중요 변화 — OpenAI Evals**: 호스팅 플랫폼은 2026-06-03 발표로 **2026-10-31 읽기 전용 전환, 2026-11-30 완전 종료** 예정이며 OpenAI가 공식적으로 promptfoo로의 이관을 권고. 오픈소스 저장소(라이브러리) 자체는 계속 사용 가능.[^3] 포트폴리오에서 "OpenAI Evals 사용"을 언급한다면 이 종료 일정을 인지하고 있어야 함.

### 오프라인 vs 온라인 평가, 골든 데이터셋
- 온라인 평가는 프로덕션 실트래픽을 샘플링해 자동 채점하고 품질 드리프트를 모니터링하는 것, 오프라인 평가는 회귀(regression) 방지용. **2026년 실무 표준은 이 둘을 모두 요구**.[^4]
- 골든 데이터셋 구성의 4대 요소: ① 프로덕션 트래픽 층화 샘플, ② 적대적(adversarial) 케이스 라이브러리, ③ 의도적 엣지 케이스, ④ 이미 발생했던 실패 재현(replay).[^4]
- 실무 파이프라인: 데이터셋 → 메트릭 → judge → CI 게이트 → 프로덕션 관찰 → 실패 트레이스에서 회귀 테스트로 피드백하는 폐루프(closed loop). 프롬프트/모델/검색 설정을 건드리는 PR은 골든셋 기준 eval을 통과해야 머지 가능.[^4]
- 골든셋은 "살아있는" 자산으로 취급 — 새로운 실패 유형, 신규 도메인, 사용자 행동 변화, 컴플라이언스 요구 변화에 맞춰 지속 갱신.[^4]

---

## 2. 관측(Observability)

### 주요 플랫폼
- 2026년 LLMOps 관측 대화를 지배하는 4대 플랫폼: **LangSmith, Arize AI/Phoenix, Langfuse, W&B Weave**.[^5]
- LangSmith: LangChain/LangGraph 전용 최심층 통합(노드 단위 state diff, 에이전트 실행 그래프, 모델+툴콜 분해, 재생 기능).[^5]
- Langfuse: 셀프호스팅 + 데이터 완전 소유권.[^5]
- Arize Phoenix: RAGAS 네이티브 지원을 통한 faithfulness/hallucination/검색 평가에 강점. 오픈소스 무료.[^5]
- **Datadog/New Relic 등 전통 APM**: 지연시간·에러율·리소스 사용률·가동률은 추적하지만 "의미적으로 틀렸다(semantically wrong)"는 개념이 없음 — 이 공백을 LLMOps 관측 도구가 메움. 엔터프라이즈는 Datadog/New Relic에 LLM 모듈을 추가하는 방식으로 보완.[^5]

### OpenTelemetry GenAI semantic conventions (핵심 확인 사항)
- **2026-07-17 기준: GenAI 전용 span/event/metric/attribute 중 어느 것도 Stable로 표시된 것이 없음. 전부 Development(실험) 단계.**[^6][^7]
- 2026-06-12(v1.42.0) 릴리스에서 `gen_ai.*` attribute와 span 전체가 OpenTelemetry 메인 semantic-conventions 저장소에서 **별도의 GenAI 전용 저장소로 이전**됨. 이는 표준화 진행 중임을 보여주지만 동시에 아직 1.0(정식) 릴리스가 없다는 뜻.[^6][^7]
- 안정화(Stable 승격) **공개 타임라인 없음**. 2026 Semantic Conventions Roadmap이 각 sub-SIG로부터 제안을 수집 중이나 확정된 것은 없음.[^7]
- **결론(중요)**: "벤더 종속 없는 표준이 자리잡았는가?"에 대한 답은 **"아직 아니다"**. 방향성(agent/workflow/tool/model span 구조, latency·token 사용량 메트릭)은 잡혔지만 attribute 이름이 major 버전 없이도 바뀔 수 있는 실험 단계. 포트폴리오에서 "OTel GenAI 표준 준수"라고 쓰면 과장이 되며, "OTel GenAI conventions(실험 단계)를 인지하고 벤더 중립적 계측을 설계했다" 정도가 정확한 표현.[^6][^7]

---

## 3. 가드레일·안전

- **NeMo Guardrails**(NVIDIA): Colang DSL 기반 오케스트레이션 프레임워크. input/output/dialog/tool-use 가드레일을 앱과 LLM 사이 중개자로 배치.[^8]
- **Llama Guard**: Meta의 분류기 모델(세이프/언세이프 판정). NeMo는 오케스트레이션, Llama Guard는 분류 — 역할이 다름. Llama Guard 3가 최신.[^8]
- **프롬프트 인젝션 방어**: Meta Prompt Guard 2 같은 전용 분류기로 입력 단계에서 탐지, NeMo가 의심 프롬프트 거부/재작성, output rail이 인젝션 성공 시 결과 차단 — 다층 방어가 2026년 표준 패턴.[^8]
- **에이전트 시대 신규 위협 (핵심)**: "NeMo는 모델이 '말하는 것'은 감시하지만, 에이전트가 실제로 '행하는 것'(어떤 툴을 호출하는지, 어떤 인자를 넘기는지, 파일시스템에서 무엇을 읽어오는지)은 감시 대상이 아니다." — 즉 **툴 콜/생성 코드/브라우저 액션/민감 데이터 접근에 대한 실행 전 모니터링이 별도 레이어로 필요**하다는 것이 2026년 시점의 핵심 인식.[^8]
- 미확인: 툴 오남용에 대한 업계 표준 프레임워크(예: 특정 오픈소스 "action guardrail" 표준)가 정착됐는지는 이번 조사로 확정하지 못함 — 추가 확인 필요.

---

## 4. 비용·지연 최적화

- 세 가지 독립 레버: **캐싱**(반복 컨텍스트의 prefill 비용 절감), **배칭**(GPU 활용률 향상), **라우팅**(evals를 통과하는 가장 싼 모델로 전송).[^9]
- **프롬프트 캐싱**: 캐시 히트 시 비용 최대 90% 절감, 지연시간 30~80% 감소(prefill이 요청 중 가장 느린 부분인 경우가 많음). 모델 변경·품질 저하 없이 구현 가능한 "가장 빠르게 적용 가능한" 최적화로 평가됨.[^9]
- **배치 API**: 지연시간에 관대한 작업에 대해 약 50% 할인 보장.[^9]
- **모델 라우팅**: 저가 기본 모델 → 프론티어 모델로 확신도 기반 전환(RouteLLM류)이 프론티어 품질의 약 95%를 75~85% 비용 절감으로 달성. 2026년 시점 "가장 레버리지가 큰" 비용 최적화로 꼽힘.[^9]
- 세 기법을 모두 적용 시 60~80% 비용 절감 사례 보고(단, 워크로드 특성에 따라 다름).[^9]

---

## 5. MLOps → LLMOps 전환

- **MLflow**: 2026년에도 가장 널리 쓰이는 오픈소스 MLOps 플랫폼(실험 추적, 모델 버저닝, 다중 환경 배포). GenAI 트레이싱 기능(OTel GenAI semconv 지원 포함)으로 확장 중.[^10][^6]
- **Kubeflow**: 여전히 강한 DevOps 역량을 갖춘 팀에게 유효. 파이프라인 재사용성·배포 오류 감소 사례 보고.[^10]
- **핵심 프레이밍**: "LLMOps는 MLOps의 대체가 아니라 동일 기반(버저닝·모니터링·자동화·거버넌스) 위의 특화(specialization)." 대부분의 프로덕션 ML 팀은 **전통 예측 모델용 MLOps + GenAI 기능용 LLMOps 레이어를 동시에 운영**하는 것이 2026년 현실.[^10]
- LLMOps가 추가하는 것: 프롬프트를 소프트웨어처럼 버전관리·테스트·A/B 실험·지속 최적화 대상으로 취급.[^10]
- **수렴 트렌드**: SageMaker/Vertex AI/Databricks 같은 대형 플랫폼이 LLMOps 기능을 흡수 중이며, 반대로 순수 LLMOps 툴(Langfuse, Braintrust 등)은 eval과 프로덕션 트레이싱 쪽으로 더 깊이 파고드는 방식으로 대응.[^10]
- 한국 채용공고 실측(팀 제공, 126건 기준)에서 MLflow 4.8%, Kubeflow 4.0%로 나타난 것은 이 "전통 MLOps 스킬이 여전히 병행 요구된다"는 조사 결과와 정합적.

---

## 6. 에이전트 운영 (long-running agent ops)

- **상태 관리**: LangGraph류가 PostgreSQL/Redis 등 DB에 상태를 영속화하고, 재시도 로직을 기본 제공하며, human-in-the-loop 체크포인트를 1급 개념으로 취급. Checkpoint-restore 모델 — 중요 시점마다 상태를 안정 저장소에 저장, 문제 발생 시 마지막 체크포인트에서 재개.[^11]
- **재시도 관리의 실패 모드**: 에이전트가 재시도 루프에 갇히거나, 아무 산출물 없이 토큰/툴콜 예산을 소진하는 것이 2026년 프로덕션에서 흔한 비용 통제 실패 사례.[^11]
- **비용 규모감**: Gartner 2026-03 분석 기준, 에이전틱 모델은 표준 챗봇 대비 태스크당 5~30배 많은 토큰을 소비. 일부 기업이 "2026년 AI 예산을 이미 소진했다"고 보고할 정도로 비용이 2번째로 흔한 이슈.[^11]
- **실무 사례 수치**: 하루 1만 태스크 기준, 완전 자체 호스팅 LangGraph 스택은 월 $700~2,200, 관리형 API 조합은 월 $2,500~6,000 (출처 1건, 교차검증 안 됨 — 참고용).[^11]
- **핵심 실무 패턴**: 모델 라우팅(간단한 태스크는 소형 모델, 어려운 태스크는 플래그십)으로 비용 5~10배 절감.[^11]

---

## 7. 포트폴리오 관점 — 무엇이 "운영 경험"으로 읽히는가

조사 결과를 종합해 판단한 내용(이 섹션은 위 1~6 조사에 기반한 종합 판단이며 개별 출처 인용 대상 아님):

### "운영 경험 있는 사람"으로 읽히게 하는 요소
1. **골든 데이터셋 + CI 게이트**를 실제로 구축한 증거 — 단순히 "평가했다"가 아니라 "PR마다 회귀 테스트가 자동으로 도는 폐루프를 만들었다"는 서사. (§1)
2. **LLM-as-judge의 한계를 알고 완화책을 썼다는 서술** — temperature=0 고정, 도메인별 judge 캘리브레이션, 사람 검수와의 교차검증 비율 등 구체적 수치. 한계를 모르고 "judge 점수 95%"만 자랑하면 오히려 아마추어처럼 보임. (§1)
3. **OTel GenAI semconv를 "실험 단계임을 인지하고" 채택한 설계** — 벤더 종속을 피하려는 의도적 선택이었다는 서사. 무비판적으로 "표준 준수"라고만 쓰면 최신 동향을 모르는 것으로 읽힐 위험. (§2)
4. **트레이싱 → 실패 케이스 발견 → 골든셋 반영**까지 이어지는 폐루프 사례 하나. 도구 이름 나열보다 이 흐름 하나가 훨씬 설득력 있음. (§1, §2)
5. **에이전트의 툴 콜 단위 감시**(입출력 가드레일과 별개로) — "모델 응답만 필터링한 게 아니라 에이전트가 실행한 액션 자체를 감사·제한했다"는 서술. 이게 2026년 시점 가드레일 논의의 최신 핵심 포인트. (§3)
6. **비용 정량화** — 캐싱/라우팅/배칭 도입 전후 비용·지연 수치(%, $ 단위)를 실제로 측정해 제시. "적용해봤다"가 아니라 "얼마나 줄었는지 측정했다"가 차별점. (§4)
7. **MLOps와 LLMOps 병행 이해** — 전통 실험 추적(MLflow 등)과 LLM 특화 트레이싱을 각각 언제 쓰는지 구분해서 설명할 수 있는 것. (§5)

### 없으면 아마추어로 보이는 요소 (역으로 감점 요인)
1. 평가를 "LLM한테 물어봐서 점수 매겼다" 한 줄로만 설명 — judge 신뢰도 문제를 전혀 언급하지 않음.
2. 관측을 "print/log만 남겼다" 수준 — 구조화된 트레이스(span/attribute) 없이 텍스트 로그만 있는 경우.
3. 가드레일을 "시스템 프롬프트에 하지 말라고 썼다"만 언급 — 입력 인젝션 방어, 툴 실행 감시, 출력 검증 중 아무것도 레이어로 분리하지 않은 경우.
4. 비용 얘기를 아예 하지 않거나 "토큰 아꼈다"처럼 정성적으로만 서술 — 정량 수치 부재.
5. 프로덕션 트래픽에 대한 온라인 평가/드리프트 모니터링 개념 없이 오프라인 테스트만 언급 — 개발 단계 검증과 프로덕션 관찰을 구분하지 못하는 것으로 읽힘.
6. (한국 채용 시장 맥락) 팀이 제공한 실측 데이터상 Observability(11.9%), Evaluation(7.9%) 언급률이 가장 높음 — 이 두 키워드에 대한 구체적 실무 경험이 없으면 채용공고가 실제로 스크리닝하는 항목에서 걸러질 가능성이 높음. RAGAS(0.8%)·Guardrail(1.6%)은 언급률은 낮지만 "차별화 포인트"로 기능할 여지가 있음(희소성 때문에 언급 시 눈에 띔).

---

## 출처

[^1]: LLM-as-a-Judge 신뢰도/한계. [Reliability without Validity (arXiv)](https://arxiv.org/html/2606.19544v1), [LLM-as-Judge Has a Reliability Problem in Production](https://cloudai.pt/llm-as-judge-has-a-reliability-problem-in-production/), [Confident AI — LLM-as-a-Judge Guide](https://www.confident-ai.com/blog/why-llm-as-a-judge-is-the-best-llm-evaluation-method), [Adaline — Why Frontier Models Fail 50%+ Bias Tests](https://www.adaline.ai/blog/llm-as-a-judge-reliability-bias). 조회일: 2026-07-29.

[^2]: 평가 도구 비교. [Braintrust — Best Promptfoo Alternatives 2026](https://www.braintrust.dev/articles/best-promptfoo-alternatives-2026), [Braintrust — DeepEval Alternatives 2026](https://www.braintrust.dev/articles/deepeval-alternatives-2026), [aiml.qa — LLM Evaluation Framework Benchmark 2026](https://aiml.qa/llm-evaluation-framework-benchmark-2026/), [genai.qa — Promptfoo vs DeepEval vs RAGAS](https://genai.qa/blog/promptfoo-vs-deepeval-vs-ragas/). 조회일: 2026-07-29.

[^3]: OpenAI Evals 종료 일정. [Codex Knowledge Base — OpenAI's June 2026 Platform Deprecations](https://codex.danielvaughan.com/2026/06/04/openai-june-2026-platform-deprecations-evals-agent-builder-prompts-codex-cli-migration/), [OpenAI — evals-drive-next-chapter-of-ai](https://openai.com/index/evals-drive-next-chapter-of-ai/). 조회일: 2026-07-29.

[^4]: 골든 데이터셋/오프라인·온라인 평가. [FutureAGI — LLM Eval Golden Set Design 2026](https://futureagi.com/blog/llm-eval-golden-set-design-2026/), [Langfuse — Golden dataset evaluation](https://langfuse.com/resources/engineering/golden-dataset-evaluation), [Galtea — Complete Guide for LLM Evaluations 2026](https://galtea.ai/blog/llm-evaluation-complete-guide). 조회일: 2026-07-29.

[^5]: 관측 플랫폼. [Kanerika — LLMOps Observability: LangSmith vs Arize vs Langfuse vs W&B](https://medium.com/@kanerika/llmops-observability-langsmith-vs-arize-vs-langfuse-vs-w-b-f1baeabd1bbf), [Latitude — Best AI Agent Observability Tools 2026](https://latitude.so/blog/best-ai-agent-observability-tools-2026-comparison), [Confident AI — Top 7 LLM Observability Tools](https://www.confident-ai.com/knowledge-base/compare/top-7-llm-observability-tools). 조회일: 2026-07-29.

[^6]: OTel GenAI semconv 상태(1). [Greptime — How OpenTelemetry Traces LLM Calls](https://greptime.com/blogs/2026-05-09-opentelemetry-genai-semantic-conventions), [MLflow — OpenTelemetry GenAI Semantic Conventions](https://mlflow.org/docs/latest/genai/tracing/opentelemetry/genai-semconv/), [open-telemetry/semantic-conventions Releases](https://github.com/open-telemetry/semantic-conventions/releases). 조회일: 2026-07-29.

[^7]: OTel GenAI semconv 상태(2, 2026-07 시점 상세). [John Hodge — The state of the OpenTelemetry GenAI semantic conventions (July 2026)](https://john-hodge.com/blog/opentelemetry-genai-semantic-conventions/), [open-telemetry/semantic-conventions-genai Issue #35](https://github.com/open-telemetry/semantic-conventions-genai/issues/35). 조회일: 2026-07-29.

[^8]: 가드레일/에이전트 위협. [Slava Dubrov — AI Agent Security in 2026: Guardrails, Permissions, Sandboxes, and MCP Threats](https://slavadubrov.github.io/blog/2026/04/20/ai-agent-security/), [SoluLab — LLM Guardrails with NVIDIA NeMo & Llama Guard](https://www.solulab.com/llm-guardrails/), [Kili Technology — Preventing Adversarial Prompt Injections with LLM Guardrails](https://kili-technology.com/blog/preventing-adversarial-prompt-injections-with-llm-guardrails). 조회일: 2026-07-29.

[^9]: 비용·지연 최적화. [GMI Cloud — Cutting LLM Inference Costs in 2026](https://www.gmicloud.ai/en/blog/llm-inference-cost-optimization-caching-batching-routing), [DevToolLab — Prompt Caching in 2026](https://devtoollab.com/blog/prompt-caching-guide), [Mavik Labs — LLM Cost Optimization in 2026](https://www.maviklabs.com/blog/llm-cost-optimization-2026). 조회일: 2026-07-29.

[^10]: MLOps→LLMOps 전환. [Medium/CodeX — MLOps in 2026: From MLflow to LLMOps](https://medium.com/codex/mlops-in-2026-from-mlflow-to-llmops-the-complete-guide-to-shipping-ai-in-production-0024955b70c4), [TrueFoundry — LLMOps vs MLOps](https://www.truefoundry.com/blog/llmops-vs-mlops), [theneildave — LLMOps vs MLOps: Complete 2026 Guide](https://theneildave.in/blog/llmops-vs-mlops.html). 조회일: 2026-07-29.

[^11]: 에이전트 운영(상태관리/재시도/비용). [Slava Dubrov — Long-Running AI Agent Runtime in 2026](https://slavadubrov.github.io/blog/2026/05/26/ai-agent-runtime/), [Cockroach Labs — The Bill Arrives: How to Manage Agentic AI Costs at Scale](https://www.cockroachlabs.com/blog/agentic-ai-costs-at-scale/), [Indium — 7 State Persistence Strategies for Long-Running AI Agents in 2026](https://www.indium.tech/blog/7-state-persistence-strategies-ai-agents-2026/). 조회일: 2026-07-29.

---

## 미확인 항목 (추가 확인 필요)
- 에이전트 툴 오남용 방지를 위한 업계 표준 프레임워크(예: 특정 오픈소스 "action-level guardrail" 표준)의 정착 여부.
- 하루 1만 태스크 기준 비용 수치($700~2,200 등)는 단일 출처(Slava Dubrov 블로그)로 교차검증되지 않음.
- 국내(한국) 기업의 OTel GenAI semconv 실제 채택률 — 이번 조사는 글로벌 자료 기반이며 한국 특화 데이터는 확인하지 못함.
