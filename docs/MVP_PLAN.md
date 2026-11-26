# 크린워터 프론트엔드 MVP 구현 계획

대화에서 작성한 PRD를 기준으로 한다. 회사명은 폴더명에 따른 가칭이며 실제 기업 자료로 교체해야 한다.

## 1. 페이지

홈 /, 회사 소개 /company, 솔루션 /solutions, 솔루션 상세 /solutions/:slug, 적용 분야·사례 /cases, 사례 상세 /cases/:slug, 자료실 /resources, 상담 /contact, 404.

## 2. 컴포넌트

Layout(Header, Footer, 모바일 메뉴), PageIntro, SectionHeading, SolutionCard, CaseCard, FilterBar, WaterPlant, ContactForm, ScrollToTop.

## 3. 로컬 더미데이터

src/data.ts: 회사 가칭, 솔루션 4종(순수, 초순수, 재이용, 유지관리), 예시 사례 3종(전자·반도체, 제약·바이오, 연구·분석), 자료 3종. 모든 성능과 사례는 검토용 예시이며 실제 납품 실적이나 인증으로 표현하지 않는다. 연락처는 제공되지 않았으므로 만들어내지 않는다.

## 4. 구현 순서

1. React + TypeScript + Vite 프로젝트 구성
2. 반응형 레이아웃과 네이비·아쿠아 디자인 시스템
3. 로컬 데이터와 목록·상세 페이지
4. 분류 필터와 샘플 문서 다운로드
5. 문의 폼 검증과 실제 전송 없는 시연 상태
6. 타입 검사·프로덕션 빌드·가능한 브라우저 검증

## 범위

백엔드, 로그인, 개인정보 저장, 실제 문의 전송, 외부 배포 제외. 입력은 메모리에만 유지하며 상담 페이지를 떠나면 폐기한다. 검색 노출은 noindex로 차단한다. 정적 호스팅은 SPA fallback 설정이 필요하다.
