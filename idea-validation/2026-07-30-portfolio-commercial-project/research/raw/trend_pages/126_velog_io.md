---
번호: 126
URL: https://velog.io/@autorag/%EC%96%B4%EB%96%A4-%ED%95%9C%EA%B5%AD%EC%96%B4-%EC%9E%84%EB%B2%A0%EB%94%A9-%EB%AA%A8%EB%8D%B8-%EC%84%B1%EB%8A%A5%EC%9D%B4-%EA%B0%80%EC%9E%A5-%EC%A2%8B%EC%9D%84%EA%B9%8C-%EC%A7%81%EC%A0%91-%EB%B2%A4%EC%B9%98%EB%A7%88%ED%81%AC-%ED%95%B4%EB%B3%B4%EC%9E%90
도메인: velog.io
조회일: 2026-07-29
인용문서: T3,T6
아카이브상태: 성공
---

# 한국어 임베딩 모델 벤치마크 포스트 요약

**제목:** 어떤 한국어 임베딩 모델 성능이 가장 좋을까? 직접 벤치마크 해보자.

**작성일:** 2024년 8월 4일

**저자:** AutoRAG

---

## 본문 내용

이 포스트는 RAG AutoML 도구인 AutoRAG를 활용하여 한국어 임베딩 모델들의 성능을 비교 평가하는 과정을 설명합니다.

### 데이터 준비
Allganize에서 제작한 "RAG 벤치마크 데이터"를 기반으로 720개의 chunk와 114개의 질의응답으로 이루어진 데이터셋을 구성했습니다. 네이버 OCR 모델을 사용하여 PDF 문서를 파싱하고, retrieval ground truth를 매핑하는 과정을 거쳤습니다.

### 설정 및 실행
YAML 파일을 통해 10개의 임베딩 모델을 지정하고, Python 코드로 커스텀 모델들을 추가등록했습니다. 테스트된 모델은 OpenAI, Upstage, Cohere, 그리고 여러 오픈소스 모델들입니다.

### 벤치마크 결과
**Upstage Embedding**이 대부분의 지표에서 최고 성능을 보였습니다:

- **Top-k 1:** 0.6579 (모든 지표)
- **Top-k 3:** F1 0.4211, Recall 0.8421
- **Top-k 50:** Recall 1.0 (모든 질문의 정답이 50개 내 포함)

multilingual-e5-large-instruct와 OpenAI embed 3 large도 준수한 성능을 나타냈습니다.

### 결론
저자는 "한국어에 있어서는 꽤나 좋은 임베딩 모델"이라며 Upstage Embedding을 추천했고, AutoRAG의 사용 편의성을 강조했습니다.
