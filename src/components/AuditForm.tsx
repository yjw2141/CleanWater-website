import { useRef, useState, useEffect, type FormEvent } from "react";
import {
  Check,
  CheckCircle2,
  Phone,
  ClipboardCheck,
  ShieldCheck,
} from "lucide-react";
import { BRAND_ASSETS } from "../data/roData";
type Values = {
  company: string;
  name: string;
  phone: string;
  email: string;
  system: string;
  details: string;
  consent: boolean;
};
const blank: Values = {
  company: "",
  name: "",
  phone: "",
  email: "",
  system: "",
  details: "",
  consent: false,
};
export default function AuditForm() {
  const [values, setValues] = useState<Values>(blank);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const doneRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);
  const update = (key: keyof Values, value: string | boolean) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => {
      const next = { ...e };
      delete next[key];
      return next;
    });
  };
  function submit(e: FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    for (const [key, label] of [
      ["company", "회사명과 사업장 위치"],
      ["name", "담당자명"],
      ["phone", "연락처"],
      ["email", "이메일"],
      ["system", "설비 형태"],
    ])
      if (!String(values[key as keyof Values]).trim())
        next[key] = `${label}을 입력해 주세요.`;
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      next.email = "이메일 주소 형식을 확인해 주세요.";
    if (values.phone && !/^[+\d\s()-]{8,20}$/.test(values.phone))
      next.phone = "숫자와 하이픈을 사용해 연락처를 입력해 주세요.";
    if (!values.consent) next.consent = "데모 안내를 확인해 주세요.";
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(`audit-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    setValues(blank);
    setDone(true);
  }
  function field(
    key: "company" | "name" | "phone" | "email",
    label: string,
    placeholder: string,
    type = "text",
  ) {
    return (
      <div className="field">
        <label htmlFor={`audit-${key}`}>
          {label} <span className="required">*</span>
        </label>
        <input
          id={`audit-${key}`}
          value={values[key]}
          onChange={(e) => update(key, e.target.value)}
          type={type}
          placeholder={placeholder}
          maxLength={key === "email" ? 254 : 120}
          autoComplete="off"
          required
          aria-invalid={!!errors[key]}
          aria-describedby={errors[key] ? `audit-${key}-error` : undefined}
        />
        {errors[key] && (
          <span className="field-error" id={`audit-${key}-error`}>
            {errors[key]}
          </span>
        )}
      </div>
    );
  }
  return (
    <section className="section audit-section" id="audit-form">
      <div className="container audit-layout">
        <aside className="audit-copy">
          <span className="eyebrow">LET’S IMPROVE YOUR PROCESS</span>
          <h2>
            우리 설비에 맞는
            <br />
            해답을 찾아보세요.
          </h2>
          <p>
            현재 수질과 운영 환경을 이해하는 것에서
            <br />더 나은 공정이 시작됩니다.
          </p>
          <ul className="check-list">
            {[
              "원수 및 생산수의 수질 조건 확인",
              "RO 설비의 유량·차압 이력 검토",
              "설비 개선과 유지관리 방향 협의",
            ].map((s) => (
              <li key={s}>
                <Check size={17} />
                {s}
              </li>
            ))}
          </ul>
          <div className="audit-phone">
            <Phone size={20} />
            <div>
              <span>엔지니어 직통 상담</span>
              <a href={BRAND_ASSETS.phoneTel}>{BRAND_ASSETS.phoneDisplay}</a>
            </div>
          </div>
          <span className="audit-privacy">
            <ShieldCheck size={14} />
            입력 내용은 저장하거나 전송하지 않습니다.
          </span>
        </aside>
        <div>
          {done ? (
            <div className="success-state" ref={doneRef} tabIndex={-1}>
              <CheckCircle2 size={45} />
              <h3>진단 신청 시연이 완료되었습니다.</h3>
              <p>
                실제 접수되지 않았으며,
                <br />
                입력 정보는 초기화했습니다.
              </p>
              <button
                className="button secondary"
                onClick={() => setDone(false)}
              >
                다시 작성하기
              </button>
            </div>
          ) : (
            <form className="audit-form" noValidate onSubmit={submit}>
              <div className="form-title">
                <h3>
                  <ClipboardCheck size={20} />
                  현장 수질 진단 신청서
                </h3>
                <span>* 필수 입력</span>
              </div>
              <div className="form-demo">
                데모 신청서입니다. 실제 개인정보 대신 예시 정보를 입력해 주세요.
              </div>
              <div className="form-grid">
                {field(
                  "company",
                  "회사명 / 사업장 위치",
                  "예: 샘플테크 화성사업장",
                )}
                {field("name", "담당자 성함 및 직함", "예: 홍길동 공정팀장")}
                {field("phone", "연락처", "010-0000-0000", "tel")}
                {field("email", "회사 이메일", "engineer@example.com", "email")}
                <div className="field full-width">
                  <label htmlFor="audit-system">
                    설비 형태 및 적용 분야 <span className="required">*</span>
                  </label>
                  <select
                    id="audit-system"
                    value={values.system}
                    onChange={(e) => update("system", e.target.value)}
                    required
                    aria-invalid={!!errors.system}
                    aria-describedby={
                      errors.system ? "audit-system-error" : undefined
                    }
                  >
                    <option value="">설비 형태를 선택해 주세요</option>
                    {[
                      "순수 / 초순수 RO",
                      "제약·바이오 정제수",
                      "해수담수화 SWRO",
                      "용수 재이용",
                      "기존 설비 유지관리",
                      "기타 / 검토 중",
                    ].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                  {errors.system && (
                    <span id="audit-system-error" className="field-error">
                      {errors.system}
                    </span>
                  )}
                </div>
                <div className="field full-width">
                  <label htmlFor="audit-details">
                    일일 처리 유량 또는 현재 겪고 계신 문제점{" "}
                    <span className="optional">선택</span>
                  </label>
                  <textarea
                    id="audit-details"
                    rows={4}
                    maxLength={2000}
                    value={values.details}
                    onChange={(e) => update("details", e.target.value)}
                    placeholder="예: 일 500톤 사용 중이며 최근 차압이 상승하고 생산 수량이 줄었습니다."
                  />
                  <span className="char-count">
                    {values.details.length} / 2,000
                  </span>
                </div>
              </div>
              <div className="consent">
                <label>
                  <input
                    id="audit-consent"
                    type="checkbox"
                    checked={values.consent}
                    onChange={(e) => update("consent", e.target.checked)}
                    aria-describedby={
                      errors.consent ? "audit-consent-error" : undefined
                    }
                  />
                  <span>
                    실제 접수·전송되지 않는 데모이며 입력 내용이 저장되지 않음을
                    확인했습니다. <span className="required">*</span>
                  </span>
                </label>
                {errors.consent && (
                  <span className="field-error" id="audit-consent-error">
                    {errors.consent}
                  </span>
                )}
              </div>
              <button className="button submit-button" type="submit">
                수질 진단 신청 시연
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
