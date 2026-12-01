import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ClipboardList } from "../components/icons";
import { BRAND_ASSETS, REGIONAL_HUBS } from "../data/roData";
import { FAQ, PageIntro, SectionHeading, DemoNotice } from "../components/UI";
import AuditForm from "../components/AuditForm";
export default function SupportPage() {
  return (
    <>
      <PageIntro
        eyebrow="CUSTOMER SUPPORT"
        title="현장의 질문에 함께합니다"
        description="설비 도입과 점검, 운영 중인 공정의 고민을 엔지니어에게 알려주세요."
      />
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="GET IN TOUCH"
            title="필요한 방법으로 문의하세요"
          />
          <div className="contact-methods">
            <a href={BRAND_ASSETS.phoneTel}>
              <Phone size={25} />
              <span>전화 상담</span>
              <strong>{BRAND_ASSETS.phoneDisplay}</strong>
              <small>설비 및 수질 관련 문의</small>
            </a>
            <a href={`mailto:${BRAND_ASSETS.email}`}>
              <Mail size={25} />
              <span>이메일 문의</span>
              <strong>{BRAND_ASSETS.email}</strong>
              <small>공정도·분석 자료와 함께 문의</small>
            </a>
            <Link to="/contact">
              <ClipboardList size={25} />
              <span>현장 진단 신청</span>
              <strong>설비 상태를 알려주세요</strong>
              <small>현재는 실제 전송 없는 데모 화면</small>
            </Link>
          </div>
        </div>
      </section>
      <section className="section surface">
        <div className="container">
          <SectionHeading
            eyebrow="SERVICE COVERAGE"
            title="지역별 지원 구성"
            description="첨부 화면의 지역별 지원 구획을 반영한 예시입니다."
          />
          <div className="hub-list">
            {REGIONAL_HUBS.map((h) => (
              <article key={h.region}>
                <MapPin size={21} />
                <div>
                  <span className="eyebrow">{h.region} · 예시</span>
                  <h3>{h.centerName}</h3>
                  <p>{h.coverage}</p>
                </div>
                <span className="hub-note">대응 범위 및 일정 개별 협의</span>
              </article>
            ))}
          </div>
          <DemoNotice>
            지역 거점은 예시 정보입니다. 실제 운영 거점과 대응 가능 시간은 확인
            후 반영합니다.
          </DemoNotice>
        </div>
      </section>
      <FAQ />
      <AuditForm />
    </>
  );
}
