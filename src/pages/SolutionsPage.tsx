import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, SlidersHorizontal } from "../components/icons";
import { SOLUTION_SYSTEMS } from "../data/roData";
import { DemoNotice, PageIntro, SectionHeading } from "../components/UI";
import AuditForm from "../components/AuditForm";
import ProcessFlow from "../components/ProcessFlow";
const sectors = ["초순수·전자", "제약·바이오", "해수담수화", "용수 재이용"];
export default function SolutionsPage() {
  const [sector, setSector] = useState(sectors[0]);
  const [flow, setFlow] = useState("500");
  const [tds, setTds] = useState("350");
  const daily = Number(flow);
  const valid =
    flow !== "" &&
    tds !== "" &&
    Number.isFinite(daily) &&
    daily > 0 &&
    daily <= 100000 &&
    Number(tds) >= 0 &&
    Number(tds) <= 100000;
  const recovery =
    sector === "해수담수화" ? 0.45 : sector === "용수 재이용" ? 0.82 : 0.78;
  return (
    <>
      <PageIntro
        eyebrow="RO SYSTEM SOLUTIONS"
        title="공정에 맞는 RO 설비 솔루션"
        description="원수의 특성과 요구 수질, 설치 환경을 함께 고려하는 산업용 수처리 시스템."
      />
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="SYSTEM PLANNING"
            title="설비 검토의 기준을 정리해 보세요"
            description="도입 검토에 필요한 처리 용량과 적용 분야를 입력하는 예시입니다."
          />
          <div className="planning-layout">
            <div className="planning-inputs">
              <h3>
                <SlidersHorizontal size={19} />
                기본 조건
              </h3>
              <fieldset>
                <legend>적용 분야</legend>
                <div className="option-grid">
                  {sectors.map((s) => (
                    <button
                      type="button"
                      key={s}
                      className={sector === s ? "selected" : ""}
                      aria-pressed={sector === s}
                      onClick={() => setSector(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="daily-flow">
                    일일 생산수 용량 <span className="unit-label">m³/day</span>
                  </label>
                  <input
                    id="daily-flow"
                    type="number"
                    min="1"
                    max="100000"
                    value={flow}
                    onChange={(e) => setFlow(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="feed-tds">
                    원수 TDS <span className="unit-label">mg/L</span>
                  </label>
                  <input
                    id="feed-tds"
                    type="number"
                    min="0"
                    max="100000"
                    value={tds}
                    onChange={(e) => setTds(e.target.value)}
                  />
                </div>
              </div>
              <p className="muted-note">
                예시 계산은 하루 20시간 운전과 분야별 가정 회수율을 사용합니다.
                TDS는 검토 정보로만 입력하며 이 계산에 반영하지 않습니다.
              </p>
            </div>
            <div className="planning-results" aria-live="polite">
              <span className="eyebrow">ILLUSTRATIVE ESTIMATE</span>
              <h3>기초 용량 환산 예시</h3>
              {valid ? (
                <dl className="result-list">
                  <div>
                    <dt>시간당 생산수</dt>
                    <dd>
                      {(daily / 20).toFixed(1)} <small>m³/h</small>
                    </dd>
                  </div>
                  <div>
                    <dt>가정 회수율</dt>
                    <dd>
                      {(recovery * 100).toFixed(0)} <small>%</small>
                    </dd>
                  </div>
                  <div>
                    <dt>필요 원수량 예시</dt>
                    <dd>
                      {(daily / 20 / recovery).toFixed(1)} <small>m³/h</small>
                    </dd>
                  </div>
                </dl>
              ) : (
                <p className="field-error">
                  용량은 1~100,000, TDS는 0~100,000 범위로 입력해 주세요.
                </p>
              )}
              <DemoNotice>
                실제 설계·견적·운전 기준이 아닙니다. 상세 사양은 수질 분석과
                개별 검토가 필요합니다.
              </DemoNotice>
              <Link className="button" to="/contact">
                설비 조건으로 상담하기
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section surface">
        <div className="container">
          <SectionHeading
            eyebrow="SYSTEM PORTFOLIO"
            title="산업별 시스템 구성"
            description="첨부 자료를 바탕으로 구성한 포트폴리오 예시입니다."
          />
          <div className="system-list">
            {SOLUTION_SYSTEMS.map((s) => (
              <article key={s.id} className="system-row">
                <div>
                  <span className="eyebrow">{s.category}</span>
                  <h3>{s.name}</h3>
                  <p>{s.summary}</p>
                  <div className="inline-checks">
                    {s.keyModules.map((m) => (
                      <span key={m}>
                        <Check size={14} />
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
                <dl className="system-specs">
                  <div>
                    <dt>용량 예시</dt>
                    <dd>{s.capacityRange}</dd>
                  </div>
                  <div>
                    <dt>수질 예시</dt>
                    <dd>{s.targetQuality}</dd>
                  </div>
                  <div>
                    <dt>적용 분야</dt>
                    <dd>{s.applications.join(" · ")}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
          <DemoNotice />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="PROCESS ARCHITECTURE"
            title="원수에서 사용 지점까지"
          />
          <ProcessFlow />
        </div>
      </section>
      <AuditForm />
    </>
  );
}
