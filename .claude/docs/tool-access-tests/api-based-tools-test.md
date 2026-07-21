# market-opportunity-finder 도구 접근성 테스트 결과

테스트 일시: 2026-06-18  
테스트 방법: WebFetch + Bash(curl) 직접 API 호출 (브라우저 MCP 사용 안 함)

---

## 1. GitHub — OSS 건강도 조회

### 시도한 URL/Method
- `GET https://api.github.com/repos/facebook/react` — 레포 기본 정보 (인증 없음)
- `GET https://api.github.com/repos/facebook/react/contributors?per_page=1` — 기여자 수 (페이지네이션 헤더 활용)

### 실제 응답 결과

```
stars:       245,939
pushed_at:   2026-06-17T23:07:24Z  (마지막 커밋/푸시 날짜)
forks_count: 51,066
open_issues: 1,280
```

#### 기여자 수 파악 방법
`per_page=1`로 요청 후 응답 헤더의 `Link` 필드에서 마지막 페이지 번호 추출:

```
link: <...?page=2>; rel="next", <...?page=410>; rel="last"
→ 총 기여자 수 ≈ 410명
```

### 주의사항
- 인증 없이(unauthenticated) 사용 시 레이트리밋: 시간당 60회 요청
- 응답에 리다이렉트가 있으므로 `curl -L` 옵션(또는 WebFetch, 리다이렉트 자동처리) 필요
- 기여자 총 수는 직접 필드로 제공되지 않음 → 페이지네이션 헤더 마지막 페이지 번호로 추정

### 최종 판정
✅ **브라우저 MCP 불필요** — REST API로 스타, 마지막 커밋, 기여자 수 모두 접근 가능

---

## 2. Docker Hub — OSS Pull Count 조회

### 시도한 URL/Method
- `GET https://hub.docker.com/v2/repositories/library/nginx` — 공식 이미지 통계 (인증 없음)

### 실제 응답 결과

```json
{
  "pull_count": 13088422362,
  "star_count": 21305
}
```

pull_count: 약 **130억 8천만 회**

### 주의사항
- 공식(library) 이미지 경로는 `/v2/repositories/library/<이미지명>`
- 사용자/조직 이미지는 `/v2/repositories/<사용자>/<이미지명>`
- 인증 없이도 공개 이미지 통계 조회 가능

### 최종 판정
✅ **브라우저 MCP 불필요** — v2 REST API로 pull_count 직접 조회 가능

---

## 3. pypistats.org — Python 패키지 다운로드 통계

### 시도한 URL/Method
- `GET https://pypistats.org/api/packages/requests/recent` — 최근 1일/1주/1개월 다운로드
- `GET https://pypistats.org/api/packages/requests/overall` — 일별 전체 다운로드 이력

### 실제 응답 결과

#### /recent 엔드포인트
```json
{
  "data": {
    "last_day":   61,416,347,
    "last_week":  387,862,936,
    "last_month": 1,572,912,234
  },
  "package": "requests",
  "type": "recent_downloads"
}
```

#### /overall 엔드포인트 (참고)
- 데이터 기간: 2025-12-19 ~ 2026-06-17 (168일)
- 최저 일일 다운로드: 약 21.3백만 (주말)
- 최고 일일 다운로드: 약 66.2백만 (평일)

### 주의사항 (중요!)
- **WebFetch로 접근 시 429 Rate Limit** 발생 (첫 번째 시도)
- **curl 직접 접근 시에도 429** 가 간헐적으로 발생
- **5초 이상 대기 후 재시도하면 정상 응답** 반환
- User-Agent 헤더 없이도 curl은 성공하나, 짧은 간격 반복 요청은 차단됨
- API 에티켓 페이지(`/api/#etiquette`) 권장사항 준수 필요

### 최종 판정
⚠️ **부분 가능** — API 자체는 공개 REST API로 접근 가능하나, 레이트리밋으로 인해 간헐적 차단 발생.
재시도 로직(최소 5초 대기 후 1회 재시도)을 구현하면 안정적으로 사용 가능.

---

## 4. npmtrends.com vs npm 공식 API — JS 패키지 다운로드 비교

### 시도한 URL/Method

#### npm 공식 다운로드 API (npmjs.org)
- `GET https://api.npmjs.org/downloads/point/last-month/react`
- `GET https://api.npmjs.org/downloads/point/last-month/vue`

#### npmtrends.com (비교 차트 사이트)
- 직접 테스트하지 않음 — npm 공식 API로 동일 데이터 획득 가능

### 실제 응답 결과

```json
react: {
  "downloads": 568,656,569,
  "package":   "react",
  "start":     "2026-05-18",
  "end":       "2026-06-16"
}

vue: {
  "downloads": 53,874,530,
  "package":   "vue",
  "start":     "2026-05-18",
  "end":       "2026-06-16"
}
```

**비교 결과**: react(5억 6,865만) vs vue(5,387만) → react가 약 10.6배 많음

### 주의사항
- npmtrends.com은 브라우저용 차트 서비스이지만, 동일 데이터는 **npm 공식 API**로 대체 가능
- npm 공식 API는 인증 불필요, 레이트리밋 없음(실용적 수준)
- 여러 패키지 동시 조회: `/downloads/point/last-month/react,vue` (콤마 구분) 가능

### 최종 판정
✅ **브라우저 MCP 불필요** — npmtrends.com 대신 npm 공식 API(`api.npmjs.org`)를 사용하면
브라우저 없이 완전한 다운로드 비교 수치 획득 가능

---

## 종합 요약

| 도구 | 접근 방법 | 판정 | 비고 |
|------|----------|------|------|
| GitHub API | `api.github.com/repos/{owner}/{repo}` | ✅ 브라우저 MCP 불필요 | 비인증 60req/h 제한 |
| Docker Hub API | `hub.docker.com/v2/repositories/{ns}/{image}` | ✅ 브라우저 MCP 불필요 | 공개 이미지 무인증 가능 |
| pypistats.org API | `pypistats.org/api/packages/{pkg}/recent` | ⚠️ 부분 가능 | 레이트리밋 있음, 5초 대기 후 재시도 필요 |
| npm 공식 API | `api.npmjs.org/downloads/point/{period}/{pkg}` | ✅ 브라우저 MCP 불필요 | npmtrends.com 완전 대체 가능 |

### 구현 권장사항
1. GitHub: `curl -L` 또는 리다이렉트 자동 처리 필수
2. pypistats: 요청 실패 시 5~10초 대기 후 1회 재시도 로직 추가
3. npm: npmtrends.com HTML 파싱 대신 `api.npmjs.org` 직접 호출로 대체
4. Docker Hub: `/v2/repositories/library/{이미지명}` 경로 주의 (공식 이미지는 `library/` 네임스페이스)
