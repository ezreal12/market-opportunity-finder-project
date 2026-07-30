---
번호: 119
URL: https://techwithcolonel.com/artifact/rag-state-of-the-art-2026.html
도메인: techwithcolonel.com
조회일: 2026-07-29
인용문서: T3
아카이브상태: 성공
---

# RAG in 2025-2026: State of the Art

**Published:** April 2026  
**Report Type:** Research Report  
**Last Updated:** April 2026

---

## Full Content Extraction

### Title & Overview
"RAG in 2025-26 _Retrieval-Augmented_ Generation" - From static retrieve-then-generate pipelines to RL-trained agentic search systems representing the definitive state of the art across techniques, architecture, enterprise, and research.

### The Big Shift

RAG has evolved from a 2023 workaround into the dominant enterprise LLM architecture, now being reshaped by reasoning agents. The 2025 defining transformation introduced techniques including Search-R1, OpenAI Deep Research, and LazyGraphRAG, which "have replaced static 'retrieve-then-generate' pipelines with **RL-trained reasoning agents** that decide when, what, and how to retrieve."

**Adoption Trajectory:**
- 31% Production RAG 2023
- 51% Production RAG 2024
- 71% Early adopters (Snowflake)

### Why RAG Persists vs Long-Context

ICML 2025's LaRA benchmark tested 2,326 cases across 11 LLMs, concluding that "**neither RAG nor long-context is a silver bullet**." RAG dominates when corpora exceed 2M tokens, freshness matters, and source attribution is required. Long-context costs "**8-82x more expensive at scale**."

---

## RAG Evolution Timeline

**2020:** Lewis et al. (Facebook AI) introduced Retrieval-Augmented Generation for knowledge-intensive NLP tasks, implementing retriever + seq2seq generator as integrated system.

**2022-23:** LangChain, LlamaIndex, and vector databases democratized embedding-based retrieval. HyDE and Self-RAG introduced query augmentation and self-reflection techniques.

**2024 Q1:** Microsoft Research released GraphRAG (arXiv:2404.16130) with knowledge-graph community summaries. Corrective RAG added retrieval quality scoring and web-search fallback.

**2024 Q3:** ColPali eliminated OCR for document retrieval. Modular RAG paper formalized LEGO-like orchestration. Anthropic's Contextual Retrieval reduced failures by 67%.

**2025:** Search-R1, ReSearch, and DeepResearcher use PPO/GRPO to train LLMs to reason and search jointly. OpenAI Deep Research scores 26.6% on Humanity's Last Exam. LazyGraphRAG cuts GraphRAG cost to 0.1%.

**2026:** Hybrid routing becomes standard. The question shifts from "RAG or not?" to "what mixture of cached context, sparse/dense retrieval, graph traversal, and agentic search does this query class need?"

---

## The 8 Defining Methods

### 1. GraphRAG (Graph-Based)
Extracts entity-relationship knowledge graphs via Leiden community detection, generating hierarchical summaries for global "sensemaking" queries. Achieves "80% accuracy (vs ~50% baseline)." On global queries over million-token corpora, GraphRAG wins 70-80% of head-to-head comparisons. Trade-off: 100-1,000x more LLM calls than vector RAG. GraphRAG-Bench found only +4.5% on HotpotQA at 2.3x higher latency.

### 2. LazyGraphRAG (Graph-Based · Efficient)
Cuts full GraphRAG indexing cost to just 0.1% while achieving 100% win rate (96/96 queries) versus vector RAG, RAPTOR, and LightRAG. Released June 2025 by Microsoft Research. Lazy evaluation defers expensive community summarization until query time.

### 3. Agentic RAG (Agentic)
LLM agents with reflection, planning, and tool-use decide when and how to retrieve, replacing fixed pipelines with dynamic multi-step reasoning. Singh et al. survey and Li et al. document the shift. Agentic iterative RAG beats Iter-RetGen by +8.3 F1 on HotpotQA. Production frameworks include LangGraph, LlamaIndex Agents, Microsoft Semantic Kernel, and Hugging Face smolagents. Deployed at ServiceNow and Workday.

### 4. Self-RAG (Self-Improving)
Trains an LM to emit reflection tokens (Retrieve, IsRel, IsSup, IsUse) to adaptively decide when to retrieve and self-critique outputs. Asai et al. (ICLR 2024, arXiv:2310.11511) found a 13B Self-RAG model dramatically outperforms same-size baselines, with hallucinations dropping from 15-20% to just 2%. Limitation: tied to specific model architecture.

### 5. CRAG (Corrective · Self-Improving)
A lightweight 0.77B T5-Large evaluator classifies retrievals as Correct/Incorrect/Ambiguous, triggering web-search fallback when retrieval fails. Yan et al. (arXiv:2401.15884, ICLR 2024) showed results: +19% PopQA, +14.9% FactScore on Biography, "+36.6% PubHealth, +8.1% ARC-Challenge vs baseline RAG." Unlike Self-RAG, CRAG remains effective when the underlying LLM is swapped.

### 6. HyDE (Query Augmentation)
Generates a hypothetical answer document from the query and embeds that for retrieval, matching fine-tuned retrievers with zero training data. Gao et al. (ACL 2023, arXiv:2212.10496) found HyDE matches fine-tuned dense retrievers on TREC DL19/20, BEIR, and Mr. TyDi without labeled data. Now standard in LangChain, LlamaIndex, Haystack, and Milvus. Trade-off: adds 25-60% latency.

### 7. RAPTOR (Hierarchical Indexing)
Recursively clusters and summarizes documents into a multi-level tree, enabling retrieval at different abstraction levels for complex multi-hop questions. Sarthi et al. (Stanford, ICLR 2024, arXiv:2401.18059) found RAPTOR builds a tree via Gaussian Mixture Model clustering, achieving "+20% QuALITY accuracy (GPT-4)."

### 8. Speculative RAG (Speculative · Efficient)
A small drafter LM generates parallel multi-perspective draft answers from retrieved docs; a larger verifier LM selects the best, cutting latency dramatically. Wang et al. (Google Research, ICLR 2025, arXiv:2407.08223) showed "17-51% latency reduction" with "2-13% accuracy gains across TriviaQA, MuSiQue, PubHealth, and ARC-C."

---

## Architecture Battles

### Battle 1: RAG 2.0 vs Modular RAG

**RAG 2.0 (End-to-End Optimization)**
- Pretrains parser, embedder, retriever, reranker, and generator jointly
- Backpropagates through both retriever and LLM
- ~10x better parameter efficiency (7B ≈ 70B baseline)
- GA 2025 with HSBC, Qualcomm, US DoD deployments
- Drawbacks: requires full retraining when knowledge changes; less flexible component swapping; higher upfront cost

**Modular RAG (LEGO-like Orchestration)**
- Plug-and-play: swap retrievers, rerankers, generators independently
- Compose Self-RAG, CRAG, RAPTOR, Search-R1 as flow patterns
- Adopted by LangChain and LlamaIndex as reference architecture
- Advantages: easier A/B testing and incremental improvement
- Drawbacks: component interfaces can cause error propagation; not jointly optimized; orchestration overhead at scale

### Battle 2: Multimodal Retrieval

**ColPali (ICLR 2025):** Indexes PDF page images directly via PaliGemma-3B vision-language model, "**eliminating OCR, layout detection, and chunking entirely**." Descendant family includes ColQwen2, ColSmol, and Jina-ColBERT-v2.

**Voyage-multimodal-3:** +19.63% retrieval accuracy over next-best multimodal baseline (Nov 2024).

**Cohere Embed v4:** 128K-token context (≈200 pages), interleaved text+image, Matryoshka dimensions (April 2025).

### Battle 3: RAG vs Long-Context

**RAG wins when:**
- Corpus exceeds 2M tokens
- Freshness matters - retrieval over live indexes
- Source attribution/citation required
- Per-token cost dominates (RAG is 8-82x cheaper)
- Structured knowledge bases with precise facts

**Long-Context wins when:**
- Full document coherence needed (code repos, books)
- Queries require dense reading of entire corpus
- Retrieval errors would be catastrophic
- Latency, not cost, is the primary constraint

Limitations: Only Gemini 1.5 sustains accuracy past 1M tokens. Open-source models degrade sharply past 32K. "8-82x more expensive per query at scale."

---

## Breakthrough Research Papers

### ICLR 2024

**Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection** (Asai et al., arXiv:2310.11511)
Reflection tokens (Retrieve, IsRel, IsSup, IsUse) enable adaptive retrieval. 13B model outperforms 70B+ baselines on knowledge-intensive benchmarks.

**RAPTOR: Recursive Abstractive Processing for Tree-Organized Retrieval** (Sarthi et al., Stanford, arXiv:2401.18059)
Multi-level document trees via GMM clustering. "+20 absolute points on GPT-4 QuALITY benchmark."

**Corrective Retrieval Augmented Generation** (Yan et al., arXiv:2401.15884)
Lightweight T5-Large evaluator triggers web-search fallback for poor retrievals. "+36.6% on PubHealth, model-agnostic design."

**Adaptive-RAG: Learning to Adapt Retrieval-Augmented Large Language Models through Question Complexity** (Jeong et al., arXiv:2403.14403, NAACL 2024)
T5-Large complexity classifier routes queries to no-retrieval, single-hop, or multi-hop strategies. "~60% of queries need no expensive retrieval."

### April 2024

**From Local to Global: A Graph RAG Approach to Query-Focused Summarization** (Edge et al., Microsoft Research, arXiv:2404.16130)
Knowledge graph + Leiden community detection + hierarchical summaries. "70-80% win rate on global sensemaking queries."

### ICLR 2025

**ColPali: Efficient Document Retrieval with Vision Language Models** (Faysse et al., arXiv:2407.01449)
PDF page image indexing via PaliGemma-3B. "Eliminates OCR/chunking. State-of-the-art on ViDoRe benchmark."

**Speculative RAG: Enhancing Retrieval Augmented Generation through Drafting** (Wang et al., Google Research, arXiv:2407.08223)
Parallel multi-perspective drafts + verifier selection. "17-51% latency reduction, 2-13% accuracy gains."

### January 2025

**Agentic Retrieval-Augmented Generation: A Survey on Agentic RAG** (Singh et al., arXiv:2501.09136)
Comprehensive survey of agent-controlled retrieval systems with planning, reflection, and multi-agent collaboration patterns.

### March 2025

**Search-R1: Training LLMs to Reason and Leverage Search Engines with Reinforcement Learning** (UIUC + Google, arXiv:2503.09516)
First open-source PPO/GRPO pipeline for RL-trained search-reasoning agents. "+41% on Qwen2.5-7B over RAG baselines across 7 datasets."

### April 2025

**DeepResearcher: Scaling Deep Research via Reinforcement Learning in Real-world Environments** (arXiv:2504.03160)
RL training on the live web - outperforms Search-R1 and R1-Searcher on out-of-distribution datasets. Bridges gap between benchmarks and real retrieval.

### June 2025

**When to use Graphs in RAG: GraphRAG-Bench** (arXiv:2506.05690, accepted ICLR 2026)
Independent benchmark. GraphRAG yields only "+4.5% reasoning depth on HotpotQA at 2.3x higher latency" - underperforms on simple factoid lookups.

---

## Enterprise Adoption

**$37B Enterprise AI Stack**

"**76% of AI use cases are now purchased rather than built** (vs 53% in 2024)" per Menlo Ventures' December 2025 survey of 495 decision-makers. Enterprise AI spending tripled to **$37B in 2025**. Infrastructure consolidated around dominant frameworks and cloud-managed services.

### Framework Adoption

- **LangChain:** 130M+
- **LlamaIndex:** ↑ fast
- **Haystack:** ~18K★
- **Semantic Kernel:** MS
- **smolagents:** HF

### Vector DB Market Growth

- **2025:** $2.55B
- **2028 (est.):** ~$7B
- **2034 (proj.):** $15.1B
- **22.3% CAGR projected**

Leading platforms: Pinecone (~4,000 customers), Weaviate, Qdrant, Milvus, MongoDB Atlas post-Voyage acquisition.

---

## Production Deployments

| Product | Domain | Key Metric | RAG Approach |
|---------|--------|-----------|--------------|
| Glean | Enterprise Search | $200M ARR · 27B+ docs | Knowledge graph + semantic search |
| Harvey | Legal AI | $190M ARR · $11B valuation | Domain-specific legal document RAG |
| Hebbia | Legal / Finance | 92% vs 68% stock RAG | Multi-agent matrix analysis |
| Cursor | Code Assistance | $200M ARR | Merkle-tree repo re-indexing (10 min) |
| Morgan Stanley AI@MS | Financial Advisory | 98% adoption · 100K new clients | 100,000-doc corpus embedding search |
| Perplexity | Research Search | ~30M queries/day · $21B val. | Live web retrieval + citation grounding |
| GitHub Copilot | Code | $300M+ ARR | Standard repo embedding RAG |
| Augment Code | Code (Enterprise) | 70.6% SWE-bench Verified | Semantic dependency graphs |

---

## Risks & Limits

### Critical · Accuracy

**Persistent Hallucinations**
"**3-27% hallucination rate in production RAG systems.**" Stanford found specialized legal AI tools hallucinate 17-34% of the time; general ChatGPT 58-82% on legal queries. ICLR 2025 research indicates models hallucinate even with all relevant information present when it isn't clearly structured.

### Critical · Security

**PoisonedRAG Attack**
USENIX Security 2025: just 5 crafted documents manipulate RAG responses with ">90% success in million-document corpora." Bypasses fundamental assumption that retrieval improves reliability.

**Prompt Injection**
OWASP LLM Top 10's #1 risk (LLM01:2025). "**73% of audited production AI deployments had prompt-injection vulnerabilities; only 34.7% had dedicated defenses.**" RAG corpus constitutes attack surface.

### High · Security

**EchoLeak / CamoLeak**
- Microsoft 365 Copilot EchoLeak (CVE-2025-32711, CVSS 9.3)
- GitHub Copilot CamoLeak (CVE-2025-53773, CVSS 9.6)

Both enable invisible Markdown for RCE through RAG-augmented context.

### High · Reliability

**Evaluation Tool Failures**
"**RAGAS failed on 83.5% of production examples; DeepEval on 58.9%.**" Evaluating RAG in production remains unsolved problem - developers lack reliable signals for system degradation.

### High · Technical

**Chunking Strategy**
Precision-coherence tradeoff: small chunks enable precise retrieval but fragment context; large chunks preserve coherence but reduce specificity. No universal optimal strategy exists.

### Medium · Quality

**Domain Embedding Gap**
General-purpose embedding models underperform domain-specific embeddings by 20-40% in legal and medical contexts. Most teams default to general embeddings due to fine-tuning cost.

### Medium · Architecture

**Multi-Hop Reasoning Failures**
Standard single-pass RAG systematically fails on questions requiring 3+ reasoning hops. GraphRAG and Hebbia's multi-agent approach target this gap, but at significant cost.

### Medium · Operations

**Freshness / Staleness**
Re-indexing at scale remains costly and error-prone. Reportedly behind Pinecone losing Notion as customer. Live-web retrieval bypasses this but introduces new reliability risks.

### Agentic Security Risk

"**Cisco's State of AI Security 2026 found 83% of organizations plan to deploy agentic AI but only 29% feel ready to secure it.**" As RAG evolves toward autonomous retrieval agents, attack surface grows substantially - each tool call is potential injection point.

---

## Attribution & Sources

**Report compiled from:** 80+ papers  
**Sources:** arXiv, Menlo Ventures, ICML, ICLR, USENIX  
**Last Updated:** April 2026
