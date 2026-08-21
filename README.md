# TYPE MATCH 16

7개의 연애 성향 질문과 사용자의 MBTI를 바탕으로, 16개 MBTI 중 가장 잘 맞는 이상형을 추천하는 심리 테스트입니다.

- 서비스: https://type-match-16.sujeonghan030.chatgpt.site
- 관리자 통계: https://type-match-16.sujeonghan030.chatgpt.site/admin

## 주요 기능

- 16개 MBTI별 맞춤형 이상형 추천
- 7개 질문의 답변 조합을 네 가지 연애 축으로 환산하는 매칭 로직
- 결과별 고유 공유 URL과 소셜 미리보기 이미지
- 익명 결과 및 7개 문항 답변 저장
- 비밀번호로 보호되는 관리자 통계 대시보드
- 모바일과 데스크톱에 대응하는 반응형 UI

## 기술 구성

- React 19, Next.js 16, Vinext, Vite
- Cloudflare Workers 및 D1
- TypeScript, Tailwind CSS 4
- 별도의 전용 애플리케이션 서버 없이 정적 화면과 Worker API로 동작

## 로컬 실행

Node.js 22.13 이상이 필요합니다.

```bash
npm ci
npm run dev
```

프로덕션 빌드와 검증은 다음 명령으로 실행합니다.

```bash
npm test
```

## 환경 설정

배포 환경에는 아래 값을 설정해야 합니다.

- `ADMIN_PASSWORD`: 관리자 페이지 로그인 비밀번호
- `DB`: 테스트 결과를 저장할 Cloudflare D1 바인딩

비밀번호나 `.env` 파일은 저장소에 커밋하지 않습니다. `.openai/hosting.json`에는 공개 가능한 프로젝트 및 바인딩 설정만 포함되어 있습니다.

## 결과 데이터

테스트 완료 시 무작위 결과 ID, 사용자의 MBTI, 추천된 이상형 MBTI, 7개 문항의 선택값, 계산된 연애 성향 축, 생성 시각을 저장합니다. 이름, 이메일, 전화번호 등 개인을 직접 식별하는 정보는 수집하지 않습니다.

## 주요 경로

- `/`: 테스트 시작 및 진행
- `/result/[id]`: 공유 가능한 결과 페이지
- `/admin`: 관리자 로그인 및 익명 통계
- `/api/results`: 결과 생성 API
- `/api/admin/stats`: 관리자 통계 API

## 라이선스

별도의 라이선스가 명시되지 않은 프로젝트입니다. 재사용 전 저장소 소유자에게 문의하세요.
