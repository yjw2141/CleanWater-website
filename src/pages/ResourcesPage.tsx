import { useState } from "react";
import { Download, Search, Calculator, FileText } from "../components/icons";
import { MEMBRANE_SPECS } from "../data/roData";
import { resources } from "../data";
import { DemoNotice, PageIntro, SectionHeading, Tabs } from "../components/UI";
import AuditForm from "../components/AuditForm";
export default function ResourcesPage() {
  const [category, setCategory] = useState("전체");
  const [query, setQuery] = useState("");
  const [numbers, setNumbers] = useState({
    feedCond: "380",
    permCond: "3.2",
    feedFlow: "40",
    permFlow: "30",
  });
  const specs = MEMBRANE_SPECS.filter(
    (s) =>
      (category === "전체" || s.category === category) &&
      `${s.model} ${s.manufacturer} ${s.category}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const n = Object.fromEntries(
    Object.entries(numbers).map(([k, v]) => [k, Number(v)]),
  );
  const valid =
    Object.values(numbers).every(
      (v) => v !== "" && Number.isFinite(Number(v)) && Number(v) >= 0,
    ) &&
    n.feedCond > 0 &&
    n.feedFlow > 0 &&
    n.permCond <= n.feedCond &&
    n.permFlow <= n.feedFlow;
  return (
    <>
      <PageIntro
        eyebrow="TECHNICAL RESOURCES"
        title="설비 검토를 위한 기술 자료"
        description="RO 멤브레인 규격 예시부터 수질 계산, 도입 준비 자료까지 한곳에서 확인하세요."
      />
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="MEMBRANE SPECIFICATIONS"
            title="RO 멤브레인 모듈 규격"
            description="모델과 사양은 첨부 자료의 예시입니다. 실제 제조사 사양은 별도 확인이 필요합니다."
          />
          <div className="table-toolbar">
            <Tabs
              options={[
                "전체",
                ...new Set(MEMBRANE_SPECS.map((m) => m.category)),
              ]}
              value={category}
              onChange={setCategory}
            />
            <div className="search-field">
              <Search size={17} />
              <label className="sr-only" htmlFor="spec-search">
                모델명 또는 제조사 검색
              </label>
              <input
                id="spec-search"
                type="search"
                placeholder="모델명 또는 제조사 검색"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>
          <div
            className="table-scroll"
            tabIndex={0}
            role="region"
            aria-label="멤브레인 규격 표, 작은 화면에서 좌우 스크롤"
          >
            <table>
              <caption className="sr-only">
                RO 멤브레인 모듈 예시 규격 {specs.length}개
              </caption>
              <thead>
                <tr>
                  {[
                    "모델명",
                    "구분",
                    "규격",
                    "유효 막면적",
                    "표준 투과유량",
                    "탈염률",
                    "최대 압력 / pH",
                  ].map((h) => (
                    <th key={h} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {specs.map((s) => (
                  <tr key={s.model}>
                    <th scope="row">
                      {s.model}
                      <small>{s.manufacturer}</small>
                    </th>
                    <td>{s.category}</td>
                    <td>{s.diameter}</td>
                    <td>{s.activeArea}</td>
                    <td>{s.permeateFlow}</td>
                    <td>{s.saltRejection}</td>
                    <td>
                      {s.maxPressure}
                      <small>pH {s.phRange}</small>
                    </td>
                  </tr>
                ))}
                {!specs.length && (
                  <tr>
                    <td colSpan={7} className="table-empty">
                      일치하는 모델이 없습니다. 검색어나 분류를 변경해 주세요.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="list-meta">
            검색 결과 <strong>{specs.length}</strong>개 · 예시 규격
          </p>
        </div>
      </section>
      <section className="section surface">
        <div className="container">
          <SectionHeading
            eyebrow="QUICK CALCULATION"
            title="탈염률·회수율 계산"
            description="입력한 값의 비율을 확인하는 참고용 계산입니다. 설비 상태를 자동 진단하지 않습니다."
          />
          <div className="calculator-layout">
            <div>
              <h3>
                <Calculator size={20} />
                현장 측정값
              </h3>
              <div className="form-grid">
                {(
                  [
                    ["feedCond", "원수 전기전도도", "μS/cm"],
                    ["permCond", "생산수 전기전도도", "μS/cm"],
                    ["feedFlow", "원수 유량", "m³/h"],
                    ["permFlow", "생산수 유량", "m³/h"],
                  ] as const
                ).map(([key, label, unit]) => (
                  <div className="field" key={key}>
                    <label htmlFor={key}>
                      {label}
                      <span className="unit-label">{unit}</span>
                    </label>
                    <input
                      id={key}
                      value={numbers[key]}
                      type="number"
                      min="0"
                      onChange={(e) =>
                        setNumbers((v) => ({ ...v, [key]: e.target.value }))
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="calculator-results" aria-live="polite">
              {valid ? (
                <>
                  <div>
                    <span>전기전도도 기반 제거율 예시</span>
                    <strong>
                      {((1 - n.permCond / n.feedCond) * 100).toFixed(2)}
                      <small>%</small>
                    </strong>
                    <p>(1 − 생산수 전도도 ÷ 원수 전도도) × 100</p>
                  </div>
                  <div>
                    <span>회수율</span>
                    <strong>
                      {((n.permFlow / n.feedFlow) * 100).toFixed(1)}
                      <small>%</small>
                    </strong>
                    <p>(생산수 유량 ÷ 원수 유량) × 100</p>
                  </div>
                </>
              ) : (
                <p className="field-error">
                  원수 값은 0보다 커야 하며, 생산수 값은 0 이상이고 원수 값을
                  초과하지 않아야 합니다.
                </p>
              )}
            </div>
          </div>
          <DemoNotice>
            전기전도도 비율은 간이 참고값입니다. 수온 등 측정 조건을 통일해야
            하며 실제 성능 평가는 별도 검토가 필요합니다.
          </DemoNotice>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="DOWNLOADS" title="도입 준비 자료" />
          <div className="downloads">
            {resources.map((r) => (
              <article key={r.id}>
                <FileText size={25} strokeWidth={1.5} />
                <div>
                  <span className="eyebrow">{r.type} · TXT 예시</span>
                  <h3>{r.title}</h3>
                  <p>{r.description}</p>
                </div>
                <a
                  className="button secondary compact"
                  href={`/downloads/${r.file}`}
                  download
                  aria-label={`${r.title} 예시 자료 다운로드`}
                >
                  <Download size={16} />
                  <span>다운로드</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
      <AuditForm />
    </>
  );
}
