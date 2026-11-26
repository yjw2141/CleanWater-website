import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useSearchParams,
} from "react-router-dom";
import {
  Activity,
  Check,
  CheckCircle2,
  ChevronDown,
  Download,
  Droplets,
  Factory,
  FlaskConical,
  Layers3,
  Menu,
  Plus,
  ShieldCheck,
  Waves,
  X,
} from "lucide-react";
import { cases, industries, resources, solutions, type Solution } from "./data";
import WaterPlant from "./WaterPlant";

const nav = [
  ["/company", "회사 소개"],
  ["/solutions", "제품·솔루션"],
  ["/cases", "적용 분야·사례"],
  ["/resources", "자료실"],
];
function Brand() {
  return (
    <Link to="/" className="brand" aria-label="크린워터 홈">
      <span className="brand-symbol">
        <Droplets size={29} strokeWidth={1.8} />
      </span>
      <span>
        크린워터<small>CLEAN WATER</small>
      </span>
    </Link>
  );
}
function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
    const titles: Record<string, string> = {
      "/": "물의 기준을 높이다",
      "/company": "회사 소개",
      "/solutions": "제품·솔루션",
      "/cases": "적용 분야·사례",
      "/resources": "자료실",
      "/contact": "상담 요청",
    };
    document.title = `${titles[pathname] ?? "상세 정보"} | 크린워터`;
  }, [pathname]);
  return (
    <>
      <a className="skip-link" href="#main">
        본문 바로가기
      </a>
      <div className="topline">
        <div className="container">
          더 깨끗한 물, 더 나은 산업의 내일.
          <span>기업 홈페이지 MVP · 예시 콘텐츠</span>
        </div>
      </div>
      <header className="header">
        <div className="container header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="주 메뉴">
            {nav.map(([url, label]) => (
              <NavLink key={url} to={url}>
                {label}
              </NavLink>
            ))}
          </nav>
          <Link className="button header-contact" to="/contact">
            상담 문의 <Plus size={16} />
          </Link>
          <button
            className="menu-toggle"
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav id="mobile-nav" className="mobile-nav" aria-label="모바일 메뉴">
            {[...nav, ["/contact", "상담 문의"]].map(([url, label]) => (
              <NavLink key={url} to={url}>
                {label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>
      <main id="main">{children}</main>
      <footer>
        <div className="container footer-top">
          <div>
            <Brand />
            <p>물의 가능성으로, 산업의 내일을 만듭니다.</p>
          </div>
          <div className="footer-links">
            {nav.map(([url, label]) => (
              <Link key={url} to={url}>
                {label}
              </Link>
            ))}
            <Link to="/contact">상담 문의</Link>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>
            크린워터 · 기업명 및 콘텐츠는 검토용 예시입니다.
            <br />
            실제 회사 정보·연락처·인증 자료는 제공 후 반영 예정입니다.
          </p>
          <span>© {new Date().getFullYear()} CLEAN WATER. MVP DEMO.</span>
        </div>
      </footer>
    </>
  );
}
function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow">{children}</div>;
}
function PageIntro({
  en,
  title,
  description,
}: {
  en: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro">
      <div className="container">
        <div className="breadcrumb">
          <Link to="/">홈</Link>
          <span>/</span>
          {title}
        </div>
        <Eyebrow>{en}</Eyebrow>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="intro-orbit" />
    </section>
  );
}
function SectionHeading({
  en,
  title,
  description,
  link,
}: {
  en: string;
  title: string;
  description?: string;
  link?: [string, string];
}) {
  return (
    <div className="section-heading">
      <div>
        <Eyebrow>{en}</Eyebrow>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {link && (
        <Link className="text-link" to={link[0]}>
          {link[1]} <Plus size={17} />
        </Link>
      )}
    </div>
  );
}
const icons = [Droplets, Layers3, Waves, Activity];
function SolutionCard({ item, index }: { item: Solution; index: number }) {
  const Icon = icons[index % icons.length];
  return (
    <Link to={`/solutions/${item.slug}`} className="solution-card">
      <div className="card-top">
        <span className="icon-box">
          <Icon size={28} strokeWidth={1.5} />
        </span>
        <span className="solution-code">{item.code}</span>
      </div>
      <span className="card-en">{item.en}</span>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <div className="card-bottom">
        <span>{item.tags.slice(0, 2).join(" · ")}</span>
        <Plus size={19} />
      </div>
    </Link>
  );
}
function CaseArt({ tone }: { tone: string }) {
  return (
    <div className={`case-art ${tone}`} aria-hidden="true">
      <div className="art-grid" />
      <div className="art-building">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="art-pipes">
        <i />
        <i />
        <i />
      </div>
      <span>PROCESS & PURITY</span>
    </div>
  );
}
function CaseCard({ item }: { item: (typeof cases)[number] }) {
  return (
    <Link to={`/cases/${item.slug}`} className="case-card">
      <CaseArt tone={item.tone} />
      <div className="case-content">
        <span className="category">
          {item.industry}
          <span>구성 예시</span>
        </span>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <span className="case-link">
          사례 살펴보기 <Plus size={17} />
        </span>
      </div>
    </Link>
  );
}
function CTA() {
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <div>
          <Eyebrow>LET’S TALK ABOUT WATER</Eyebrow>
          <h2>
            당신의 공정에 맞는
            <br />
            물의 해답을 찾아보세요.
          </h2>
          <p>필요한 수질부터 설비 운영까지, 함께 검토할 수 있습니다.</p>
        </div>
        <Link to="/contact" className="button white">
          프로젝트 상담하기 <Plus size={18} />
        </Link>
        <Droplets className="cta-droplet" aria-hidden="true" />
      </div>
    </section>
  );
}
function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-grid" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <Eyebrow>PURE WATER. BETTER TOMORROW.</Eyebrow>
            <h1>
              물의 기준을 높이다.
              <br />
              <span>산업의 내일을 바꾸다.</span>
            </h1>
            <p>
              순수에서 초순수까지, 공정에 꼭 맞는 수처리 솔루션.
              <br />
              크린워터와 함께 더 깨끗한 가능성을 만나보세요.
            </p>
            <div className="hero-actions">
              <Link className="button aqua" to="/solutions">
                솔루션 살펴보기 <Plus size={18} />
              </Link>
              <Link className="button ghost" to="/contact">
                상담 문의
              </Link>
            </div>
            <div className="hero-caption">
              <span className="caption-line" />
              PRECISION IN EVERY DROP
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-label">
              <span className="label-line" /> CLEAN WATER ENGINEERING
            </div>
            <WaterPlant />
            <div className="visual-note">
              <span>순수·초순수 제조 시스템</span>
              <small>설비 구성 예시 도해</small>
            </div>
          </div>
        </div>
        <div className="hero-bottom container">
          <span>공정의 시작부터, 안정적인 운영까지.</span>
          <a href="#solutions" className="scroll-link">
            EXPLORE <ChevronDown size={16} />
          </a>
        </div>
      </section>
      <div className="service-strip">
        <div className="container">
          {[
            [Droplets, "순수·초순수"],
            [Factory, "맞춤형 공정 설계"],
            [ShieldCheck, "수질 중심의 솔루션"],
            [Activity, "운영·유지관리"],
          ].map(([Icon, label]) => {
            const I = Icon as typeof Droplets;
            return (
              <div key={String(label)}>
                <I size={23} strokeWidth={1.5} />
                <span>{String(label)}</span>
              </div>
            );
          })}
        </div>
      </div>
      <section id="solutions" className="section">
        <div className="container">
          <SectionHeading
            en="OUR SOLUTIONS"
            title="물의 쓰임에 맞는, 정확한 솔루션"
            description="서로 다른 공정, 서로 다른 기준. 필요한 수질과 운영 환경에서 답을 찾습니다."
            link={["/solutions", "전체 솔루션"]}
          />
          <div className="solution-grid">
            {solutions.map((s, i) => (
              <SolutionCard key={s.slug} item={s} index={i} />
            ))}
          </div>
        </div>
      </section>
      <section className="approach-section">
        <div className="container approach-grid">
          <div className="approach-art">
            <span className="art-eyebrow">FROM SOURCE TO PROCESS</span>
            <div className="water-ripple">
              <Droplets size={64} strokeWidth={1} />
            </div>
            <div className="art-foot">모든 공정의 중심에, 물이 있습니다.</div>
          </div>
          <div className="approach-copy">
            <Eyebrow>OUR APPROACH</Eyebrow>
            <h2>
              설비를 넘어,
              <br />
              공정 전체를 생각합니다.
            </h2>
            <p>
              원수의 특성, 사용 지점의 기준, 그리고 운영 환경까지.
              <br className="desktop-break" /> 필요한 조건을 이해하는 것에서
              솔루션은 시작됩니다.
            </p>
            <div className="approach-items">
              {[
                [
                  "공정에 대한 이해",
                  "사용 목적과 요구 수질을 먼저 확인합니다.",
                ],
                [
                  "조건에 맞는 설계",
                  "용량과 공간, 운영 환경을 함께 검토합니다.",
                ],
                [
                  "운영을 고려한 구성",
                  "점검과 유지관리까지 생각해 제안합니다.",
                ],
              ].map(([a, b]) => (
                <div key={a}>
                  <Check size={19} />
                  <div>
                    <h3>{a}</h3>
                    <p>{b}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link className="text-link" to="/company">
              크린워터 알아보기 <Plus size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            en="INDUSTRIES & APPLICATIONS"
            title="다양한 산업, 하나의 깨끗한 기준"
            description="산업별 요구사항에 따른 솔루션 구성 예시를 살펴보세요."
            link={["/cases", "적용 사례 전체보기"]}
          />
          <div className="case-grid">
            {cases.map((c) => (
              <CaseCard key={c.slug} item={c} />
            ))}
          </div>
          <p className="content-note">
            ※ 소개된 제품 사양과 적용 사례는 MVP 검토용 예시이며 실제 납품
            실적을 의미하지 않습니다.
          </p>
        </div>
      </section>
      <CTA />
    </>
  );
}
function Company() {
  return (
    <>
      <PageIntro
        en="ABOUT CLEAN WATER"
        title="물의 가능성을 설계합니다"
        description="산업의 시작에 필요한 깨끗한 물. 공정을 이해하는 것에서 출발합니다."
      />
      <section className="section">
        <div className="container company-grid">
          <div>
            <Eyebrow>OUR PHILOSOPHY</Eyebrow>
            <h2>
              깨끗한 물을 향한 생각이
              <br />더 나은 공정을 만듭니다.
            </h2>
            <p className="body-copy">
              크린워터는 순수·초순수 제조, 용수 재이용, 운영·유지관리 영역을
              소개하는 기업 홈페이지의 가칭입니다. 고객사의 사용 목적을 이해하고
              설비의 도입부터 운영까지 연결하는 경험을 제안합니다.
            </p>
            <p className="notice">
              이 페이지는 기업 소개의 구성 예시입니다. 실제 연혁, 인력, 인증 및
              수행 실적은 확인된 자료를 받은 후 반영합니다.
            </p>
          </div>
          <div className="company-art">
            <WaterPlant small />
          </div>
        </div>
      </section>
      <section className="section muted">
        <div className="container">
          <SectionHeading en="HOW WE WORK" title="함께 검토할 세 가지 기준" />
          <div className="value-grid">
            {[
              [
                FlaskConical,
                "수질",
                "어디에 사용하는 물인지, 어떤 수질이 필요한지부터 확인합니다.",
              ],
              [
                Factory,
                "공정",
                "사용량과 공간, 기존 설비와의 연결을 함께 살펴봅니다.",
              ],
              [
                Activity,
                "운영",
                "운전 방식과 점검 주기, 관리 범위를 고려합니다.",
              ],
            ].map(([Icon, title, desc]) => {
              const I = Icon as typeof Droplets;
              return (
                <article className="value-card" key={String(title)}>
                  <I size={32} />
                  <h3>{String(title)}</h3>
                  <p>{String(desc)}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
function Filters({
  values,
  value,
  onChange,
}: {
  values: string[];
  value: string;
  onChange: (s: string) => void;
}) {
  return (
    <div className="filters" aria-label="분류 필터">
      {values.map((v) => (
        <button
          key={v}
          className={value === v ? "selected" : ""}
          aria-pressed={value === v}
          onClick={() => onChange(v)}
        >
          {v}
        </button>
      ))}
    </div>
  );
}
function Solutions() {
  const [filter, setFilter] = useState("전체");
  const data = solutions.filter(
    (s) => filter === "전체" || s.category === filter,
  );
  return (
    <>
      <PageIntro
        en="OUR SOLUTIONS"
        title="제품·솔루션"
        description="요구 수질과 공정 환경에 맞는 수처리 솔루션을 만나보세요."
      />
      <section className="section">
        <div className="container">
          <Filters
            values={["전체", "순수", "초순수", "재이용", "유지관리"]}
            value={filter}
            onChange={setFilter}
          />
          <div className="list-meta">
            <span>
              솔루션 <strong>{data.length}</strong>개
            </span>
            <span>모든 사양은 검토용 예시입니다.</span>
          </div>
          <div className="solution-grid">
            {data.map((s) => (
              <SolutionCard
                key={s.slug}
                item={s}
                index={solutions.indexOf(s)}
              />
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
function SolutionDetail() {
  const slug = useLocation().pathname.split("/").pop();
  const s = solutions.find((s) => s.slug === slug);
  if (!s) return <NotFound />;
  return (
    <>
      <PageIntro
        en={s.en.toUpperCase()}
        title={s.title}
        description={s.description}
      />
      <section className="section">
        <div className="container detail-grid">
          <div>
            <span className="pill">{s.category}</span>
            <h2>공정에 맞춰 구성하는 {s.title}</h2>
            <p className="body-copy">
              {s.description} 아래 항목은 상담에 앞서 검토할 수 있는 예시이며,
              실제 공급 범위와 성능은 개별 협의가 필요합니다.
            </p>
            <h3 className="detail-heading">주요 구성 방향</h3>
            <ul className="check-list">
              {s.features.map((f) => (
                <li key={f}>
                  <Check size={19} />
                  {f}
                </li>
              ))}
            </ul>
            <h3 className="detail-heading">기술 사양 · 구성 예시</h3>
            <dl className="spec-table">
              {s.specs.map(([a, b]) => (
                <div key={a}>
                  <dt>{a}</dt>
                  <dd>{b}</dd>
                </div>
              ))}
            </dl>
            <p className="content-note">
              ※ 수치와 공정은 예시입니다. 실제 성능이나 특정 용도 적합성을
              보증하지 않습니다.
            </p>
            <h3 className="detail-heading">적용 분야</h3>
            <div className="tags">
              {s.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
          <aside className="detail-aside">
            <div className="aside-illustration">
              <WaterPlant small />
            </div>
            <h3>우리 공정에도 적용할 수 있을까요?</h3>
            <p>사용 목적과 원수 조건을 정리해 상담 과정을 체험해 보세요.</p>
            <Link className="button" to={`/contact?solution=${s.slug}`}>
              이 솔루션 상담하기 <Plus size={17} />
            </Link>
            <Link className="text-link" to="/resources">
              관련 자료 살펴보기
            </Link>
          </aside>
        </div>
      </section>
      <section className="section muted">
        <div className="container">
          <SectionHeading en="RELATED APPLICATIONS" title="관련 적용 예시" />
          <div className="case-grid">
            {cases.filter((c) => c.solution === s.slug).length ? (
              cases
                .filter((c) => c.solution === s.slug)
                .map((c) => <CaseCard key={c.slug} item={c} />)
            ) : (
              <div className="empty-state">
                등록된 적용 예시가 없습니다. 상담 화면에서 필요한 공정을
                알려주세요.
              </div>
            )}
          </div>
          <Link className="back-link" to="/solutions">
            솔루션 목록으로
          </Link>
        </div>
      </section>
    </>
  );
}
function Cases() {
  const [filter, setFilter] = useState("전체");
  const data = cases.filter((c) => filter === "전체" || c.industry === filter);
  return (
    <>
      <PageIntro
        en="INDUSTRIES & APPLICATIONS"
        title="적용 분야·사례"
        description="서로 다른 산업의 공정에서, 깨끗한 물이 만드는 가능성을 살펴보세요."
      />
      <section className="section">
        <div className="container">
          <div className="notice">
            아래 내용은 솔루션 이해를 위한 구성 예시입니다. 실제 고객사 또는
            납품 실적이 아닙니다.
          </div>
          <Filters values={industries} value={filter} onChange={setFilter} />
          <div className="list-meta">
            적용 예시 <strong>{data.length}</strong>개
          </div>
          <div className="case-grid">
            {data.length ? (
              data.map((c) => <CaseCard key={c.slug} item={c} />)
            ) : (
              <div className="empty-state">
                <Factory size={35} />
                <h3>아직 등록된 예시가 없습니다.</h3>
                <p>
                  다른 분야를 선택하거나 상담을 통해 공정 요구사항을 정리해
                  보세요.
                </p>
                <button className="button" onClick={() => setFilter("전체")}>
                  전체 분야 보기
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
function CaseDetail() {
  const slug = useLocation().pathname.split("/").pop();
  const c = cases.find((c) => c.slug === slug);
  if (!c) return <NotFound />;
  const s = solutions.find((s) => s.slug === c.solution)!;
  return (
    <>
      <PageIntro
        en="APPLICATION CONCEPT"
        title={c.title}
        description={c.description}
      />
      <section className="section">
        <div className="container detail-grid">
          <div>
            <CaseArt tone={c.tone} />
            <div className="notice">
              {c.industry} · 구성 예시 · 실제 고객사 및 납품 실적 아님
            </div>
            {[
              ["검토 과제", c.challenge],
              ["솔루션 구성 방향", c.approach],
              ["예시의 범위", c.result],
            ].map(([a, b]) => (
              <div className="case-detail-section" key={a}>
                <h2>{a}</h2>
                <p>{b}</p>
              </div>
            ))}
            <Link className="back-link" to="/cases">
              적용 사례 목록으로
            </Link>
          </div>
          <aside className="detail-aside">
            <Eyebrow>RELATED SOLUTION</Eyebrow>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
            <Link className="button" to={`/solutions/${s.slug}`}>
              솔루션 자세히 보기 <Plus size={17} />
            </Link>
            <Link className="text-link" to={`/contact?solution=${s.slug}`}>
              이 공정으로 상담하기
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
function Resources() {
  const [filter, setFilter] = useState("전체");
  const data = resources.filter((r) => filter === "전체" || r.type === filter);
  return (
    <>
      <PageIntro
        en="RESOURCE CENTER"
        title="자료실"
        description="사업을 이해하고 설비 도입을 준비하는 데 필요한 자료를 모았습니다."
      />
      <section className="section">
        <div className="container">
          <div className="notice">
            모든 파일은 MVP용 예시 TXT 문서입니다. 실제 회사소개서와 인증 문서가
            아닙니다.
          </div>
          <Filters
            values={["전체", "회사 소개", "기술 자료", "도입 가이드"]}
            value={filter}
            onChange={setFilter}
          />
          <div className="resource-list">
            {data.map((r) => (
              <article className="resource-row" key={r.id}>
                <div className="document-icon">
                  <Layers3 size={26} />
                  <small>TXT</small>
                </div>
                <div className="resource-info">
                  <span className="category">{r.type} · 예시 자료</span>
                  <h2>{r.title}</h2>
                  <p>{r.description}</p>
                </div>
                <a
                  className="download"
                  href={`/downloads/${r.file}`}
                  download
                  aria-label={`${r.title} 예시 TXT 다운로드`}
                >
                  <Download size={20} />
                  <span>다운로드</span>
                </a>
              </article>
            ))}
          </div>
          <div className="resource-help">
            <ShieldCheck size={26} />
            <div>
              <h3>인증 자료를 찾고 계신가요?</h3>
              <p>검증된 인증 자료가 제공되지 않아 현재 표시하지 않습니다.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
type FormValues = {
  company: string;
  name: string;
  email: string;
  phone: string;
  type: string;
  solution: string;
  quality: string;
  message: string;
  consent: boolean;
};
function Contact() {
  const [params] = useSearchParams();
  const initial = params.get("solution") ?? "";
  const [values, setValues] = useState<FormValues>({
    company: "",
    name: "",
    email: "",
    phone: "",
    type: "",
    solution: solutions.some((s) => s.slug === initial) ? initial : "",
    quality: "",
    message: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const doneRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);
  const update = (name: string, value: string | boolean) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => {
      const next = { ...e };
      delete next[name];
      return next;
    });
  };
  function submit(e: FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    for (const [key, label] of [
      ["company", "회사명"],
      ["name", "담당자명"],
      ["email", "이메일"],
      ["type", "문의 유형"],
      ["message", "문의 내용"],
    ])
      if (!String(values[key as keyof FormValues]).trim())
        next[key] = `${label}을 입력해 주세요.`;
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      next.email = "올바른 이메일 주소를 입력해 주세요.";
    if (!values.consent) next.consent = "데모 안내를 확인해 주세요.";
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(Object.keys(next)[0])?.focus();
      return;
    }
    setValues({
      company: "",
      name: "",
      email: "",
      phone: "",
      type: "",
      solution: "",
      quality: "",
      message: "",
      consent: false,
    });
    setDone(true);
  }
  const field = (
    key: keyof FormValues,
    label: string,
    required = false,
    placeholder = "",
    type = "text",
  ) => (
    <div className="field">
      <label htmlFor={key}>
        {label}
        {required && <span className="required"> *</span>}
      </label>
      <input
        id={key}
        name={key}
        type={type}
        value={String(values[key])}
        onChange={(e) => update(key, e.target.value)}
        placeholder={placeholder}
        required={required}
        maxLength={key === "email" ? 254 : 120}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `${key}-error` : undefined}
        autoComplete={
          key === "company"
            ? "organization"
            : key === "name"
              ? "name"
              : key === "email"
                ? "email"
                : key === "phone"
                  ? "tel"
                  : undefined
        }
      />
      {errors[key] && (
        <span id={`${key}-error`} className="field-error">
          {errors[key]}
        </span>
      )}
    </div>
  );
  return (
    <>
      <PageIntro
        en="CONTACT US"
        title="함께, 물의 해답을 찾습니다"
        description="공정의 고민과 필요한 조건을 알려주세요. 상담 요청 흐름을 체험할 수 있습니다."
      />
      <section className="section">
        <div className="container contact-grid">
          <aside className="contact-info">
            <Eyebrow>PROJECT INQUIRY</Eyebrow>
            <h2>무엇이 필요하신가요?</h2>
            <p>
              신규 설비 도입부터 기존 공정 개선까지.
              <br />
              아는 범위에서 편하게 작성해 주세요.
            </p>
            <div className="contact-step">
              <span>
                <Check size={18} />
              </span>
              <div>
                <h3>요구사항 정리</h3>
                <p>사용 목적과 필요한 조건을 확인합니다.</p>
              </div>
            </div>
            <div className="contact-step">
              <span>
                <Check size={18} />
              </span>
              <div>
                <h3>공정 검토</h3>
                <p>원수·용량·공간을 함께 살펴봅니다.</p>
              </div>
            </div>
            <div className="contact-step">
              <span>
                <Check size={18} />
              </span>
              <div>
                <h3>솔루션 협의</h3>
                <p>적합한 설비 구성과 범위를 검토합니다.</p>
              </div>
            </div>
            <div className="contact-note">
              <h3>전화·이메일 문의</h3>
              <p>실제 담당 연락처는 제공 후 반영 예정입니다.</p>
            </div>
          </aside>
          <div>
            {done ? (
              <div className="success-state" ref={doneRef} tabIndex={-1}>
                <CheckCircle2 size={58} />
                <Eyebrow>DEMO COMPLETED</Eyebrow>
                <h2>상담 요청 시연이 완료되었습니다.</h2>
                <p>
                  실제 전송되거나 접수되지 않았습니다.
                  <br />
                  입력 내용은 저장하지 않고 초기화했습니다.
                </p>
                <button className="button" onClick={() => setDone(false)}>
                  다시 작성하기
                </button>
                <Link className="text-link" to="/solutions">
                  솔루션 살펴보기
                </Link>
              </div>
            ) : (
              <form className="contact-form" onSubmit={submit} noValidate>
                <div className="form-heading">
                  <h2>상담 요청서</h2>
                  <span>
                    <span className="required">*</span> 필수 입력
                  </span>
                </div>
                <div className="notice">
                  데모 화면입니다. 실제 문의 접수·전송 없이 입력과 완료 흐름만
                  확인합니다. 실제 개인정보 대신 예시 정보를 입력해 주세요.
                </div>
                <div className="form-grid">
                  {field("company", "회사명", true, "예: 샘플테크")}
                  {field("name", "담당자명", true, "예: 홍길동")}
                  {field(
                    "email",
                    "이메일",
                    true,
                    "example@company.com",
                    "email",
                  )}
                  {field(
                    "phone",
                    "연락처",
                    false,
                    "연락 가능한 번호 (선택)",
                    "tel",
                  )}
                  <div className="field">
                    <label htmlFor="type">
                      문의 유형 <span className="required">*</span>
                    </label>
                    <select
                      id="type"
                      required
                      value={values.type}
                      onChange={(e) => update("type", e.target.value)}
                      aria-invalid={!!errors.type}
                      aria-describedby={errors.type ? "type-error" : undefined}
                    >
                      <option value="">문의 유형을 선택해 주세요</option>
                      {[
                        "신규 설비 도입",
                        "기존 설비 개선",
                        "운영·유지관리",
                        "기타 문의",
                      ].map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                    {errors.type && (
                      <span id="type-error" className="field-error">
                        {errors.type}
                      </span>
                    )}
                  </div>
                  <div className="field">
                    <label htmlFor="solution">관심 솔루션</label>
                    <select
                      id="solution"
                      value={values.solution}
                      onChange={(e) => update("solution", e.target.value)}
                    >
                      <option value="">선택 안 함</option>
                      {solutions.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="full-width">
                    {field(
                      "quality",
                      "요구 수질·용량",
                      false,
                      "예: 순수, 시간당 5m³ / 미정이면 생략 가능",
                    )}
                  </div>
                  <div className="field full-width">
                    <label htmlFor="message">
                      문의 내용 <span className="required">*</span>
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      maxLength={2000}
                      value={values.message}
                      onChange={(e) => update("message", e.target.value)}
                      placeholder="사용 목적, 현재 고민, 설치 환경 등을 자유롭게 작성해 주세요."
                      aria-invalid={!!errors.message}
                      aria-describedby={
                        errors.message ? "message-error" : undefined
                      }
                    />
                    {errors.message && (
                      <span id="message-error" className="field-error">
                        {errors.message}
                      </span>
                    )}
                    <span className="character-count">
                      {values.message.length} / 2,000
                    </span>
                  </div>
                </div>
                <div className="consent-box">
                  <label>
                    <input
                      id="consent"
                      type="checkbox"
                      checked={values.consent}
                      onChange={(e) => update("consent", e.target.checked)}
                      aria-invalid={!!errors.consent}
                      aria-describedby={
                        errors.consent ? "consent-error" : undefined
                      }
                    />
                    <span>
                      실제 문의가 접수되지 않으며 입력 정보가 저장되지 않는
                      데모임을 확인했습니다. <span className="required">*</span>
                    </span>
                  </label>
                  {errors.consent && (
                    <span id="consent-error" className="field-error">
                      {errors.consent}
                    </span>
                  )}
                  <p>
                    운영 버전의 개인정보 수집·이용 안내와 동의 절차는 실제 접수
                    기능 도입 시 확정합니다.
                  </p>
                </div>
                <button className="button submit-button" type="submit">
                  상담 요청 시연 <Plus size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
function NotFound() {
  return (
    <section className="section">
      <div className="container empty-state">
        <Eyebrow>PAGE NOT FOUND</Eyebrow>
        <h1>페이지를 찾을 수 없습니다.</h1>
        <p>주소를 확인하거나 홈에서 다시 탐색해 주세요.</p>
        <Link className="button" to="/">
          홈으로 이동
        </Link>
      </div>
    </section>
  );
}
export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/company" element={<Company />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/solutions/:slug" element={<SolutionDetail />} />
        <Route path="/cases" element={<Cases />} />
        <Route path="/cases/:slug" element={<CaseDetail />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
