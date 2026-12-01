import { useState } from "react";
import { Check, Wrench } from "../components/icons";
import Telemetry from "../components/Telemetry";
import AuditForm from "../components/AuditForm";
import { DemoNotice, PageIntro, SectionHeading, Tabs } from "../components/UI";
const protocols = [
  {
    name: "무기물 스케일",
    summary:
      "차압, 회수율, 원수의 경도와 실리카 등 수질 분석 이력을 함께 검토합니다.",
    items: [
      "원수·농축수 분석 결과 확인",
      "전처리 및 약품 주입 이력 검토",
      "모듈 제조사 지침에 따른 세정 조건 협의",
    ],
  },
  {
    name: "유기물·바이오 오염",
    summary:
      "운전 데이터와 샘플 분석을 바탕으로 오염 원인과 적용 가능한 조치를 검토합니다.",
    items: [
      "미생물·유기물 관련 분석 이력 확인",
      "정체 구간과 전처리 운전 상태 검토",
      "막 소재에 적합한 관리 방안 협의",
    ],
  },
  {
    name: "운전 조건 변화",
    summary: "원수와 수온, 운전 압력 변화에 따른 유량·차압 추이를 비교합니다.",
    items: [
      "최근 운전 기록과 기준값 비교",
      "계측기 상태와 보정 이력 확인",
      "원인별 점검 및 개선 범위 정리",
    ],
  },
];
export default function MaintenancePage() {
  const [active, setActive] = useState(protocols[0].name);
  const p = protocols.find((p) => p.name === active)!;
  return (
    <>
      <PageIntro
        eyebrow="OPERATIONS & MAINTENANCE"
        title="운영 데이터에서 찾는 개선 방향"
        description="수질 관제, 정밀 진단, CIP 세정과 정기 점검까지. 공정의 안정적인 운영을 지원합니다."
      />
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="OPERATIONS OVERVIEW"
            title="RO 시스템 운영 대시보드"
            description="사업장을 선택하면 해당 예시의 지표와 차압 추이가 함께 변경됩니다."
          />
          <div className="maintenance-layout">
            <Telemetry expanded />
            <aside className="operation-notes">
              <span className="eyebrow">INSPECTION POINTS</span>
              <h3>
                하나의 수치보다,
                <br />
                변화의 흐름을 봅니다.
              </h3>
              <p>
                수온과 원수 수질, 운전 조건을 함께 살펴 설비 상태를 이해합니다.
              </p>
              <dl>
                <div>
                  <dt>차압 ΔP</dt>
                  <dd>유로의 막힘과 오염 가능성 검토</dd>
                </div>
                <div>
                  <dt>전기전도도</dt>
                  <dd>생산수의 수질 변화 확인</dd>
                </div>
                <div>
                  <dt>회수율</dt>
                  <dd>생산수와 원수 유량의 비율 확인</dd>
                </div>
              </dl>
              <DemoNotice>
                실제 실시간 관제나 알림 기능은 연결되어 있지 않습니다.
              </DemoNotice>
            </aside>
          </div>
        </div>
      </section>
      <section className="section surface">
        <div className="container">
          <SectionHeading
            eyebrow="CIP & PREVENTIVE CARE"
            title="오염 원인에 따른 점검 방향"
            description="세정 처방 전에, 원인과 막 소재의 적합성을 먼저 검토합니다."
          />
          <Tabs
            options={protocols.map((p) => p.name)}
            value={active}
            onChange={setActive}
          />
          <div className="protocol-layout" aria-live="polite">
            <Wrench size={30} strokeWidth={1.5} />
            <div>
              <h3>{p.name} 점검</h3>
              <p>{p.summary}</p>
              <ul className="check-list">
                {p.items.map((item) => (
                  <li key={item}>
                    <Check size={16} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="protocol-aside">
              <span>검토 자료</span>
              <p>
                공정도 · 운전 기록
                <br />
                수질 분석 · 점검 이력
              </p>
            </div>
          </div>
        </div>
      </section>
      <AuditForm />
    </>
  );
}
