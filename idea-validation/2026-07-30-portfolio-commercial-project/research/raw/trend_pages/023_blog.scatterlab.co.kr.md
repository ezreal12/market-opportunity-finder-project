---
번호: 23
URL: https://blog.scatterlab.co.kr/%EC%9B%94-150%EB%A7%8C-%EC%9C%A0%EC%A0%80%EA%B0%80-%EC%82%AC%EC%9A%A9%ED%95%98%EB%8A%94-llm-inference-%EC%9D%B8%ED%94%84%EB%9D%BC-%EC%95%88%EC%A0%95%EC%A0%81%EC%9C%BC%EB%A1%9C-%EC%9A%B4%EC%98%81%ED%95%98%EA%B8%B0-122607
도메인: blog.scatterlab.co.kr
조회일: 2026-07-29
인용문서: T6
아카이브상태: 성공
---

# 월 150만 유저가 사용하는 LLM Inference 인프라 안정적으로 운영하기

**작성일:** Mar 11, 2026
**저자:** 김성환 (ML Engineer)
**카테고리:** ML Engineering

## 본문 요약

스캐터랩은 자체 LLM인 Spotwrite를 활용한 AI 엔터테인먼트 서비스 제타(zeta)를 운영하고 있습니다. 월 150만 사용자를 대상으로 초당 3~4천 RPS에 달하는 LLM 트래픽을 처리합니다.

### 초기 인프라의 문제점

기존에 Neo Cloud와 국내외 클라우드를 혼합 활용하면서 다음과 같은 문제들이 발생했습니다:

- GPU 고사양 제품(A100, H100)의 용량 확보 어려움
- 인프라 안정성 이슈 (온도, GPU 에러)
- 수백 GB 규모 모델 체크포인트의 스토리지 관리 복잡성
- 다중 클라우드 운영으로 인한 페일오버 및 장애 복구의 어려움

### 해결 방안

**1. 다중 리전 클러스터 구성**
- 8개 이상의 Azure 리전에 각각 AKS 클러스터 배포
- Terraform 기반 IaC로 인프라 템플릿화

**2. 멀티클러스터 서비스 디스커버리**
- Istio Multi-cluster를 활용한 서비스 메시 구성
- "다중 주요 모델(Multi-primary)" 아키텍처 채택으로 특정 클러스터 장애 시에도 전체 시스템 독립 운영

**3. 단일 제어 평면**
- Karmada(CNCF Incubation 프로젝트)로 다중 클러스터 관리
- FederatedHPA를 통해 트래픽에 따른 자동 스케일링 실현

**4. 스토리지 솔루션**
- Azure Blob Storage와 azcopy로 빠른 체크포인트 로딩
- ACR의 Geo-replication 기능으로 단일 레지스트리 관리

### 성과

- 전체 서빙 비용 20% 이상 절약
- 운영 리소스 50% 이상 절약

### 향후 계획

검토 중인 기술들:
- Azure Kubernetes Fleet Manager로의 마이그레이션
- Azure Managed Lustre를 활용한 KV Cache 공유
- KAITO 및 Azure ML 활용
