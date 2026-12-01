import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Factory, X } from "../components/icons";
import { CASE_STUDIES } from "../data/roData";
import { PageIntro, SectionHeading, Tabs, DemoNotice } from "../components/UI";
import AuditForm from "../components/AuditForm";
export default function CasesPage() {
  const [filter, setFilter] = useState("전체");
  const [params, setParams] = useSearchParams();
  const selected = CASE_STUDIES.find((c) => c.id === params.get("case"));
  useEffect(() => {
    if (selected)
      requestAnimationFrame(() => {
        const details = document.getElementById("case-details");
        details?.scrollIntoView({ block: "start" });
        details?.focus({ preventScroll: true });
      });
  }, [selected]);
  const items = CASE_STUDIES.filter(
    (c) => filter === "전체" || c.industry === filter,
  );
  return (
    <>
      <PageIntro
        eyebrow="DIAGNOSIS CASE STUDIES"
        title="수질 진단과 공정 개선 사례"
        description="산업별 과제와 진단 방향, 조치 결과를 한눈에 살펴보세요."
      />
      <section className="section">
        <div className="container">
          <DemoNotice>
            아래 사례와 수치는 첨부 자료의 예시이며 실제 고객사·납품 실적이
            아닙니다.
          </DemoNotice>
          <Tabs
            options={["전체", ...new Set(CASE_STUDIES.map((c) => c.industry))]}
            value={filter}
            onChange={(v) => {
              setFilter(v);
              setParams({});
            }}
          />
          <div className="list-meta">
            구성 예시 <strong>{items.length}</strong>건
          </div>
          <div className="case-study-list">
            {items.map((c) => (
              <article className="case-study" key={c.id}>
                <div className="case-study-heading">
                  <span className="industry-label">
                    <Factory size={15} />
                    {c.industry}
                  </span>
                  <span className="demo-label">구성 예시</span>
                </div>
                <div className="case-study-body">
                  <div>
                    <h2>
                      {
                        [
                          "초순수 공정의 차압 상승 진단",
                          "바이오 공정의 수질 관리 개선",
                          "담수화 설비의 운전 조건 검토",
                          "생산 공정의 막 오염 점검",
                        ][CASE_STUDIES.indexOf(c)]
                      }
                    </h2>
                    <dl className="case-description">
                      <div>
                        <dt>진단 과제</dt>
                        <dd>{c.issue}</dd>
                      </div>
                      <div>
                        <dt>조치 방향</dt>
                        <dd>{c.action}</dd>
                      </div>
                    </dl>
                    <button
                      className="text-button"
                      onClick={() => setParams({ case: c.id })}
                    >
                      상세 구성 보기
                    </button>
                  </div>
                  <div className="case-comparison">
                    <span>개선 전후 · 예시 데이터</span>
                    <div>
                      <strong>{c.bottomMetric}</strong>
                      <small>{c.bottomStatus}</small>
                    </div>
                    <p>{c.savings}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {selected && (
            <section
              id="case-details"
              tabIndex={-1}
              className="case-expanded"
              aria-label="선택한 사례 상세"
            >
              <div className="case-expanded-head">
                <SectionHeading
                  eyebrow="ENGINEERING SUMMARY"
                  title="진단 및 조치 내용"
                />
                <button
                  className="icon-button"
                  aria-label="사례 상세 닫기"
                  onClick={() => setParams({})}
                >
                  <X size={20} />
                </button>
              </div>
              <p>{selected.engineeringSummary}</p>
              <div className="comparison-grid">
                {[
                  ["개선 전", selected.beforeStats],
                  ["개선 후", selected.afterStats],
                ].map(([title, stats]) => (
                  <div key={String(title)}>
                    <h3>{String(title)} · 예시</h3>
                    <dl>
                      {(stats as { label: string; value: string }[]).map(
                        (s) => (
                          <div key={s.label}>
                            <dt>{s.label}</dt>
                            <dd>{s.value}</dd>
                          </div>
                        ),
                      )}
                    </dl>
                  </div>
                ))}
              </div>
              <DemoNotice />
            </section>
          )}
        </div>
      </section>
      <AuditForm />
    </>
  );
}
