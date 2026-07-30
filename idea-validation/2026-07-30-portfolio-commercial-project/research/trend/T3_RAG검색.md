# T3. RAG·검색 트렌드 조사 (2026-07 기준)

> 조사 목적: 한국 개발자(7년차, RAG 실무 2년) 이직 포트폴리오 설계를 위한 "낡은 RAG" 회피 가이드.
> 모든 항목은 WebSearch로 확인. 학습 데이터 컷오프(2026-05) 이후 정보이므로 출처 URL과 조회일을 병기함. 1차 소스(공식 문서/논문)를 우선했으나, 검색 결과 상당수가 2차 블로그/미디엄 글이라 교차 확인이 제한적인 항목은 "미확인/추정"으로 표시.

---

## 1. "기본 RAG"의 현재 위상 — 포트폴리오 변별력 없음

**결론: 청킹→임베딩→벡터검색→프롬프트삽입의 "나이브 RAG"는 2026년 현재 프로토타입 수준으로 취급되며, 포트폴리오 변별력이 없다.**

- "naive RAG is seen as a prototype at best and a liability at worst. RAG isn't dead — naive RAG is dead." — 2026년 다수 블로그가 공통적으로 사용하는 표현.[^1]
- 실패 지점 분석: "RAG 실패의 73%는 검색(retrieval) 단계에서 발생하며 생성 단계가 아니다", "나이브 RAG 파이프라인은 약 40%의 확률로 검색에서 실패한다".[^1]
- 이유: bi-encoder 임베딩의 "lossy" 특성, 청킹이 문맥을 파괴(512토큰 단위 분할이 문단/질문-답 쌍을 끊음), 임베딩 유사도 ≠ 실제 관련성("비밀번호 재설정 방법"과 "비밀번호 재설정 정책"이 벡터상 유사하지만 의도가 다름).[^1][^2]
- 2026년 "프로덕션 RAG"의 기대치: Advanced Chunking, Hybrid Search + RRF, Cross-Encoder Reranking이 최소 기준선으로 언급됨.[^1][^3]

**포트폴리오 함의**: 청킹-임베딩-벡터검색만 있는 프로젝트는 "2023년식"으로 읽힐 가능성이 높음. 최소한 hybrid search + reranker + 평가(RAGAS 등) 구현이 있어야 "실무를 아는" 신호로 작동함(§7, 채용공고 갭 해석 참조).

---

## 2. Agentic RAG — 표준으로 자리잡는 중이나 "만능"은 아님

- 정의: "검색을 여러 도구 중 하나로 취급하고, 반복 호출 가능한 제어 루프(retrieve → reason → decide → retrieve again or stop)"로 구성. 1회성 전처리가 아니라 에이전트가 검색 여부·대상·중단 시점을 스스로 판단.[^4]
- 대표 패턴: "Evaluator Agent"가 검색된 청크의 관련성을 스코어링하고, 70% 미만이면 웹서치나 다른 데이터소스로 전환.[^4]
- Towards Data Science는 이를 "파이프라인에서 제어 루프로(from a pipeline to a control loop)"의 전환이라 표현.[^4]
- 트레이드오프: "멀티스텝 리플렉션 루프는 클래식 RAG 대비 3~10배 토큰을 소비하며, 그 비용 상승은 특정 작업 형태에서만 정당화된다. 어려운 질문에서는 agentic이 이기고, 쉬운 질문에서는 진다."[^4]
- 성능 지표(출처가 2차 미디엄 글이라 신뢰도 보통): "2026년 5월 MLOps Community 벤치마크에서 agentic + knowledge graph 파이프라인이 47개 프로덕션 배포 대비 환각률을 약 62% 감소시켰다".[^4] — **미확인**: 1차 소스(원 벤치마크 리포트) 미확인, 인용 미디엄 글 재인용.

**결론**: agentic RAG(검색을 도구로 쓰는 에이전트)는 2026년 "표준 지향점"으로 자리잡았으나, 모든 케이스에 적용되는 것은 아니고 비용 대비 효과가 있는 케이스(복잡한 멀티홉 질의)에 선택적으로 적용되는 패턴으로 정리됨.

---

## 3. Long Context vs RAG 논쟁 — "하이브리드"로 수렴, RAG 존재 이유는 비용·지연·근거가능성

- 2026년 컨텍스트 윈도우 현황: Claude Sonnet·Gemini 3가 100만 토큰, Gemini 3.1 Ultra가 200만 토큰, Llama 4 Scout는 1000만 토큰을 주장.[^5] (※ 이 부분은 팀 리서치 대상 밖의 타사/자사 모델 스펙 언급이라 별도 검증은 하지 않음, 2차 출처 인용.)
- RAG가 여전히 필요한 이유로 정리된 것:
  1. **비용**: "RAG는 쿼리당 약 $0.00008, long context는 약 $0.10 — 약 1,250배 차이".[^5]
  2. **Lost-in-the-middle**: 관련 정보가 컨텍스트 중간에 있으면 정확도가 30% 이상 하락(스탠퍼드 연구 인용).[^5]
  3. **지연**: "100만 토큰을 매 요청 전송하는 것은 5개 청크를 검색하는 것보다 느리다".[^5]
- **2026년 합의**: "순수 RAG도 순수 long-context도 아닌 하이브리드 — 5만~20만 토큰의 유의미한 범위를 검색한 뒤, 그 안에서 long-context 추론을 수행"하는 방식이 기본값.[^5]
- 감사가능성/최신성 논거는 검색 결과에 명시적 벤치마크 인용은 없었으나 다수 글에서 "출처 추적(citation), 실시간 데이터 반영, 접근 권한 제어(RBAC)가 RAG의 존속 이유"로 반복 언급됨 — **정성적 확인**, 정량 수치는 미확인.

**결론**: "long context가 RAG를 대체한다"는 내러티브는 2026년 기준 폐기되었고, "RAG는 비용/지연 최적화 계층, long context는 그 위에서 정밀 추론을 담당"하는 계층형 아키텍처로 정리됨.

---

## 4. 검색 품질 기법 — 실무 표준으로 굳은 것 / 여전히 논쟁적인 것

| 기법 | 2026-07 상태 | 근거 |
|---|---|---|
| **Hybrid (BM25+Dense) + RRF** | **표준으로 확정.** "모든 RAG 배포의 최소 기준선(minimum viable baseline)"이라 명시. Reciprocal Rank Fusion으로 결합하는 방식이 "논쟁을 거의 종결시킨 프로덕션 패턴"으로 표현됨: BM25+dense → RRF → cross-encoder reranker → LLM.[^3] | [^3] |
| **Cross-encoder Reranker** | **표준으로 확정.** 위 파이프라인의 필수 단계로 취급. Cohere Rerank 4(2025년 12월 출시), Jina Reranker v3(리스트와이즈, 131K 컨텍스트, SOTA BEIR nDCG-10 61.94), Voyage, BGE 등이 프로덕션급으로 경쟁 중.[^6] | [^3][^6] |
| **Contextual Retrieval (Anthropic 기법)** | **여전히 강력한 기법으로 인용됨.** 청크 앞에 문서 전체 맥락 요약 1문장을 붙이는 방식. "contextual embedding만으로 실패 검색 35% 감소, +contextual BM25로 49%, +reranker로 67% 감소". "2024년 기법이지만 2026년 벤치마크 대부분에서 여전히 우세(prompt caching 적용 시 인덱싱 비용 $1.02/백만 토큰)".[^7] | [^7] |
| **ColBERT / Late Interaction** | **틈새 표준 — 성장 중이나 범용은 아님.** RAGatouille/PyLate 툴링으로 HuggingFace 다운로드 수백만 건. PLAID 엔진으로 GPU 2.5~7배, CPU 9~45배 속도 개선, 1.4억 문서에서 수십~수백ms 달성. "실무에서는 좁힌 후보군에 ColBERT류 late-interaction을 적용한 뒤 lexical scorer와 결합하는 실용적 절충"이 일반적. 긴 문서·멀티턴 대화에서 특히 유효. Liquid AI의 LFM2-ColBERT-350M(다국어·교차언어) 등 소형 모델도 출시.[^8] | [^8] |
| **GraphRAG** | **선택적 적용 — 범용 표준은 아님.** Microsoft Research GraphRAG(MIT 라이선스) 이후 확산됐으나, "HotpotQA에서 +4.5% 추론 깊이 향상에 그치고 지연은 2.3배 증가 — 단순 사실 조회에서는 오히려 열세". 인덱스 구축에 대량 LLM 호출이 필요해 "운영 병목"으로 지적됨. 멀티홉 추론이 명확히 필요한 도메인(법률/의료/조사)에서 선택적으로 채택.[^9] | [^9] |
| **RAPTOR(계층적 요약 인덱싱)** | **확립된 패턴으로 편입.** "2026년 표준 RAG 요약 패턴은 stuff, map-reduce, refine, hierarchical(RAPTOR류), GraphRAG community summary의 5개 레이어이며, 대부분의 프로덕션 스택이 이 레이어들을 조합해 사용". 장문서·복잡 문서에서 벡터 검색 단독보다 우수하나 구현 복잡도 증가.[^10] | [^10] |
| **Query 전처리(HyDE, 쿼리 분해, step-back)** | 채용 스킬 가이드에 "필수 역량"으로 명시(§7).[^11] | [^11] |

**요약 서열**: Hybrid+RRF+Reranker는 **당연히 있어야 하는 것(baseline)**, Contextual Retrieval도 **강력 권장**, ColBERT/GraphRAG/RAPTOR는 **도메인에 맞으면 쓰는 고급 옵션**으로 정리하는 것이 2026년 실무 감각에 부합.

---

## 5. 임베딩 모델 — 2026년 7월 현황

### 글로벌 (영어/다국어)
- **영어 MTEB**: Google **Gemini Embedding 001**이 68.32로 1위. Cohere embed-v4(65.2), OpenAI text-3-large(64.6), BGE-M3(63.0)가 뒤를 이음(단, 출처마다 순위 변동 있음 — 블로그 2차 집계라 정확한 스코어는 참고치로만 사용 권장).[^12]
- **다국어(MMTEB)**: Tencent **KaLM-Embedding-Gemma3-12B**가 72.32로 공식 다국어 MMTEB 1위(2026-07 기준). **Qwen3-Embedding-8B**(70.6 MTEB)도 강력한 다국어 성능으로 언급.[^12][^13]
- Jina는 v4에서 네이티브 멀티모달 임베딩 지원, Voyage는 2026년 4월 3.1 업데이트, Cohere는 "최초의 프로덕션급 멀티모달 임베딩" 표방.[^12]
- 주의: "MTEB v2(2026)는 v1과 점수가 직접 비교 불가하며, 리더보드마다 순위가 다르다"는 경고가 반복됨 — 벤치마크 숫자를 그대로 포트폴리오에 인용하기보다 자체 도메인 평가가 권장됨.[^12]

### 한국어
- **Upstage Solar Embedding-1-Large**: 한국어 검색 벤치마크(KoIR)에서 Cohere/OpenAI/E5를 능가한다고 보고됨. 4096차원, 최대 4000토큰, 한국어 도메인 특화(줄임말·신조어·전문용어 처리)가 강점으로 언급.[^14] — 팀리드가 언급한 실측 자료에서도 다른 소스 기준 "top-k=10에서 f1/recall/precision 모두 Upstage 임베딩이 최고 성능"이라는 벤치마크 존재.[^15]
- **KURE (Korea University Retrieval Embedding)**: 고려대 임희석 교수팀이 공개한 한국어 특화 임베딩 모델. 환각 완화·최신정보 반영 목적.[^15] — **미확인**: KURE-v2 및 2026년 최신 벤치마크 수치는 검색으로 확인 못함.
- **Qwen3-Embedding 시리즈**(0.6B/4B/8B, 2025년 6월 출시, Alibaba)가 비영어권(한국어 포함)에서 견고한 성능을 보인다고 보고되나, 한국어 전용 정량 벤치마크는 **미확인**.[^16]
- 2026년 7월 기준, EmbeddingGemma 300M을 파인튜닝한 한국어 특화 임베딩 모델이 개발됐다는 언급 존재 — **출처 신뢰도 낮음(2차 요약), 세부 미확인**.[^13]

**결론**: 한국어 임베딩은 (1) Upstage Solar Embedding(상용, 국내 최적화 1순위 후보), (2) Qwen3-Embedding(오픈소스, 다국어 강세), (3) KURE 등 국내 학계 오픈소스 모델의 3갈래로 정리됨. 포트폴리오에서 "OpenAI text-embedding만 썼다"보다 "한국어 도메인 특화 모델 비교 후 선택했다"는 서술이 변별력을 가짐.

---

## 6. 벡터 DB — pgvector로 수렴하되 스케일별 분기

- **"그냥 Postgres 쓰면 된다"는 명제는 부분적으로 참.** "5천만~1억 벡터 이하 RAG 워크로드에서는 자체 Postgres의 pgvector가 가장 강력한 선택 — 임베딩·문서·메타데이터를 한 DB에서 SQL join으로 다룰 수 있기 때문". "ALTER TABLE 한 줄로 추가 가능, 별도 서비스 배포·모니터링·보안·백업이 불필요"하다는 점이 채택 이유로 명시.[^17][^18]
- **시장 데이터**: "Chroma의 마인드셰어가 전년 대비 15.6%→13.4%로 하락, pgvector가 이 수요를 흡수". "Postgres에 pgvector 추가 시 200만 벡터에서 평균 지연 8ms, Pinecone 대비 비용 45% 절감"이라는 수치 보고(2차 출처, 원자료 미확인).[^18]
- **규모별 분기**:
  - pgvector: ~5천만~1억 벡터까지, 기존 Postgres 인프라 보유 시 기본 선택.[^17]
  - **Qdrant**: "대부분의 프로덕션 RAG 파이프라인에 더 나은 기본값"으로 평가 — 필터링 성능 최강, 단일 바이너리/Docker로 운영 단순, 통합 payload 인덱스로 필터 쿼리 속도 우위.[^17]
  - **Milvus**: 2026년 오픈소스 벡터DB 중 최대 커뮤니티(GitHub 스타 4만 2천+), NVIDIA/Salesforce/eBay/Airbnb/DoorDash 등 1만+ 엔터프라이즈 팀이 프로덕션 사용. 10억 스케일·K8s 네이티브·멀티테넌시가 필요할 때 선택.[^17]
  - **Pinecone**: "Citus 샤딩을 직접 운영하고 싶지 않은 1억+ 벡터 규모 고객"에 여전히 유효하나, 다수 조직이 기본값으로는 pgvector를 선택하는 추세(이미 Postgres를 쓰고 있었기 때문).[^18]
  - **FAISS**: "최대 수준의 검색 제어·성능 튜닝이 필요하고 영속성·메타데이터·백업·배포·관측을 직접 소유할 수 있는 팀"을 위한 하위 레이어 라이브러리로 포지션 — DB라기보다 툴킷 취급.[^18]
  - **Elasticsearch/OpenSearch**: 검색 결과에서 별도 심층 확인은 못했으나(**미확인**), 타 조사(§4 hybrid search 표준)를 볼 때 "기존 검색 인프라에 벡터 필드를 추가"하는 용도로 여전히 실무에 쓰이는 것으로 추정 — 정량 근거 부족.

**결론**: "pgvector면 다 된다"는 아니고 규모/운영조직 규모에 따라 분기하되, **신규 프로젝트 기본값은 pgvector 또는 Qdrant**, **엔터프라이즈/초대규모는 Milvus/Pinecone**이라는 구도로 2026년 정리됨. 채용공고에서 Milvus·Qdrant·Elasticsearch/OpenSearch가 pgvector보다 언급률이 높다는 팀리드 제공 수치(각 4.0%/4.0%/4.8% vs pgvector 2.4%)는 이 흐름과 대체로 부합 — 국내 기업들은 아직 기존 검색/DB 인프라(Milvus, ES/OpenSearch)에 벡터 기능을 얹는 방식이 우세할 가능성.

---

## 7. "채용공고 RAG 47.6% vs 세부기법 1~2%대" 격차의 해석

팀리드 제공 실측(2026-07, 126건 기준): RAG 47.6% / Embedding 12.7% / GraphRAG 2.4% / Reranker 1.6% / Hybrid Search 1.6% / Chunking 1.6% / Milvus 4.0% / Qdrant 4.0% / pgvector 2.4% / ES·OpenSearch 4.8% / Chroma 2.4% / Pinecone 2.4% / FAISS 0.8%.

이 조사에서 확인한 정보를 근거로 한 해석 (팀리드 원자료 자체는 검증 대상 아님, 해석만 제공):

1. **"RAG"는 채용공고에서 요구사항이 아니라 사업 영역/직무 태그로 쓰인다.** JD 작성자(대부분 비-ML 인사/PM)는 "RAG 프로젝트 경험"을 뭉뚱그려 요구하지만, hybrid search·reranker·chunking 전략 같은 세부 기법은 실제로 해당 기법을 아는 실무자만 JD에 구체적으로 적을 수 있는 용어다. 즉 이 격차는 **"RAG를 시켜본 회사"와 "RAG를 프로덕션 품질로 튜닝해본 회사"의 차이**를 반영할 가능성이 높다 — 후자가 훨씬 적다.
2. **세부 기법(rerank/hybrid/chunking 1~2%대)이 2026년 실무 표준(§4)임에도 낮은 언급률인 것은, 한국 채용 시장이 아직 "나이브 RAG를 만들 수 있는 사람"을 찾는 단계에 머물러 있고, "프로덕션급 검색 품질을 튜닝할 수 있는 사람"에 대한 수요를 명시적으로 언어화하지 못하고 있음을 시사**한다. 이는 §1에서 확인한 "글로벌 실무 담론에서는 naive RAG가 이미 폐기됨"과 정면으로 대비된다.
3. **역으로 이것이 포트폴리오 기회다.** JD에 명시되지 않는 스킬(hybrid+rerank+contextual retrieval+평가 파이프라인)을 포트폴리오에서 보여주면, "JD에 쓰여 있지 않지만 실무진이 내심 원하는" 수준을 충족시켜 차별화될 가능성이 크다 — 특히 §7에서 확인한 해외 "RAG 엔지니어 채용 가이드"가 명시하는 핵심 역량(청킹 근거 설명, hybrid+rerank, RAGAS/TruLens 평가, 히트율 드리프트 모니터링)과 일치한다.[^11]
4. GraphRAG(2.4%)가 Reranker/Hybrid(1.6%)보다 언급률이 높은 것은 다소 이례적인데, GraphRAG가 "고급 RAG"의 마케팅적 키워드로 채용공고에 노출되는 반면, 실제로는 §4에서 확인했듯 범용 표준이 아니라 선택적 기법이라는 점에서 **키워드 유행과 실무 필요성의 괴리**를 보여주는 또 다른 사례로 해석 가능.
5. 다만 이 해석은 팀리드의 원자료(334건/126건 필터링 기준)를 직접 검증한 것이 아니라 그 수치를 전제로 한 정성적 추론이므로, 표본 규모(126건)가 크지 않다는 점은 감안 필요 — **미확인 요소로 명시**.

---

## 8. 지금 만들면 낡아 보이는 것 (구체적)

2026년 7월 현재 기준, 포트폴리오에 아래 항목**만** 있으면 "2023년식"으로 읽힐 위험이 높음(§1, §4 근거):

- 고정 크기(예: 512토큰) 청킹 + 단일 임베딩 모델 + 코사인 유사도 top-k만으로 구성된 파이프라인.[^1][^2]
- 벡터 검색 단독(하이브리드 없음), 리랭커 없음 — "검색 실패의 73%가 retrieval 단계"라는 문제의식 없이 생성 단계 프롬프트만 다듬는 접근.[^1]
- 검색 품질에 대한 정량 평가(recall@k, nDCG, MRR, faithfulness) 없이 "그럴듯해 보인다"는 정성 평가로 끝내는 것 — 해외 채용 가이드가 명시적으로 요구하는 RAGAS/TruLens/Phoenix 기반 평가 파이프라인의 부재.[^11]
- OpenAI text-embedding-3만 쓰고 한국어 특화 모델(Upstage Solar Embedding, KURE 등)과 비교하지 않은 것 — 한국 시장 포트폴리오에서는 특히 감점 요인.[^14][^15]
- Pinecone/Chroma를 "그냥 유명해서" 선택하고 왜 그 DB를 골랐는지 규모·운영 트레이드오프 설명이 없는 것 — §6에서 확인한 "규모/운영조직에 따른 선택 기준"을 이해하고 있다는 서술이 없으면 낡아 보임.[^17][^18]
- "에이전트"를 표방하면서 실제로는 검색 1회 후 생성만 하는(제어 루프 없는) 구조를 "agentic RAG"라 칭하는 것 — §2에서 정의한 "retrieve-reason-decide 루프"가 없으면 이름만 agentic인 나이브 RAG로 보일 위험.[^4]

---

## 각주(출처 URL + 조회일: 2026-07-29)

[^1]: All you need to know about RAG (in 2026) — https://aishwaryasrinivasan.substack.com/p/all-you-need-to-know-about-rag-in ; RAG Is Not Dead (dev.to) — https://dev.to/young_gao/rag-is-not-dead-advanced-retrieval-patterns-that-actually-work-in-2026-2gbo
[^2]: RAG Chunking Strategies 2026 — https://www.digitalapplied.com/blog/rag-chunking-strategies-2026-retrieval-quality-playbook ; Best Chunking Strategies for RAG (Firecrawl) — https://www.firecrawl.dev/blog/best-chunking-strategies-rag
[^3]: Hybrid Search for RAG (Denser) — https://denser.ai/blog/hybrid-search-for-rag/ ; Hybrid Search: BM25, Vector & Reranking Reference 2026 — https://www.digitalapplied.com/blog/hybrid-search-bm25-vector-reranking-reference-2026 ; Hybrid RAG: BM25+RRF Guide 2026 — https://aiworkflowlab.dev/article/how-to-build-hybrid-search-rag-bm25-rrf-fusion-cross-encoder-reranking
[^4]: Agentic RAG vs Classic RAG (Towards Data Science) — https://towardsdatascience.com/agentic-rag-vs-classic-rag-from-a-pipeline-to-a-control-loop/ ; Agentic RAG vs Traditional RAG 2026 (Maywise) — https://maywise.in/blog/agentic-rag-vs-traditional-rag-2026/ ; Agentic RAG Patterns 2026 — https://www.digitalapplied.com/blog/agentic-rag-patterns-multi-step-reasoning-guide
[^5]: Long Context vs RAG 1M Token Windows (SitePoint) — https://www.sitepoint.com/long-context-vs-rag-1m-token-windows/ ; Context Rot, RAG, and Long Context (Glasp) — https://glasp.co/articles/context-rot-rag-long-context-hybrid ; RAG vs Long Context: Is Retrieval Really Dead (byteiota) — https://byteiota.com/rag-vs-long-context-2026-retrieval-debate/
[^6]: Cohere Introduces Rerank 4 (HPCwire) — https://www.hpcwire.com/bigdatawire/this-just-in/cohere-introduces-rerank-4/ ; jina-reranker-v3 — https://jina.ai/models/jina-reranker-v3/ ; Best Rerankers for RAG in 2026 (FutureAGI) — https://futureagi.com/blog/best-rerankers-for-rag-2026/
[^7]: Building Production RAG with Anthropic's Contextual Retrieval (Medium) — https://medium.com/@reliabledataengineering/building-production-rag-with-anthropics-contextual-retrieval-complete-python-implementation-f8a436095860 ; Contextual Retrieval Revisited 2026 (Callsphere) — https://callsphere.ai/blog/vw6g-anthropic-contextual-retrieval-2026-revisit
[^8]: ColBERT-Style Late Interaction (Emergent Mind) — https://www.emergentmind.com/topics/colbert-style-late-interaction ; Liquid AI LFM2-ColBERT-350M (MarkTechPost) — https://www.marktechpost.com/2025/10/28/liquid-ai-releases-lfm2-colbert-350m-a-new-small-model-that-brings-late-interaction-retrieval-to-multilingual-and-cross-lingual-rag/ ; LIR Workshop @ ECIR 2026 — https://arxiv.org/html/2511.00444v1
[^9]: RAG Architecture 2026 (FutureAGI) — https://futureagi.com/blog/rag-architecture-llm-2025/ ; RAG in 2025-2026 State of the Art — https://techwithcolonel.com/artifact/rag-state-of-the-art-2026.html
[^10]: RAG Summarization 2026 (FutureAGI) — https://futureagi.com/blog/rag-summarization/ ; Understanding RAPTOR (dev.to) — https://dev.to/praveensk/-understanding-raptor-a-powerful-architecture-for-hierarchical-retrieval-in-rag-systems-5e5n
[^11]: How to Hire RAG Engineers in 2026 (kore1) — https://www.kore1.com/hire-rag-engineers-2026/
[^12]: Embedding Models 2026: Benchmark and Comparison (Ailog) — https://app.ailog.fr/en/blog/news/embedding-models-2026 ; MTEB 2026 State of the Embeddings Benchmark (Ailog) — https://app.ailog.fr/en/blog/news/rag-benchmark-mteb-2026 ; Top embedding models on MTEB (Modal) — https://modal.com/blog/mteb-leaderboard-article
[^13]: 어떤 한국어 임베딩 모델 성능이 가장 좋을까 (velog/autorag) — https://velog.io/@autorag/%EC%96%B4%EB%96%A4-%ED%95%9C%EA%B5%AD%EC%96%B4-%EC%9E%84%EB%B2%A0%EB%94%A9-%EB%AA%A8%EB%8D%B8-%EC%84%B1%EB%8A%A5%EC%9D%B4-%EA%B0%80%EC%9E%A5-%EC%A2%8B%EC%9D%84%EA%B9%8C-%EC%A7%81%EC%A0%91-%EB%B2%A4%EC%B9%98%EB%A7%88%ED%81%AC-%ED%95%B4%EB%B3%B4%EC%9E%90
[^14]: Solar Embedding-1-Large (Upstage 공식 블로그) — https://ko.upstage.ai/feed/tech/solar-embedding-1-large
[^15]: 고려대 KURE 공개 (베리타스알파) — http://www.veritas-a.com/news/articleView.html?idxno=532821 ; 임베딩 모델 선택 가이드 (Data Dynamics) — https://www.data-dynamics.io/ko/blog/embedding-model-guide
[^16]: Qwen3 Embedding: Advancing Text Embedding and Reranking (arXiv) — https://arxiv.org/pdf/2506.05176
[^17]: Top 15 vector databases in 2026 (Medium/Pratik Rupareliya) — https://medium.com/@pratik-rupareliya/top-15-vector-databases-in-2026-a-production-decision-guide-from-100-enterprise-deployments-dd58a04f51a5
[^18]: Best Vector Databases in 2026 (MarkTechPost) — https://www.marktechpost.com/2026/05/10/best-vector-databases-in-2026-pricing-scale-limits-and-architecture-tradeoffs-across-nine-leading-systems/ ; pgvector vs Pinecone 2026 (Encore) — https://encore.dev/articles/pgvector-vs-pinecone

---

## 미확인 항목 요약 (재확인 필요)
- Agentic RAG의 "환각률 62% 감소" 수치의 1차 원자료.
- KURE-v2 및 2026년 최신 한국어 임베딩 벤치마크 상세 점수.
- Qwen3-Embedding의 한국어 전용 정량 벤치마크.
- Elasticsearch/OpenSearch의 2026년 하이브리드 검색 프로덕션 채택 정량 근거(이번 조사에서 직접 검색 못함).
- 팀리드 제공 채용공고 실측치(334건/126건) 자체의 방법론 — 이번 조사는 해석만 제공, 원자료 검증은 범위 밖.
