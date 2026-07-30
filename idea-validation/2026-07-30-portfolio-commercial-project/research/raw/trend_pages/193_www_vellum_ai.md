---
번호: 193
URL: https://www.vellum.ai/blog/when-should-i-use-function-calling-structured-outputs-or-json-mode
도메인: www.vellum.ai
조회일: 2026-07-29
인용문서: T2
아카이브상태: 성공
---

# When should I use function calling, structured outputs or JSON mode?

**저자:** Akash Sharma
**게시일:** September 6, 2024
**읽기 시간:** 3 min
**카테고리:** Guides

## 본문 요약

이 글은 LLM 출력의 신뢰성을 높이기 위한 세 가지 방식을 비교합니다.

**핵심 내용:**

LLM은 토큰을 하나씩 예측하므로 자유로운 형식의 출력에는 적합하지만 "reliable outputs"가 필요한 경우에는 문제가 발생합니다. 예를 들어, JSON 형식을 요청해도 모델이 마크다운 포맷의 백틱을 포함시켜 유효하지 않은 JSON을 생성할 수 있습니다.

**세 가지 방식:**

- **JSON Mode:** 유효한 JSON만 보장하며 스키마 준수는 보장하지 않음
- **Structured Outputs:** 지정된 JSON 스키마 준수를 보장 (권장)
- **Function Calling:** 외부 API 호출이나 다중 에이전트 시스템에 유용

**사용 시나리오:**

Function Calling은 외부 API 요청, 다중 도구 선택, 상호작용이 필요한 경우에 적합하고, response_format은 최종 응답이 필요하고 상호작용이 불필요한 경우에 적합합니다.

**모델 지원 현황:**

OpenAI, Anthropic, Gemini, Mistral이 서로 다른 수준의 지원을 제공합니다.
