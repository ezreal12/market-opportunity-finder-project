---
번호: 47
URL: https://docs.dynamo.nvidia.com/dynamo/design-docs/disaggregated-serving
도메인: docs.dynamo.nvidia.com
조회일: 2026-07-29
인용문서: T1
아카이브상태: 성공
---

# Disaggregated Serving

## 작성일/게시일
명시되지 않음

## 저자
명시되지 않음

## 본문 전체

이 페이지는 NVIDIA Dynamo의 LLM 불일치 제공 아키텍처를 설명합니다.

**핵심 내용:**

LLM 요청의 prefill과 decode 단계는 서로 다른 계산 특성을 가지므로, 이들을 분리하면 "hardware allocation, improved scalability, and overall enhanced performance"를 달성할 수 있습니다.

**세 가지 주요 단계:**
1. Prefill 엔진이 prefill 단계를 계산하고 KV 캐시 생성
2. Prefill 엔진이 KV 캐시를 decode 엔진으로 전송
3. Decode 엔진이 decode 단계 계산

**효율적인 KV 전송:**

Dynamo는 "NIXL to transfer KV cache directly from the VRAM of the prefill engine to the VRAM of the decode engine"를 활용하며, 이 전송은 비차단적이어서 다른 요청 처리가 계속됩니다.

**Router 오케스트레이션:**

PrefillRouter가 작업자 선택, prefill 실행, decode 라우팅, KV 전송을 조율합니다. 백엔드별로 SGLang, vLLM, TRTLLM은 서로 다른 전송 메타데이터 형식을 사용합니다.

**런타임 재설정 가능한 xPyD:**

Dynamo는 런타임에 worker를 추가/제거할 수 있으며, router가 discovery service를 통해 새로운 worker를 자동 발견합니다.

---
*비고: WebFetch 도구(소형 모델 처리)를 통해 추출된 내용으로, 원문 그대로의 전체 텍스트가 아닌 상세 요약에 가까울 수 있음.*
