export const industries = [
  "전체",
  "전자·반도체",
  "제약·바이오",
  "연구·분석",
  "일반 산업",
];
export type Solution = {
  slug: string;
  code: string;
  title: string;
  en: string;
  category: string;
  description: string;
  tags: string[];
  specs: [string, string][];
  features: string[];
};
export const solutions: Solution[] = [
  {
    slug: "pure-water",
    code: "PW",
    title: "순수 제조 시스템",
    en: "Pure Water System",
    category: "순수",
    description:
      "공정의 시작에 필요한 안정적인 수질. 원수 조건과 사용 목적에 맞춰 순수 제조 공정을 구성합니다.",
    tags: ["일반 산업", "제약·바이오"],
    specs: [
      ["예시 공정", "전처리 → RO → 저장·공급"],
      ["예시 처리 용량", "1–20 m³/h"],
      ["수질 기준", "원수 분석 및 사용 목적에 따라 협의"],
      ["구성 방식", "설치 공간에 따른 모듈형 구성"],
    ],
    features: [
      "원수 조건을 고려한 전처리 구성",
      "공정 요구에 따른 역삼투압 공정 설계",
      "운영 편의를 고려한 배관 및 계측 구성",
    ],
  },
  {
    slug: "ultrapure-water",
    code: "UPW",
    title: "초순수 제조 시스템",
    en: "Ultrapure Water System",
    category: "초순수",
    description:
      "미세한 차이가 품질을 만드는 공정에. 이온과 유기물 등 관리 항목에 맞춘 초순수 솔루션을 제안합니다.",
    tags: ["전자·반도체", "연구·분석"],
    specs: [
      ["예시 공정", "RO → EDI → UV → 최종 여과"],
      ["예시 처리 용량", "0.5–10 m³/h"],
      ["수질 기준", "사용 지점 및 공정 요구에 따라 협의"],
      ["검토 항목", "비저항, TOC, 입자 등"],
    ],
    features: [
      "공정별 요구 수질을 반영한 공정 구성",
      "생산부터 사용 지점까지 공급 계통 검토",
      "주요 수질 항목의 모니터링 구성",
    ],
  },
  {
    slug: "water-reuse",
    code: "RE",
    title: "용수 재이용 시스템",
    en: "Water Reuse System",
    category: "재이용",
    description:
      "한 번 사용한 물에 새로운 가치를. 배출수 특성과 재사용 목적을 바탕으로 용수 회수 공정을 검토합니다.",
    tags: ["일반 산업", "전자·반도체"],
    specs: [
      ["예시 공정", "집수 → 전처리 → 막 분리 → 재사용"],
      ["예시 처리 용량", "5–50 m³/h"],
      ["회수율", "원수 특성에 따라 개별 검토"],
      ["검토 항목", "오염 성분, 재사용 수질, 운전 조건"],
    ],
    features: [
      "배출수 분석을 기반으로 공정 적합성 검토",
      "재사용 목적에 따른 처리 단계 구성",
      "기존 용수 계통과의 연계 검토",
    ],
  },
  {
    slug: "maintenance",
    code: "O&M",
    title: "운영·유지관리",
    en: "Operation & Maintenance",
    category: "유지관리",
    description:
      "설비의 성능이 일상의 안정으로 이어지도록. 수질과 운전 상태를 살펴 필요한 관리 방안을 제안합니다.",
    tags: ["전자·반도체", "제약·바이오", "연구·분석", "일반 산업"],
    specs: [
      ["제공 범위 예시", "정기 점검, 소모품 교체, 개선 검토"],
      ["점검 주기", "설비 상태와 계약 범위에 따라 협의"],
      ["대상 설비", "기존 순수·초순수 제조 및 공급 설비"],
      ["결과물 예시", "점검 기록 및 개선 제안"],
    ],
    features: [
      "설비 상태와 주요 운전 값 점검",
      "필터·수지·멤브레인 관리 계획",
      "노후 설비 개선 및 공정 최적화 검토",
    ],
  },
];
export const cases = [
  {
    slug: "electronics",
    industry: "전자·반도체",
    title: "정밀 세정 공정을 위한 초순수 공급",
    description:
      "세정 공정의 요구 수질을 기준으로 제조·저장·공급 흐름을 검토한 구성 예시입니다.",
    solution: "ultrapure-water",
    challenge:
      "사용 지점까지 일관된 수질을 관리할 수 있는 공급 계통이 필요합니다.",
    approach:
      "RO·EDI 기반 제조 공정과 순환 공급, 사용 지점의 수질 확인 항목을 함께 구성합니다.",
    result:
      "설비 구성과 계측 위치를 확인하는 예시입니다. 실제 납품 실적 및 성능 검증 결과가 아닙니다.",
    tone: "blue",
  },
  {
    slug: "bio",
    industry: "제약·바이오",
    title: "생산 공정에 맞춘 순수 제조 공정",
    description:
      "공정별 사용량과 설치 공간을 고려한 모듈형 순수 제조 설비의 구성 예시입니다.",
    solution: "pure-water",
    challenge:
      "공정별 사용 시간과 사용량이 달라 필요한 용량을 검토해야 합니다.",
    approach:
      "예상 수요와 원수 조건을 검토하고 전처리·RO·저장 계통의 구성안을 준비합니다.",
    result:
      "수요 검토를 설명하는 예시이며 의약품 제조 적합성이나 인증을 의미하지 않습니다.",
    tone: "green",
  },
  {
    slug: "research",
    industry: "연구·분석",
    title: "분석 환경을 고려한 초순수 시스템",
    description:
      "실험·분석 장비의 요구사항과 사용 패턴을 반영한 공급 방식의 검토 예시입니다.",
    solution: "ultrapure-water",
    challenge:
      "장비별로 다른 수질 기준과 소량·간헐적 사용 패턴을 고려해야 합니다.",
    approach:
      "장비 요구사항을 기준으로 최종 여과와 사용 지점별 공급 방식을 검토합니다.",
    result:
      "분석 환경에 대한 제안 예시이며 특정 장비와의 호환성을 보증하지 않습니다.",
    tone: "purple",
  },
];
export const resources = [
  {
    id: "company",
    type: "회사 소개",
    title: "크린워터 회사소개서",
    description: "사업 영역과 솔루션 구성을 살펴보는 검토용 소개 자료입니다.",
    file: "cleanwater-introduction.txt",
  },
  {
    id: "solutions",
    type: "기술 자료",
    title: "순수·초순수 솔루션 가이드",
    description: "예시 공정과 상담 전 확인 항목을 정리했습니다.",
    file: "solution-guide.txt",
  },
  {
    id: "checklist",
    type: "도입 가이드",
    title: "설비 도입 사전 체크리스트",
    description: "원수 조건, 요구 수질, 사용량을 정리하는 체크리스트입니다.",
    file: "planning-checklist.txt",
  },
];
