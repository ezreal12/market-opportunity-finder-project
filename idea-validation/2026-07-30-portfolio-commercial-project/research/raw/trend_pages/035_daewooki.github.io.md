---
번호: 35
URL: https://daewooki.github.io/posts/2026-2-vllmtgiollama-2/
도메인: daewooki.github.io
조회일: 2026-07-29
인용문서: T1
아카이브상태: 성공
---

# 2026년 2월 기준 vLLM·TGI·Ollama 배포법

**제목:** 2026년 2월 기준 vLLM·TGI·Ollama 배포법: "로컬 개발 → 프로덕션 서빙"까지 한 번에 정리

**게시일:** 2026년 2월 7일

**저자:** Daewook Kwon

**읽는 시간:** 11분

---

## 본문 내용

### 들어가며

현대 LLM 서빙은 단순히 모델을 실행하는 것 이상을 요구합니다. 동시성, KV 캐시 메모리 효율, 배칭 전략, 관측성이 비용과 사용자 경험(TTFT/P99)에 큰 영향을 미칩니다.

**세 가지 도구의 역할 구분:**

- **Ollama:** 로컬/개발 환경에서 신속한 배포(단순함 우선)
- **vLLM:** 높은 동시성과 처리량이 필요한 프로덕션(성능/스케줄링 우선)
- **TGI(Text Generation Inference):** Hugging Face 생태계 중심, Docker 배포 및 운영 친화적

중요한 변화로 vLLM과 TGI 모두 "OpenAI 호환 API를 제공하여 엔진 교체 시 클라이언트 코드 변경을 최소화"할 수 있습니다.

---

### 핵심 개념

#### 1) 서빙 엔진의 역할: 스케줄링 + KV 캐시 + 배치

LLM 추론 비용의 핵심은 prefill(프롬프트 처리)과 decode(토큰 생성)입니다. 실제 서빙에서는:

- 요청마다 입력/출력 길이 차이로 GPU 낭비나 head-of-line blocking 발생
- KV 캐시 확대로 메모리 단편화 및 낭비 증가

vLLM이 강점을 보이는 이유는 "KV 캐시의 효율적 처리(PagedAttention 계열) + 동적 스케줄링으로 고동시성 환경에서 처리량 증가가 효과적"이기 때문입니다. 벤치마크 보고에 따르면 vLLM이 Ollama 대비 높은 TPS와 낮은 P99를 나타냅니다.

#### 2) OpenAI 호환 API의 실무적 의미

서빙 엔진 변경 시에도 API 형태를 맞추면:

- 애플리케이션 서버/프론트엔드/프레임워크 코드 유지 가능
- "로컬(Ollama) → 스테이징(TGI) → 프로덕션(vLLM)" 단계적 이전 가능
- A/B 테스트를 통한 엔진/모델 교체 가능

#### 3) 로컬 배포 vs 운영 배포 체크리스트

**로컬:** 설치 단순성, 모델 다운로드/캐시, 개발 생산성

**운영:** 멀티 GPU(샤딩/텐서 병렬), 공유 메모리, 메트릭/트레이싱, 롤링 업데이트, 자원 상한

vLLM Docker 문서에서 "강조하는 `--ipc=host` 또는 `--shm-size` 플래그는 PyTorch가 프로세스 간 공유 메모리를 사용하며, 이것이 막히면 성능과 안정성이 영향을 받을 수 있다"는 점입니다.

---

### 실전 코드

#### 1) vLLM: Docker로 OpenAI 서버 띄우기 (GPU)

```bash
export HF_TOKEN="YOUR_TOKEN"

docker run --runtime nvidia --gpus all \
  -v ~/.cache/huggingface:/root/.cache/huggingface \
  --env "HF_TOKEN=$HF_TOKEN" \
  -p 8000:8000 \
  --ipc=host \
  vllm/vllm-openai:latest \
  --model NousResearch/Meta-Llama-3-8B-Instruct
```

클라이언트는 OpenAI Python SDK로 호출:

```python
from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:8000/v1",
    api_key="token-abc123",
)

resp = client.chat.completions.create(
    model="NousResearch/Meta-Llama-3-8B-Instruct",
    messages=[{"role": "user", "content": "vLLM 서빙에서 병목은 보통 어디서 생겨?"}],
    extra_body={"top_k": 40},
)

print(resp.choices[0].message.content)
```

#### 2) TGI: Docker로 빠르게 띄우기 (GPU)

```bash
model="teknium/OpenHermes-2.5-Mistral-7B"
volume="$PWD/data"

docker run --gpus all --shm-size 1g -p 8080:80 -v $volume:/data \
  ghcr.io/huggingface/text-generation-inference:3.3.5 \
  --model-id $model
```

#### 3) Ollama: 서버/프록시 환경 설정

```bash
export HTTPS_PROXY="https://proxy.example.com"
export OLLAMA_HOST="0.0.0.0:11434"

ollama serve
```

---

### 실전 팁

#### 1) 엔진 선택을 워크로드 기준으로

- **동시 사용자 1~수 명 + 로컬 개발:** Ollama(설정 적음)
- **동시 사용자 수십~수백 + 비용 민감:** vLLM(처리량/지연 강세)
- **HF 모델/운영 기능:** TGI(문서/가이드 체계 탄탄)

#### 2) vLLM 컨테이너에서 가장 흔한 함정: 공유 메모리

- **증상:** 멀티 GPU/병렬 추론에서 성능 급락, 프로세스 통신 문제
- **처방:** `--ipc=host` 또는 `--shm-size` 반드시 검토

#### 3) 기본 샘플링 값 확인

vLLM은 모델 저장소의 `generation_config.json`을 적용하여 기본 temperature/top_p가 변경될 수 있습니다. 필요 시 런치 옵션으로 제어하세요.

#### 4) 관측성은 처음부터 고려

"QPS가 올라가면 모델이 느린지, 큐가 긴지, prefill이 막히는지"를 구분해야 합니다. vLLM의 메트릭/트레이싱 옵션과 Prometheus + OTLP(OpenTelemetry) 통합을 초기 배포 파이프라인에 포함시키세요.

---

### 마무리

2026년 2월 시점의 실전 배포 전략:

- **로컬 개발/PoC:** Ollama로 빠른 반복
- **운영 배포:** vLLM(OpenAI 호환 서버 + Docker) 중심, `--ipc=host` 표준화
- **HF 생태계:** TGI로 빠르게 서빙, 필요 시 vLLM 이전

**다음 학습 추천:**

- vLLM: OpenAI 호환 서버 세부 옵션, 멀티 GPU 전략
- TGI: CLI 옵션(샤딩/양자화/배치), Prometheus 모니터링
- 공통: 동시성별 부하 테스트 표준화로 "감"이 아니라 "수치"로 결정

---

**카테고리:** AI, MLOps

**태그:** ai, mlops, trend, 2026-02

**라이센스:** CC BY 4.0

---
*비고: WebFetch 도구(소형 모델 처리)를 통해 추출된 내용으로, 원문 그대로의 전체 텍스트가 아닌 상세 요약에 가까울 수 있음.*
