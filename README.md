# 오늘의 보드게임 (임시 서비스명)

보유 보드게임의 목록에서 사용자의 취향에 따라 보드게임을 추천하는 모바일 우선 SPA입니다.

## 현재 범위

- 확정 UI 요구사항: v0.2 (4개 화면 + 2개 모달)
- React + TypeScript + Vite + Tailwind CSS, Pretendard
- 질문 방문 이력 기반 분기, 이전 답변 복원, 분기 변경 시 이후 기록 삭제
- 같은 탭에서 새로고침해도 응답 이력 유지 (sessionStorage)
- 복수 추천 결과, 본판과 보유 확장판 연결, 공통 상세 정보 UI
- 난이도/카테고리 다중 필터, 이름/난이도 정렬, 초기화
- 실제 보유 게임 데이터와 실제 질문 시나리오는 **미입력**. 두 JSON 파일은 의도적으로 비워 두었습니다.
- BGG API 수집 스크립트는 보유 목록과 API 인증·사용 정책 확인 후 구현합니다. API 키를 브라우저 코드나 Git에 저장하지 않습니다.
- 목록에는 현재 모든 JSON 항목(본판 및 확장판)을 독립 카드로 표시합니다. 본판 상세에서는 연결된 확장판도 표시합니다. 확장판을 목록에서 숨길지 여부는 추후 확정 가능합니다.
- 서비스 제목과 인트로 문구는 임시안입니다. 실제 콘텐츠 확정 후 변경할 수 있습니다.

## 실행 방법

Node.js 22.13 이상 환경에서 프로젝트 루트에서 실행합니다.

```bash
npm ci
npm run dev
```

- `npm run typecheck`: TypeScript 검사
- `npm run test`: 단위 및 컴포넌트 통합 테스트
- `npm run build`: 프로덕션 빌드 (dist/)
- `npm run preview`: 빌드 결과 미리보기
- `npm run check`: 타입 검사, 테스트, 빌드 일괄 수행

## 파일 구조

```
boardgame-recommender/
├── public/images/            # 실제 데이터 준비 후 이미지 추가
├── scripts/                  # 추후 BGG 데이터 수집 스크립트
├── src/
│   ├── assets/
│   ├── components/           # UI 공통 컴포넌트 및 모달
│   ├── data/
│   │   ├── boardGames.json    # 보유 게임 — 현재 빈 배열
│   │   ├── questions.json     # 시나리오 — 현재 빈 구조
│   │   └── index.ts
│   ├── hooks/useQuiz.ts       # 응답 저장/복원
│   ├── lib/                  # 질문 엔진, 게임 필터, 데이터 검증
│   ├── pages/                # Intro, Quiz, Result, GameList
│   ├── styles/index.css       # Tailwind 테마 및 전역 스타일
│   ├── types/                # 데이터 타입
│   ├── App.tsx               # 라우팅 및 화면 연결
│   └── main.tsx
├── tests/                    # 실제 데이터와 분리된 테스트용 가상 값
├── .gitignore
├── index.html
├── netlify.toml
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

## 화면

| ID | 화면 | 경로 |
| --- | --- | --- |
| SCR-01 | 인트로 | / |
| SCR-02 | 질문 | /quiz |
| SCR-03 | 결과 | /result |
| SCR-04 | 전체 게임 목록 | /games |
| MOD-01 | 게임 상세 | 게임 목록에서 카드 클릭 |
| MOD-02 | 카테고리 선택 | 게임 목록에서 카테고리별 보기 클릭 |

데이터가 없는 현재는 인트로의 시작 버튼을 클릭하면 준비 중 화면이 출력되며, 이 화면에서 게임 목록을 확인할 수 있습니다. 결과 페이지 역시 안전한 빈 상태를 출력합니다. 질문/게임 데이터가 연결되면 실제 테스트 흐름이 표시됩니다. 알 수 없는 SPA 경로는 인트로로 이동합니다.

## 데이터 연결

`src/types/boardGame.ts`, `src/types/quiz.ts`에 타입 정의가 있습니다.

- 게임 데이터: 본판/확장판을 동일 배열에 보관, 확장판의 `baseGameIds`로 본판 연결. 난이도 및 인원 정보가 없으면 null 사용.
- 질문 데이터: 시작 질문 ID, 질문 배열, 결과 배열. 각 선택지는 다음 질문 또는 결과의 ID를 참조하며, 결과는 본판 ID 목록으로 연결.
- 필터: 난이도 내부 OR, 카테고리 내부 OR, 두 그룹 간 AND. 5.00은 4점대로 처리. 값이 없는 난이도는 난이도 필터 적용 시 제외됩니다.
- 검증: 누락/중복 ID, 잘못된 확장판 링크, 부적합 난이도/인원, 순환·도달 불가능한 분기, 미등록 결과 게임 확인.

테스트용 데이터는 `tests/fixtures.ts`에만 존재합니다. 배포할 실제 앱에서 절대 사용하지 않습니다.

## GitHub / Netlify

현재 로컬 프로젝트만 생성했습니다. GitHub 저장소가 지정되면 소스와 lockfile을 커밋하고 업로드할 수 있습니다. node_modules, dist, API 인증 정보는 제외합니다.

Netlify 설정 파일에는 빌드 명령 `npm run build`, 배포 폴더 `dist`, Node 22 및 SPA 새로고침 처리를 위한 fallback이 포함되어 있습니다. GitHub 연결 및 실제 Netlify 배포는 아직 진행하지 않았습니다.
