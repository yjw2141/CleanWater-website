import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Droplets, Menu, X, Phone, Mail, ExternalLink } from "./icons";
import { BRAND_ASSETS } from "../data/roData";
export const navigation = [
  ["/solutions", "설비 솔루션"],
  ["/maintenance", "유지보수 & O&M"],
  ["/cases", "수질 진단 사례"],
  ["/resources", "기술 자료"],
  ["/support", "고객지원"],
];
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="CleanWaterLabs 홈">
      <span className="brand-mark">
        <Droplets size={25} strokeWidth={1.8} />
      </span>
      <span>
        CleanWater<span className="brand-light">Labs</span>
        <small>WATER SYSTEMS & ENGINEERING</small>
      </span>
    </Link>
  );
}
export default function Layout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();
  useEffect(() => {
    setMenuOpen(false);
    const title =
      navigation.find(([url]) => url === pathname)?.[1] ??
      (pathname === "/contact"
        ? "현장 수질 진단 신청"
        : "산업용 RO 설비 및 O&M 엔지니어링");
    document.title = `${title} | CleanWaterLabs`;
    if (hash)
      requestAnimationFrame(() =>
        document.getElementById(hash.slice(1))?.scrollIntoView(),
      );
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return (
    <>
      <a className="skip-link" href="#main">
        본문 바로가기
      </a>
      <header className={`site-header ${pathname === "/" ? "iwf-header" : ""}`}>
        <div className="container header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="주 메뉴">
            {navigation.map(([url, label]) => (
              <NavLink key={url} to={url}>
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <Link className="button compact" to="/contact">
              수질 진단 신청
            </Link>
            <button
              className="icon-button mobile-toggle"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav id="mobile-nav" className="mobile-nav" aria-label="모바일 메뉴">
            <NavLink to="/">전체 개요</NavLink>
            {navigation.map(([url, label]) => (
              <NavLink key={url} to={url}>
                {label}
              </NavLink>
            ))}
            <Link to="/contact">현장 수질 진단 신청</Link>
          </nav>
        )}
      </header>
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <Brand />
              <p>
                깨끗한 물에서 시작되는 안정적인 공정.
                <br />
                설계부터 운영까지 함께하는 수처리 엔지니어링.
              </p>
              <span className="demo-label">FRONTEND MVP · LOCAL DEMO</span>
            </div>
            <div>
              <h2>솔루션</h2>
              <Link to="/solutions">산업용 RO 설비</Link>
              <Link to="/solutions">순수·초순수 시스템</Link>
              <Link to="/maintenance">CIP · 유지관리</Link>
            </div>
            <div>
              <h2>리소스</h2>
              <Link to="/cases">수질 진단 사례</Link>
              <Link to="/resources">모듈 규격 및 기술 자료</Link>
              <Link to="/support">자주 묻는 질문</Link>
            </div>
            <div className="footer-contact">
              <h2>엔지니어 상담</h2>
              <a href={BRAND_ASSETS.phoneTel}>
                <Phone size={15} />
                {BRAND_ASSETS.phoneDisplay}
              </a>
              <a href={`mailto:${BRAND_ASSETS.email}`}>
                <Mail size={15} />
                {BRAND_ASSETS.email}
              </a>
              <Link to="/contact">
                현장 진단 신청 <ExternalLink size={13} />
              </Link>
            </div>
          </div>
          <div className="footer-address">
            <span>본사 · 경기도 시흥시 신현로 342</span>
            <span>공장 · 경기도 화성시 정남면 괘랑2길 94-18</span>
            <span>FAX · {BRAND_ASSETS.fax}</span>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} CleanWaterLabs. All rights reserved.
            </span>
            <span>
              연락처는 첨부 자료 기준 · 관제·성능·사례는 예시 데이터입니다.
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
