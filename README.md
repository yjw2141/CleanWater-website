# 크린워터 프론트엔드 MVP

React + TypeScript + Vite 기반의 국문 B2B 기업 홈페이지입니다. 로컬 더미데이터만 사용하며 백엔드, 로그인, 실제 문의 접수 기능이 없습니다.

## 실행

```sh
npm install
npm run dev
```

터미널에 출력된 로컬 주소로 접속합니다.

## 검증 및 빌드

```sh
npm run build
npm run preview
```

빌드 결과는 `dist/`에 생성됩니다. 정적 호스팅 시 모든 페이지 요청을 `/index.html`로 연결하는 SPA fallback이 필요합니다.

## 구성

- `src/App.tsx`: 공통 레이아웃, 라우트, 페이지, 필터, 상담 폼
- `src/data.ts`: 제품 4개, 사례 3개, 자료 3개의 로컬 데이터
- `src/WaterPlant.tsx`: 로컬 SVG 설비 도해
- `src/styles.css`: 반응형 디자인
- `public/downloads/`: 내려받을 수 있는 예시 TXT 자료
- `docs/MVP_PLAN.md`: PRD를 바탕으로 코드 작성 전에 정리한 구현 계획

회사명은 가칭이며 사양과 사례는 모두 검토용 예시입니다. 실제 고객사, 인증, 연락처는 만들어 넣지 않았습니다. 문의 입력은 메모리에서만 관리하며 페이지를 떠나거나 시연을 완료하면 폐기됩니다. 개인정보 저장·전송 API 및 분석 도구는 없습니다.

Google Fonts가 연결되면 Noto Sans KR을 사용하며 연결이 없으면 시스템 폰트를 사용합니다. 설비 도해, 자료, 데이터는 로컬에 포함되어 있습니다. 검토 사이트이므로 robots.txt와 noindex로 검색 노출을 차단합니다.
