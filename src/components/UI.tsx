import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Plus, ChevronDown } from "lucide-react";
export function SectionHeading({
  eyebrow,
  title,
  description,
  link,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  link?: [string, string];
}) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {link && (
        <Link className="text-link" to={link[0]}>
          {link[1]}
          <Plus size={16} />
        </Link>
      )}
    </div>
  );
}
export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro">
      <div className="container">
        <div className="breadcrumb">
          <Link to="/">홈</Link>
          <span>/</span>
          <span>{title}</span>
        </div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
export function Tabs({
  options,
  value,
  onChange,
  label = "분류 선택",
}: {
  options: string[];
  value: string;
  onChange: (s: string) => void;
  label?: string;
}) {
  return (
    <div className="tabs" aria-label={label}>
      {options.map((o) => (
        <button
          type="button"
          key={o}
          onClick={() => onChange(o)}
          aria-pressed={o === value}
          className={o === value ? "active" : ""}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
export const faqs = [
  {
    question: "RO 멤브레인의 교체 및 세정 주기는 어떻게 결정하나요?",
    answer:
      "사용 기간만으로 판단하지 않고 정규화 유량, 차압, 탈염률과 원수 조건의 변화를 함께 검토합니다. 실제 세정·교체 기준은 설치 모듈 제조사 지침과 현장 조건에 따라 정합니다.",
  },
  {
    question: "기존에 타사에서 설치한 RO 설비도 검토할 수 있나요?",
    answer:
      "기존 공정도, 설비 사양과 운전 이력을 바탕으로 점검 및 개선 가능 범위를 검토할 수 있습니다. 상담 시 보유 자료와 현재 문제를 함께 알려주세요.",
  },
  {
    question: "진단을 신청하기 전에 어떤 자료를 준비하면 되나요?",
    answer:
      "원수·생산수 분석 결과, 일일 사용량, 최근 압력·유량 기록, 설치 공간과 설비 사진이 있으면 검토에 도움이 됩니다. 자료가 없는 항목은 미정으로 작성해도 됩니다.",
  },
  {
    question: "웹사이트에 표시된 관제 수치는 실시간 데이터인가요?",
    answer:
      "아닙니다. 현재는 로컬 더미데이터를 사용하는 프론트엔드 MVP입니다. 관제 수치와 사례는 화면 구성을 검토하는 예시이며 실제 설비에 연결되어 있지 않습니다.",
  },
];
export function FAQ() {
  return (
    <section className="section faq-section">
      <div className="container faq-layout">
        <div>
          <span className="eyebrow">FREQUENTLY ASKED QUESTIONS</span>
          <h2>
            궁금하신 점이
            <br />
            있으신가요?
          </h2>
          <p>
            도입부터 운영까지,
            <br />
            자주 묻는 질문을 모았습니다.
          </p>
          <Link className="text-link" to="/support">
            고객지원 살펴보기
            <Plus size={16} />
          </Link>
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <details key={f.question} open={i === 0}>
              <summary>
                {f.question}
                <ChevronDown size={18} />
              </summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export function DemoNotice({ children }: { children?: ReactNode }) {
  return (
    <p className="demo-notice">
      {children ??
        "아래 수치와 구성은 화면 검토를 위한 로컬 예시입니다. 실제 운전 데이터 또는 성능 보증을 의미하지 않습니다."}
    </p>
  );
}
